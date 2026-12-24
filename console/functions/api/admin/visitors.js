/**
 * تاب الزوار: ملف واحد لكل زائر فيه محادثاته وطلباته.
 *
 * GET /api/admin/visitors        → القايمة (الأحدث نشاطًا)
 * GET /api/admin/visitors?id=    → ملف الزائر: محادثاته + طلباته
 *
 * مفيش IP خام هنا: المعروض ip_hash مختصر + الدولة/المدينة التقريبية.
 */
import { json, fail } from '../../lib/http.js';

export async function onRequestGet(context) {
  const { request, env } = context;
  const id = new URL(request.url).searchParams.get('id');

  if (id) {
    const visitor = await env.DB.prepare('SELECT * FROM visitors WHERE id = ?').bind(id).first();
    if (!visitor) return fail('not_found', 'الزائر مش موجود.', 404);

    const conversations = await env.DB.prepare(
      `SELECT id, created_at, last_seen_at, message_count, country, referrer
       FROM conversations WHERE visitor_id = ? ORDER BY last_seen_at DESC LIMIT 50`
    )
      .bind(id)
      .all();

    const leads = await env.DB.prepare(
      `SELECT l.id, l.status, l.name, l.contact, l.service, l.score, l.summary, l.requested_at
       FROM leads l JOIN conversations c ON c.id = l.conversation_id
       WHERE c.visitor_id = ? ORDER BY l.id DESC`
    )
      .bind(id)
      .all();

    return json({
      ok: true,
      visitor: { ...visitor, ip_hash: String(visitor.ip_hash).slice(0, 12) + '…' },
      conversations: conversations.results || [],
      leads: leads.results || [],
    });
  }

  const rows = await env.DB.prepare(
    `SELECT v.id, v.first_seen, v.last_seen, v.sessions, v.conversations, v.country, v.city, v.referrer,
            (SELECT COUNT(*) FROM leads l JOIN conversations c ON c.id = l.conversation_id
              WHERE c.visitor_id = v.id AND l.status != 'draft') AS leads_count,
            (SELECT MAX(l.score) FROM leads l JOIN conversations c ON c.id = l.conversation_id
              WHERE c.visitor_id = v.id) AS best_score
     FROM visitors v ORDER BY v.last_seen DESC LIMIT 100`
  ).all();

  const totals = await env.DB.prepare(
    `SELECT (SELECT COUNT(*) FROM visitors) AS visitors,
            (SELECT COUNT(*) FROM conversations) AS conversations,
            (SELECT COUNT(*) FROM leads WHERE status != 'draft') AS leads`
  ).first();

  return json({ ok: true, visitors: rows.results || [], totals });
}

export async function onRequest() {
  return fail('method_not_allowed', 'GET بس.', 405);
}
