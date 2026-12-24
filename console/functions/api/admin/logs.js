/**
 * سجل المحادثات.
 *
 * GET    /api/admin/logs                 → قائمة المحادثات (الأحدث الأول)
 * GET    /api/admin/logs?conversationId= → رسائل محادثة واحدة
 * DELETE /api/admin/logs?confirm=delete-all → مسح كل السجل
 *
 * ليه المسح محتاج confirm: حذف السجل مش بيترجع. كلمة التأكيد دي حاجز
 * بسيط ضد ضغطة بالغلط من المتصفح.
 */
import { json, fail } from '../../lib/http.js';
import { audit } from '../../lib/settings.js';

const MAX_LIMIT = 100;

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const conversationId = url.searchParams.get('conversationId');

  if (conversationId) {
    const conversation = await env.DB.prepare(
      'SELECT id, created_at, last_seen_at, message_count, country FROM conversations WHERE id = ?'
    )
      .bind(conversationId)
      .first();
    if (!conversation) return fail('not_found', 'المحادثة مش موجودة.', 404);

    const messages = await env.DB.prepare(
      `SELECT id, role, content, blocked, blocked_reason, provider, model,
              prompt_tokens, completion_tokens, latency_ms, created_at
       FROM messages WHERE conversation_id = ? ORDER BY id ASC LIMIT 500`
    )
      .bind(conversationId)
      .all();

    return json({ ok: true, conversation, messages: messages.results || [] });
  }

  const limit = Math.min(MAX_LIMIT, Math.max(1, Number(url.searchParams.get('limit')) || 30));
  const offset = Math.max(0, Number(url.searchParams.get('offset')) || 0);

  const rows = await env.DB.prepare(
    `SELECT c.id, c.created_at, c.last_seen_at, c.message_count, c.country,
            (SELECT content    FROM messages m WHERE m.conversation_id = c.id ORDER BY m.id DESC LIMIT 1) AS last_message,
            (SELECT created_at FROM messages m WHERE m.conversation_id = c.id ORDER BY m.id DESC LIMIT 1) AS last_at,
            (SELECT COUNT(*)   FROM messages m WHERE m.conversation_id = c.id AND m.blocked = 1)         AS blocked_count,
            (SELECT COALESCE(SUM(COALESCE(m.prompt_tokens,0) + COALESCE(m.completion_tokens,0)),0)
               FROM messages m WHERE m.conversation_id = c.id)                                          AS tokens
     FROM conversations c
     ORDER BY c.last_seen_at DESC
     LIMIT ? OFFSET ?`
  )
    .bind(limit, offset)
    .all();

  const total = await env.DB.prepare('SELECT COUNT(*) AS n FROM conversations').first();

  return json({
    ok: true,
    conversations: rows.results || [],
    total: total?.n ?? 0,
    limit,
    offset,
  });
}

export async function onRequestDelete(context) {
  const url = new URL(context.request.url);
  if (url.searchParams.get('confirm') !== 'delete-all') {
    return fail('confirm_required', 'المسح محتاج تأكيد: confirm=delete-all', 400);
  }

  // الرسائل بتمسح الأول لأنها مربوطة بالمحادثات بمفتاح أجنبي
  await context.env.DB.prepare('DELETE FROM messages').run();
  await context.env.DB.prepare('DELETE FROM conversations').run();
  await audit(context.env.DB, 'logs.clear', context.data.adminEmail, null);

  return json({ ok: true, cleared: true });
}

export async function onRequest() {
  return fail('method_not_allowed', 'GET أو DELETE بس.', 405);
}
