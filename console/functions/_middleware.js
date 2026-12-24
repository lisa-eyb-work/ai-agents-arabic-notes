/**
 * ميدلوير عام بيشتغل على كل طلب.
 *
 * شغلته: هيدرات أمان ثابتة على كل رد. الحماية دي مش بتعوّض عن الفلاتر،
 * بس بتقفل أبسط الثغرات: منع تحميل الصفحة جوه iframe (clickjacking)،
 * ومنع المتصفح إنه يخمّن نوع الملف، ومنع تسريب الرابط في الـreferrer.
 */
import { SECURITY_HEADERS } from './lib/http.js';

export async function onRequest(context) {
  const response = await context.next();
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) headers.set(key, value);
  return new Response(response.body, { status: response.status, headers });
}
