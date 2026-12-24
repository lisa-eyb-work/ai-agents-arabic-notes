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

  // تشفير الـIP قبل استخدامه كمفتاح عداد — القاعدة مش بتشوف IP خام
  const ipHash = await sha256Hex(`${env.IP_SALT || ''}:${clientIp(request)}`);
  const used = await peek(env.DB, ipHash, todayUtc());
  const limit = Number(settings.daily_message_limit) || 30;

  return json({
    ok: true,
    agentName: settings.agent_name,
    welcomeMessage: settings.welcome_message,
    demoNotice: DEMO_NOTICE,
    dailyLimit: limit,
    remaining: Math.max(0, limit - used),
    providerConfigured: Boolean(env[settings.api_key_env || 'AI_API_KEY']),
    // وضع الديمو: الردود جاهزة من غير موديل — بيبان في الهيدر بدل ما يبان كخطأ
    demoMode: settings.provider === 'mock',
    contact: { email: 'info@eybtech.com', phone: '01150466277' },
  });
}
