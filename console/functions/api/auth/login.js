/**
 * POST /api/auth/login — تسجيل دخول الأدمن (حساب واحد).
 *
 * الأمان هنا:
 *   - رسالة خطأ واحدة للحالتين (إيميل غلط أو باسورد غلط) عشان ما نأكدش
 *     لأي حد إن الإيميل موجود.
 *   - تأخير بسيط عند الفشل (انتظار 400ms) عشان التخمين السريع يبقى أبطأ.
 *   - كل محاولة (نجحت أو فشلت) بتتسجل في admin_audit.
 */
import { fail, json, readJson, clientIp, sha256Hex } from '../../lib/http.js';
import { verifyAdminCredentials, createSession, sessionCookie, isSecureRequest } from '../../lib/auth.js';
import { audit } from '../../lib/settings.js';

const INVALID = 'الإيميل أو كلمة السر غلط.';

export async function onRequestPost(context) {
  const { request, env } = context;
  const body = await readJson(request);
  if (!body) return fail('bad_request', 'الطلب مش مفهوم.', 400);

  const email = String(body.email || '').trim();
  const password = String(body.password || '');
  if (!email || !password) return fail('missing_fields', 'اكتب الإيميل وكلمة السر.', 400);

  if (!env.SESSION_SECRET || !env.ADMIN_EMAIL) {
    return fail('not_configured', 'إعدادات الأدمن ناقصة على السيرفر (ADMIN_EMAIL / SESSION_SECRET).', 500);
  }

  const ok = await verifyAdminCredentials(email, password, env);
  if (!ok) {
    // تأخير ثابت — مش حماية حقيقية، بس بيرفع تكلفة التخمين
    await new Promise((resolve) => setTimeout(resolve, 400));
    await audit(env.DB, 'login.fail', email.slice(0, 120), `ip=${await sha256Hex(clientIp(request))}`);
    return fail('invalid_credentials', INVALID, 401);
  }

  const token = await createSession(env.ADMIN_EMAIL, env.SESSION_SECRET);
  await audit(env.DB, 'login.ok', env.ADMIN_EMAIL, null);

  return json(
    { ok: true, email: env.ADMIN_EMAIL },
    200,
    { 'set-cookie': sessionCookie(token, { secure: isSecureRequest(request) }) }
  );
}

export async function onRequest() {
  return fail('method_not_allowed', 'POST بس.', 405);
}
