/**
 * POST /api/lead — حفظ الطلب بعد ما الزائر يوافق.
 *
 * ليه مسار لوحده مش جوه /api/chat: البيانات بتيجي من فورم، والموافقة جزء من
 * الطلب. الفصل ده بيخلي الحفظ خطوة واحدة واضحة، ولو الفورم فشلت المحادثة
 * مابتتأثرش.
 *
 * الحماية: المحادثة لازم تكون بتاعة نفس الـIP (زي /api/chat)، والموافقة
 * إجبارية، والحقول كلها بتتحقق قبل الحفظ.
 */
import { json, fail, readJson, clientIp, sha256Hex } from '../lib/http.js';
import { validateLeadInput, buildSummary, buildWhatsAppUrl, scoreLead } from '../lib/leads.js';

/** رقم واتساب الشركة المنشور على الموقع. */
const WHATSAPP_NUMBER = '201150466277';

export async function onRequestPost(context) {
  const { request, env } = context;
  const body = await readJson(request, 8_000);
  if (!body) return fail('bad_request', 'الطلب مش مفهوم.', 400);

  const conversationId = String(body.conversationId || '').trim();
  if (!conversationId) return fail('missing_conversation', 'المحادثة مش معروفة.', 400);

  // ملكية المحادثة: نفس فحص /api/chat
  const ipHash = await sha256Hex(`${env.IP_SALT || ''}:${clientIp(request)}`);
  const conversation = await env.DB.prepare(
    'SELECT id FROM conversations WHERE id = ? AND ip_hash = ?'
  )
    .bind(conversationId, ipHash)
    .first();
  if (!conversation) return fail('not_found', 'المحادثة مش موجودة.', 404);

  const check = validateLeadInput(body);
  if (!check.ok) return fail('invalid_field', check.error, 400, { field: check.field });
  const value = check.value;

  const existing = await env.DB.prepare('SELECT status FROM leads WHERE conversation_id = ?')
    .bind(conversationId)
    .first();
  if (existing && existing.status !== 'draft') {
    return fail('already_submitted', 'بياناتك محفوظة عندنا بالفعل.', 409);
  }

  await env.DB.prepare(
    `INSERT INTO leads
       (conversation_id, status, requested_at, name, contact, contact_kind, company,
        service, problem, timeline, budget_band, consent, consent_at, source)
     VALUES (?, 'submitted', datetime('now'), ?, ?, ?, ?, ?, ?, ?, ?, 1, datetime('now'), 'chat')
     ON CONFLICT(conversation_id) DO UPDATE SET
       status = 'submitted', name = excluded.name, contact = excluded.contact,
       contact_kind = excluded.contact_kind, company = excluded.company,
       service = excluded.service, problem = excluded.problem,
       timeline = excluded.timeline, budget_band = excluded.budget_band,
       consent = 1, consent_at = datetime('now'), updated_at = datetime('now')`
  )
    .bind(
      conversationId,
      value.name,
      value.contact,
      value.contactKind,
      value.company,
      value.service,
      value.problem,
      value.timeline,
      value.budgetBand
    )
    .run();

  const lead = await env.DB.prepare('SELECT * FROM leads WHERE conversation_id = ?')
    .bind(conversationId)
    .first();

  const summary = buildSummary(lead);
  const score = scoreLead(lead);
  await env.DB.prepare(
    "UPDATE leads SET summary = ?, score = ?, updated_at = datetime('now') WHERE id = ?"
  )
    .bind(summary, score, lead.id)
    .run();

  return json({
    ok: true,
    leadId: lead.id,
    summary,
    score,
    // الزر بيظهر بعد الحفظ بس — لو الحفظ فشل، الرد ده مش بيوصل والواجهة مش بتعرض زر
    whatsappUrl: buildWhatsAppUrl(summary, WHATSAPP_NUMBER),
  });
}

/** GET /api/lead?conversationId= — هل فيه طلب محفوظ للمحادثة دي؟ */
export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const conversationId = url.searchParams.get('conversationId');
  if (!conversationId) return json({ ok: true, lead: null });

  const ipHash = await sha256Hex(`${context.env.IP_SALT || ''}:${clientIp(context.request)}`);
  const lead = await context.env.DB.prepare(
    `SELECT l.id, l.status, l.summary FROM leads l
     JOIN conversations c ON c.id = l.conversation_id
     WHERE l.conversation_id = ? AND c.ip_hash = ? AND l.status != 'draft'`
  )
    .bind(conversationId, ipHash)
    .first();

  if (!lead) return json({ ok: true, lead: null });

  return json({
    ok: true,
    lead: {
      id: lead.id,
      status: lead.status,
      summary: lead.summary,
      whatsappUrl: buildWhatsAppUrl(lead.summary, WHATSAPP_NUMBER),
    },
  });
}

export async function onRequest() {
  return fail('method_not_allowed', 'GET أو POST بس.', 405);
}
