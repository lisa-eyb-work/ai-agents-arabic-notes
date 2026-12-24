/**
 * POST /api/auth/logout — خروج.
 * الجلسة مش متخزنة في القاعدة (التوكن موقّع وبس)، فالخروج = مسح الكوكي.
 */
import { json, fail } from '../../lib/http.js';
import { clearSessionCookie } from '../../lib/auth.js';

export async function onRequestPost() {
  return json({ ok: true }, 200, { 'set-cookie': clearSessionCookie() });
}

export async function onRequest() {
  return fail('method_not_allowed', 'POST بس.', 405);
}
