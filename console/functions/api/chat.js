/**
 * POST /api/chat — المسار الوحيد اللي بيكلّم الموديل.
 *
 * ترتيب الخطوات مقصود، وكل خطوة بتمنع حاجة:
 *   ١) تحقق من شكل الطلب            → منع مدخلات غريبة
 *   ٢) حد الرسائل (IP + عام)        → منع حرق المفتاح
 *   ٣) قراءة الإعدادات              → الوكيل بيتظبط من اللوحة
 *   ٤) فلتر الإنبوت (guardrails)    → منع طلبات ممنوعة قبل ما تكلف فلوس
 *   ٥) بناء السياق من القاعدة       → المتصفح مش مصدر للتاريخ
 *   ٦) استدعاء المزوّد              → المفتاح هنا على السيرفر بس
 *   ٧) فلتر الأوت بوت               → منع تسريب التعليمات/الأسعار/المفاتيح
 *   ٨) تسجيل الرسالتين              → السجل في اللوحة
 *
 * كل خطوة بترجّع كود خطأ ثابت، والواجهة بتترجمه لرسالة عربية.
 */
import { json, fail, readJson, clientIp, sha256Hex } from '../lib/http.js';
import { getSettings } from '../lib/settings.js';
import { checkAndBump } from '../lib/rate-limit.js';
import { parseRules, checkInput, checkOutput, REFUSAL_TEXT } from '../lib/guardrails.js';
import { buildMessages } from '../lib/prompt.js';
import { callModel } from '../lib/provider.js';
import { parseAssistantReply, buildConversationSummary, buildWhatsAppUrl } from '../lib/leads.js';
import { ensureVisitor, geoFromRequest } from '../lib/visitors.js';
import { ensureReturnToken, buildResumeUrl } from '../lib/resume.js';
import { maybePurgeOldData } from '../lib/retention.js';

/** رقم واتساب الشركة المنشور على الموقع. */
const WHATSAPP_NUMBER = '201150466277';

/** أقصى طول للرسالة على مستوى النقل (قبل فلتر الحماية). */
const MAX_TRANSPORT_CHARS = 2000;
/** أقصى عدد رسائل في المحادثة الواحدة — بيمنع محادثة طويلة تستهلك سياق كبير. */
const MAX_MESSAGES_PER_CONVERSATION = 60;

const PROVIDER_ERROR_TEXT =
  'معلش، حصلت مشكلة مؤقتة عندي. جرّب تاني بعد شوية، ولو فضلت ابعتلنا على info@eybtech.com.';


/**
 * شيل جملة إعادة صياغة السؤال من أول الرد.
 * النموذج بيفضل يبدأ بـ«فهمت إنك عايز تعرف الخدمات…» قبل ما يجاوب،
 * وأحمد طلب صراحة إن أي سؤال مباشر يتجاوب على طول من غير لف.
 * الشرط محافظ: نشيل أول جملة بس، وبس لو باقي الرد فيه جملة كاملة،
 * وبس لو الجملة فعلاً صياغة سؤال (بتبدأ بفهمت/يعني/عايز تعرف/بتسأل).
 */
const RESTATE_HEAD = /^(فهمت|فهمتك|يعني|بص|طيب)?\s*(إنك|انك|حضرتك|إنت|انت)?\s*(عايز|عاوز|بتسأل|بتسال|تسأل|بتحاول)\s*(تعرف|تفهم|تسأل عن)?/;

export function stripRestatement(text) {
  const trimmed = String(text || '').trim();
  const dot = trimmed.search(/[.؟!]\s/);
  if (dot < 0 || dot > 90) return trimmed;
  const first = trimmed.slice(0, dot + 1).trim();
  const rest = trimmed.slice(dot + 1).trim();
  if (rest.length < 15) return trimmed;
  if (!RESTATE_HEAD.test(first)) return trimmed;
  if (!/فهمت|يعني|بتسأل|عايز تعرف/.test(first)) return trimmed;
  return rest;
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const db = env.DB;

  /* ------------------------- ١) شكل الطلب ------------------------- */
  const body = await readJson(request);
  if (!body || typeof body.message !== 'string') {
    return fail('bad_request', 'الطلب مش مفهوم.', 400);
  }
  const message = body.message.trim();
  if (!message) return fail('empty_message', 'اكتب رسالتك الأول.', 400);
  if (message.length > MAX_TRANSPORT_CHARS) {
    return fail('too_long', `الرسالة طويلة أوي — خليها أقل من ${MAX_TRANSPORT_CHARS} حرف.`, 413);
  }

  let settings;
  try {
    settings = await getSettings(db);
  } catch (error) {
    return fail('schema_missing', 'قاعدة البيانات مش مجهّزة.', 500, { detail: String(error.message || error) });
  }

  const ipHash = await sha256Hex(`${env.IP_SALT || ''}:${clientIp(request)}`);
  const visitor = await ensureVisitor(db, request, env, {
    ipHash,
    ...geoFromRequest(request),
    referrer: request.headers.get('referer') || null,
  });
  /**
   * الحد بيتحسب على حاجتين مع بعض:
   *   ١) الـIP المشفّر — ده اللي بيمنع حد يفتح الطاب كذا مرة أو يمسح الكوكي
   *      وياخد حد جديد كل مرة. من غيره الحماية بتتلف حولها بمسح كوكي.
   *   ٢) معرّف الزائر (لو الكوكي موجود) — عشان الزائر اللي بيتنقل بين شبكات
   *      يفضل بنفس العدّاد، والفتح والقفل ما يستهلكش الحد.
   * الأشد هو اللي بيتطبق.
   */
  const perIpLimit = Number(settings.daily_message_limit) || 35;
  const globalLimit = Number(settings.global_daily_limit) || 0;

  let gate = await checkAndBump(db, {
    ipHash: `ip:${ipHash}`,
    perIpLimit,
    globalLimit,
  });

  if (gate.allowed && visitor.hadCookie) {
    const visitorGate = await checkAndBump(db, {
      ipHash: `v:${visitor.visitorId}`,
      perIpLimit,
      globalLimit: 0,
    });
    if (!visitorGate.allowed) gate = visitorGate;
    else gate = { ...gate, remaining: Math.min(gate.remaining, visitorGate.remaining) };
  }

  if (!gate.allowed) {
    return fail(
      gate.scope === 'global' ? 'global_limit' : 'daily_limit',
      gate.scope === 'global'
        ? 'الموقع وصل حده اليومي الكامل. جرّب تاني بكرة، أو ابعتلنا على info@eybtech.com.'
        : `وصلت لحد ${gate.limit} رسالة النهاردة. جرّب تاني بكرة، أو ابعتلنا على info@eybtech.com.`,
      429,
      { remaining: 0, limit: gate.limit }
    );
  }

  // تنظيف كسول: باحتمال ١/٥٠ بنشيل المحادثات الأقدم من ٩٠ يوم (docs/privacy.md)
  await maybePurgeOldData(db);

  /* ------------------------ المحادثة ------------------------ */
  const conversation = await resolveConversation(db, {
    requestedId: typeof body.conversationId === 'string' ? body.conversationId : null,
    ipHash,
    visitorId: visitor.visitorId,
    variant: visitor.variant ?? null,
    country: request.headers.get('cf-ipcountry') || null,
    referrer: request.headers.get('referer') || null,
  });
  if (conversation.message_count >= MAX_MESSAGES_PER_CONVERSATION) {
    return fail(
      'conversation_full',
      'المحادثة دي وصلت آخرها. ابدأ محادثة جديدة عشان نكمل.',
      429,
      { conversationId: conversation.id, remaining: gate.remaining }
    );
  }

  /* --------------------- ٤) فلتر الإنبوت --------------------- */
  const rules = parseRules(settings.guardrail_rules);
  if (settings.guardrails_enabled === 1) {
    const verdict = checkInput(message, rules);
    if (!verdict.allowed) {
      // الرفض مش خطأ تقني: بنسجله كرسالة وبنرد 200 بالنص، عشان الواجهة
      // تعرضه كرد عادي في المحادثة.
      await recordMessage(db, {
        conversationId: conversation.id,
        role: 'user',
        content: message,
        blocked: 1,
        blockedReason: `input:${verdict.reason}${verdict.matched ? ':' + verdict.matched : ''}`,
      });
      await recordMessage(db, {
        conversationId: conversation.id,
        role: 'assistant',
        content: REFUSAL_TEXT,
        blocked: 1,
        blockedReason: 'refusal',
      });
      await touchConversation(db, conversation.id, 1);
      return json({
        ok: true,
        conversationId: conversation.id,
        reply: REFUSAL_TEXT,
        blocked: true,
        reason: verdict.reason,
        remaining: gate.remaining,
        limit: gate.limit,
      });
    }
  }

  /* ----------------- ٥) بناء السياق من القاعدة ----------------- */
  const history = await db
    .prepare(
      `SELECT role, content FROM messages
       WHERE conversation_id = ? AND blocked = 0
       ORDER BY id DESC LIMIT ?`
    )
    .bind(conversation.id, Math.max(0, Number(settings.history_turns) || 0) * 2)
    .all();
  const ordered = (history.results || []).reverse();

  const messages = await buildMessages({ settings, history: ordered, userText: message, db });

  /* --------------------- ٦) استدعاء المزوّد --------------------- */
  const result = await callModel({ settings, messages, env });

  // رسالة الزائر بتتسجل في الحالتين — السجل لازم يبان فيه اللي اتقال فعلًا
  await recordMessage(db, { conversationId: conversation.id, role: 'user', content: message });

  if (!result.ok) {
    await recordMessage(db, {
      conversationId: conversation.id,
      role: 'assistant',
      content: PROVIDER_ERROR_TEXT,
      blocked: 1,
      blockedReason: `provider:${result.code}:${result.status}`,
    });
    await touchConversation(db, conversation.id, 1);

    /**
     * الفشل مش بيقفل المحادثة.
     * لو المزوّد رد 429/5xx/timeout، الزائر لسه عايز يتكلم — فبنعرضله كارت
     * تواصل مباشر (إيميل + واتساب) بملخص من كلامه هو. لحظة الفشل دي هي
     * أسخن لحظة في الفانل، ومش منطقي نضيّعها برسالة «مشكلة مؤقتة» لوحدها.
     */
    const userMessages = await db
      .prepare("SELECT content FROM messages WHERE conversation_id = ? AND role = 'user' ORDER BY id DESC LIMIT 6")
      .bind(conversation.id)
      .all();
    const summary = buildConversationSummary((userMessages.results || []).map((row) => row.content).reverse(), null);

    const resumeUrl = buildResumeUrl(new URL(request.url).origin, await ensureReturnToken(db, conversation.id));
    return fail('provider_error', PROVIDER_ERROR_TEXT, 502, {
      conversationId: conversation.id,
      code: result.code,
      remaining: gate.remaining,
      limit: gate.limit,
      handoff: {
        email: 'info@eybtech.com',
        whatsappUrl: buildWhatsAppUrl(summary, WHATSAPP_NUMBER),
        summary,
        resumeUrl,
      },
    });
  }

  /* --------------------- ٧) فلتر الأوت بوت --------------------- */
  const filtered = checkOutput(result.text, {
    systemPrompt: settings.system_prompt,
    rules,
  });

  // العلامات المخفية: لو الزائر طلب التواصل، الموديل بيحطها في آخر الرد.
  // بنشيلها من النص قبل التخزين والعرض، وبنفتح «طلب» بحالة draft.
  const parsed = parseAssistantReply(filtered.text);
  const replyText = stripRestatement(parsed.text || filtered.text);

  if (parsed.contactRequested) {
    await upsertDraftLead(db, conversation.id, parsed.draft);
  }

  await recordMessage(db, {
    conversationId: conversation.id,
    role: 'assistant',
    content: replyText,
    blocked: filtered.replaced ? 1 : 0,
    blockedReason: filtered.replaced ? `output:${filtered.replaced}` : null,
    provider: settings.provider,
    model: result.model,
    promptTokens: result.usage?.promptTokens ?? null,
    completionTokens: result.usage?.completionTokens ?? null,
    latencyMs: result.latencyMs ?? null,
  });
  await touchConversation(db, conversation.id, 1);

  // اللينك المحفوظ: بيتعمل لحظة ما الزائر يطلب تواصل (أو يفشل المزوّد)
  const resumeUrl = parsed.contactRequested
    ? buildResumeUrl(new URL(request.url).origin, await ensureReturnToken(db, conversation.id))
    : null;

  return json({
    ok: true,
    conversationId: conversation.id,
    reply: replyText,
    blocked: Boolean(filtered.replaced),
    stage: parsed.contactRequested ? 'contact_requested' : 'chatting',
    handoff: parsed.contactRequested
      ? {
          email: 'info@eybtech.com',
          whatsappUrl: buildWhatsAppUrl(
            buildConversationSummary(
              [...ordered.filter((item) => item.role === 'user').map((item) => item.content), message],
              parsed.draft
            ),
            WHATSAPP_NUMBER
          ),
          summary: buildConversationSummary(
            [...ordered.filter((item) => item.role === 'user').map((item) => item.content), message],
            parsed.draft
          ),
          resumeUrl,
        }
      : null,
    remaining: gate.remaining,
    limit: gate.limit,
  });
}

/** أي ميثود غير POST → 405 برسالة واضحة. */
export async function onRequest() {
  return fail('method_not_allowed', 'المسار ده بيقبل POST بس.', 405);
}

/* ============================ مساعدات ============================ */

/**
 * بنجيب المحادثة لو موجودة وبتاعة نفس الـIP، وإلا بنعمل واحدة جديدة.
 * فحص ملكية المحادثة مهم: من غيره حد يقدر يبعت conversationId بتاع حد
 * تاني ويقرأ سياقه أو يكمّل مكانه.
 */
async function resolveConversation(db, { requestedId, ipHash, visitorId, variant, country, referrer }) {
  if (requestedId) {
    const existing = await db
      .prepare('SELECT id, message_count FROM conversations WHERE id = ? AND ip_hash = ?')
      .bind(requestedId, ipHash)
      .first();
    if (existing) return existing;
  }
  const id = crypto.randomUUID();
  await db
    .prepare(
      `INSERT INTO conversations (id, ip_hash, country, visitor_id, referrer, variant, created_at, last_seen_at)
       VALUES (?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))`
    )
    .bind(id, ipHash, country, visitorId ?? null, referrer ?? null, variant ?? null)
    .run();
  // عدّاد محادثات الزائر
  if (visitorId) {
    await db.prepare('UPDATE visitors SET conversations = conversations + 1 WHERE id = ?').bind(visitorId).run();
  }
  return { id, message_count: 0 };
}

/** تسجيل رسالة. كل الحقول الاختيارية بتتحول لـnull لو مش موجودة. */
async function recordMessage(db, msg) {
  await db
    .prepare(
      `INSERT INTO messages
        (conversation_id, role, content, blocked, blocked_reason, provider, model,
         prompt_tokens, completion_tokens, latency_ms, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`
    )
    .bind(
      msg.conversationId,
      msg.role,
      msg.content,
      msg.blocked ? 1 : 0,
      msg.blockedReason ?? null,
      msg.provider ?? null,
      msg.model ?? null,
      msg.promptTokens ?? null,
      msg.completionTokens ?? null,
      msg.latencyMs ?? null
    )
    .run();
}

/**
 * تسجيل إن الزائر طلب التواصل + الحقول اللي اتجمعت في الحوار.
 * الحقول بتتحفظ كـdraft بس — بيانات التواصل نفسها مش بتتحفظ هنا أبدًا،
 * لأنها بتيجي من الفورم بعد موافقة صريحة (POST /api/lead).
 */
async function upsertDraftLead(db, conversationId, draft) {
  await db
    .prepare(
      `INSERT INTO leads (conversation_id, status, requested_at, service, problem, timeline, budget_band, company)
       VALUES (?, 'draft', datetime('now'), ?, ?, ?, ?, ?)
       ON CONFLICT(conversation_id) DO UPDATE SET
         requested_at = COALESCE(leads.requested_at, datetime('now')),
         service      = COALESCE(excluded.service, leads.service),
         problem      = COALESCE(excluded.problem, leads.problem),
         timeline     = COALESCE(excluded.timeline, leads.timeline),
         budget_band  = COALESCE(excluded.budget_band, leads.budget_band),
         company      = COALESCE(excluded.company, leads.company),
         updated_at   = datetime('now')
       WHERE leads.status = 'draft'`
    )
    .bind(
      conversationId,
      draft?.service ?? null,
      draft?.problem ?? null,
      draft?.timeline ?? null,
      draft?.budgetBand ?? null,
      draft?.company ?? null
    )
    .run();
}

/** تحديث آخر ظهور وعدّاد رسائل الزائر. */
async function touchConversation(db, conversationId, userMessages) {
  await db
    .prepare(
      `UPDATE conversations
       SET last_seen_at = datetime('now'), message_count = message_count + ?
       WHERE id = ?`
    )
    .bind(userMessages, conversationId)
    .run();
}
