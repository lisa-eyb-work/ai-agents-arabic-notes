/**
 * أدوات HTTP صغيرة مشتركة بين كل دوال Pages.
 *
 * ليه ملف لوحده: كل دالة بترجّع JSON بنفس الشكل، ولو كل واحدة كتبت
 * الـheaders بنفسها هيحصل اختلاف في أول تعديل.
 */

/** رد JSON موحّد. */
export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // مفيش كاش: الردود دي بتعتمد على الجلسة والعداد، والكاش بيكسر الاتنين
      'cache-control': 'no-store',
      ...extraHeaders,
    },
  });
}

/**
 * رد خطأ موحّد.
 * الشكل: { ok:false, error: <كود ثابت>, message: <رسالة عربية للعرض>, ...تفاصيل }
 * الكود الثابت هو اللي الواجهة بتقراه، والرسالة للعرض بس — يعني تقدر تغيّر
 * صياغة الرسالة من غير ما تكسر الواجهة.
 */
export function fail(error, message, status = 400, extra = {}) {
  return json({ ok: false, error, message, ...extra }, status);
}

/** قراءة الـbody كـJSON بأمان: بيرجّع null لو مش JSON صالح أو أكبر من الحد. */
export async function readJson(request, maxBytes = 16_000) {
  const length = Number(request.headers.get('content-length') || 0);
  if (length > maxBytes) return null;
  try {
    const text = await request.text();
    if (text.length > maxBytes) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/**
 * IP الزائر.
 * على Cloudflare الحقيقي، CF-Connecting-IP هو اللي بيتحدد من الشبكة ومش بيتزوّر
 * من المتصفح. محليًا (wrangler pages dev) مفيش الهيدر ده، فبنرجع قيمة ثابتة
 * عشان التطوير يشتغل — وده مقبول لأنه بيئة تطوير بس.
 */
export function clientIp(request) {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    '127.0.0.1'
  );
}

/** SHA-256 كنص hex. بنستخدمه في تشفير الـIP وفي مقارنة كلمة السر. */
export async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** تاريخ اليوم UTC بصيغة YYYY-MM-DD — نفس اليوم اللي بتصفّر فيه حدود كلاودفلير. */
export function todayUtc(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

/** قراءة كوكيز الطلب كـMap. */
export function readCookies(request) {
  const header = request.headers.get('cookie') || '';
  const out = new Map();
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i === -1) continue;
    out.set(part.slice(0, i).trim(), decodeURIComponent(part.slice(i + 1).trim()));
  }
  return out;
}

/** هيدرات أمان بتتحط على كل رد عن طريق _middleware.js. */
export const SECURITY_HEADERS = {
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()',
};
