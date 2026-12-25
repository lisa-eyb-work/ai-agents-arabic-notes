/**
 * اللينك المحفوظ: إزاي الزائر يرجع لمحادثته.
 *
 * ليه: أحمد قرر إن الرجوع يكون بلينك محفوظ بس، من غير إيميل. يعني مفيش
 * أي بيانات اتصال مطلوبة عشان الزائر يكمل كلامه بعد يوم أو أسبوع.
 *
 * الأمان: التوكن ٢٥٦ بت عشوائي (32 بايت hex) — مش قابل للتخمين، وبيتعمل
 * مرة واحدة لكل محادثة، واللي معاه هو اللي يقدر يقرا المحادثة. مفيش
 * كلمة سر ولا إيميل في اللينك.
 */

/** توكن جديد: 32 بايت عشوائي بصيغة hex. */
export function newReturnToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** اللينك الكامل اللي الزائر يحفظه. */
export function buildResumeUrl(origin, token) {
  const base = String(origin || '').replace(/\/+$/, '');
  return `${base}/?c=${token}`;
}

/** توكن صالح؟ (64 حرف hex بس — أي حاجة تانية بترفض قبل أي استعلام) */
export function isReturnToken(value) {
  return typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
}

/** بيرجّع توكن المحادثة، وبيعمل واحد جديد لو مفيش (مرة واحدة بس). */
export async function ensureReturnToken(db, conversationId) {
  const row = await db
    .prepare('SELECT return_token FROM conversations WHERE id = ?')
    .bind(conversationId)
    .first();
  if (row && row.return_token) return row.return_token;
  const token = newReturnToken();
  await db
    .prepare('UPDATE conversations SET return_token = ? WHERE id = ?')
    .bind(token, conversationId)
    .run();
  return token;
}
