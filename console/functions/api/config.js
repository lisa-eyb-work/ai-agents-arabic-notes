/**
 * GET /api/config
 *
 * إعدادات الصفحة العامة — كل حاجة هنا آمنة إنها تروح للمتصفح:
 * اسم الوكيل، رسالة الترحيب، تنبيه الديمو، والحد اليومي وكام رسالة فاضلة.
 *
 * اللي مش بيتبعت أبدًا: الـsystem prompt، الـguardrails، اسم متغير المفتاح،
 * base_url، الموديل. الإعدادات دي بتخرج بس من /api/admin/settings وبعد
 * التحقق من الجلسة.
 */
import { json, fail, clientIp, sha256Hex, todayUtc } from '../lib/http.js';
import { getSettings } from '../lib/settings.js';
import { peek } from '../lib/rate-limit.js';
import { ensureVisitor, geoFromRequest } from '../lib/visitors.js';
import { pickWelcome } from '../lib/ab.js';

/** تنبيه ثابت فوق الشات — مطلوب من أحمد، ومش إعداد. */
const DEMO_NOTICE =
  'عرض تجريبي — مش قناة دعم رسمية. للتواصل الفعلي: info@eybtech.com أو 01150466277';

export async function onRequestGet(context) {
  const { request, env } = context;

  let settings;
  try {
    settings = await getSettings(env.DB);
  } catch (error) {
    return fail('schema_missing', 'قاعدة البيانات مش مجهّزة. شغّل schema.sql الأول.', 500, {
      detail: String(error.message || error),
    });
  }

  // الزائر: هوية واحدة بين المحادثات. الـIP بيتخزن مشفّر بس.
  const ipHash = await sha256Hex(`${env.IP_SALT || ''}:${clientIp(request)}`);
  const geo = geoFromRequest(request);
  const referrer = request.headers.get('referer') || null;
  const visitor = await ensureVisitor(env.DB, request, env, { ipHash, ...geo, referrer });

  /**
   * العدّاد المعروض = نفس العدّاد اللي بيتطبق في /api/chat:
   * الـIP المشفّر (الحماية الأساسية)، ولو في كوكي زائر بناخد الأشد من الاتنين.
   * كده الرقم اللي الزائر شايفه هو الرقم اللي بيتحاسب عليه فعلًا.
   */
  const limit = Number(settings.daily_message_limit) || 35;
  const day = todayUtc();
  let used = await peek(env.DB, `ip:${ipHash}`, day);
  if (visitor.hadCookie) {
    used = Math.max(used, await peek(env.DB, `v:${visitor.visitorId}`, day));
  }

  const headers = visitor.setCookie ? { 'set-cookie': visitor.setCookie } : {};

  return json({
    ok: true,
    agentName: settings.agent_name,
    // اختبار A/B: النسخة b بتظهر بس لو الأدمن كتب لها سطر؛ غير كده الكل بياخد a
    welcomeMessage: pickWelcome(
      { welcomeMessage: settings.welcome_message, welcomeMessageB: settings.welcome_message_b },
      visitor.variant
    ),
    variant: visitor.variant,
    demoNotice: DEMO_NOTICE,
    dailyLimit: limit,
    remaining: Math.max(0, limit - used),
    providerConfigured: Boolean(env[settings.api_key_env || 'AI_API_KEY']),
    // وضع الديمو: الردود جاهزة من غير موديل — بيبان في الهيدر بدل ما يبان كخطأ
    demoMode: settings.provider === 'mock',
    contact: { email: 'info@eybtech.com', phone: '01150466277' },
  }, 200, headers);
}
