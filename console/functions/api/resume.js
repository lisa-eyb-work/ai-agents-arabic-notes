/**
 * GET /api/resume?c=<token> — استرجاع محادثة من اللينك المحفوظ.
 *
 * ليه: الزائر بياخد لينك يحفظه في الآخر (أو في أي وقت)، ولو رجع له بعد
 * يومين يلاقي كلامه زي ما سابه ويكمل. مفيش تسجيل ولا إيميل.
 *
 * الرد فيه الرسائل بس (نص + دور)، من غير أي بيانات عن زوار تانيين
 * ومن غير ip أو توكنات.
 */
import { json, fail } from '../lib/http.js';
import { isReturnToken } from '../lib/resume.js';

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const token = url.searchParams.get('c');
  if (!isReturnToken(token)) {
    return fail('bad_token', 'اللينك مش صالح.', 400);
  }

  const conversation = await env.DB.prepare(
    'SELECT id, created_at FROM conversations WHERE return_token = ?'
  )
    .bind(token)
    .first();

  if (!conversation) {
    return fail('not_found', 'مفيش محادثة باللينك ده.', 404);
  }

  // بنرجّع آخر ٤٠ رسالة بس — كفاية للسياق ومن غير رد ضخم
  const rows = await env.DB.prepare(
    `SELECT role, content, created_at FROM messages
     WHERE conversation_id = ? AND blocked = 0
     ORDER BY id DESC LIMIT 40`
  )
    .bind(conversation.id)
    .all();

  const messages = (rows.results || [])
    .reverse()
    .map((row) => ({ role: row.role, text: row.content, at: row.created_at }));

  return json({
    ok: true,
    conversationId: conversation.id,
    createdAt: conversation.created_at,
    messages,
  });
}
