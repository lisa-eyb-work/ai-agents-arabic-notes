/**
 * حماية كل مسارات /api/admin/*.
 *
 * ليه ميدلوير مش فحص في كل دالة: لو الفحص في كل دالة، أول دالة جديدة
 * بتتكتب من غير الفحص = ثغرة. الميدلوير بيغطي أي ملف تحت المجلد ده
 * تلقائيًا، حتى اللي هيتكتب بعدين.
 */
import { fail } from '../../lib/http.js';
import { requireAdmin } from '../../lib/auth.js';

export async function onRequest(context) {
  const email = await requireAdmin(context.request, context.env);
  if (!email) {
    return fail('unauthorized', 'محتاج تسجيل دخول.', 401);
  }
  // بنمرر بريد الأدمن للدالة اللي بعد الميدلوير عشان تسجله في admin_audit
  context.data.adminEmail = email;
  return context.next();
}
