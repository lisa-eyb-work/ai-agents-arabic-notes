/**
 * GET /api/auth/session — هل في جلسة شغالة؟
 * الواجهة بتستخدمه عشان تعرف تودّي المستخدم على اللوحة ولا على صفحة الدخول.
 */
import { json } from '../../lib/http.js';
import { currentSession } from '../../lib/auth.js';

export async function onRequestGet(context) {
  const session = await currentSession(context.request, context.env);
  if (!session) return json({ ok: true, authenticated: false });
  return json({
    ok: true,
    authenticated: true,
    email: session.sub,
    expiresAt: new Date(session.exp * 1000).toISOString(),
  });
}
