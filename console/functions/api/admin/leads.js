/**
 * الطلبات في اللوحة.
 *
 * GET    /api/admin/leads              → القايمة (الأحدث أول)
 * GET    /api/admin/leads?id=         → طلب واحد
 * PATCH  /api/admin/leads?id=         → تغيير الحالة {status}
 * DELETE /api/admin/leads?id=         → حذف الطلب (حق الحذف)
 *
 * الحذف موجود عن قصد: أي حد عنده بيانات، لازم يكون فيه مسار يمسحها.
 */
import { json, fail, readJson } from '../../lib/http.js';
import { audit } from '../../lib/settings.js';

const STATUSES = ['draft', 'submitted', 'contacted', 'won', 'lost'];

export async function onRequestGet(context) {
  const { request, env } = context;
  const id = new URL(request.url).searchParams.get('id');

  if (id) {
    const lead = await env.DB.prepare('SELECT * FROM leads WHERE id = ?').bind(id).first();
    if (!lead) return fail('not_found', 'الطلب مش موجود.', 404);
    const messages = await env.DB.prepare(
      `SELECT role, content, created_at FROM messages WHERE conversation_id = ? ORDER BY id ASC LIMIT 200`
    )
      .bind(lead.conversation_id)
      .all();
    return json({ ok: true, lead, messages: messages.results || [] });
  }

  const rows = await env.DB.prepare(
    `SELECT id, conversation_id, status, requested_at, name, contact, contact_kind, company,
            service, timeline, budget_band, score, created_at
     FROM leads ORDER BY score DESC, COALESCE(requested_at, created_at) DESC LIMIT 100`
  ).all();

  const counts = await env.DB.prepare(
    `SELECT status, COUNT(*) AS n FROM leads GROUP BY status`
  ).all();

  return json({ ok: true, leads: rows.results || [], counts: counts.results || [] });
}

export async function onRequestPatch(context) {
  const { request, env } = context;
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return fail('missing_id', 'الطلب مش معروف.', 400);

  const body = await readJson(request);
  const status = String(body?.status || '');
  if (!STATUSES.includes(status)) return fail('invalid_status', 'حالة غير معروفة.', 400);

  await env.DB.prepare("UPDATE leads SET status = ?, updated_at = datetime('now') WHERE id = ?")
    .bind(status, id)
    .run();
  await audit(env.DB, 'lead.status', context.data.adminEmail, `${id}:${status}`);

  const lead = await env.DB.prepare('SELECT * FROM leads WHERE id = ?').bind(id).first();
  return json({ ok: true, lead });
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return fail('missing_id', 'الطلب مش معروف.', 400);

  await env.DB.prepare('DELETE FROM leads WHERE id = ?').bind(id).run();
  await audit(env.DB, 'lead.delete', context.data.adminEmail, String(id));

  return json({ ok: true, deleted: true });
}

export async function onRequest() {
  return fail('method_not_allowed', 'GET أو PATCH أو DELETE بس.', 405);
}
