/**
 * POST /api/admin/knowledge-sync — زرار «حدّث المعرفة» في اللوحة.
 *
 * بيسحب llms.txt وصفحات الموقع (?format=txt) ويحفظ النسخة في D1.
 * كل السحب بيحصل على السيرفر، فمفيش أي حاجة بتتنده من المتصفح لموقع الشركة.
 *
 * لو فشل السحب: بنرجّع 502 وبنقول للوحة إن النسخة القديمة هي اللي شغالة —
 * الوكيل بيكمل شغل عادي (شوف docs/knowledge.md).
 */
import { json, fail } from '../../lib/http.js';
import { audit } from '../../lib/settings.js';
import { syncKnowledge, loadLivePages } from '../../lib/site-sync.js';

export async function onRequestPost(context) {
  const { env } = context;
  const result = await syncKnowledge();

  if (!result.ok) {
    await audit(env.DB, 'knowledge.sync.fail', context.data.adminEmail, JSON.stringify(result.failures).slice(0, 400));
    return fail(
      'sync_failed',
      'السحب من الموقع فشل. المعرفة شغالة بآخر نسخة محفوظة زي ما هي.',
      502,
      { failures: result.failures, llmsOk: result.llmsOk }
    );
  }

  // بنكتب صفحة صفحة: REPLACE عشان نحدّث نفس الصفحة بدل ما نكررها
  for (const page of result.pages) {
    await env.DB.prepare(
      `INSERT INTO knowledge_pages (url, title, body, bytes, fetched_at)
       VALUES (?, ?, ?, ?, datetime('now'))
       ON CONFLICT(url) DO UPDATE SET
         title = excluded.title,
         body = excluded.body,
         bytes = excluded.bytes,
         fetched_at = excluded.fetched_at`
    )
      .bind(page.url, page.title, page.body, page.bytes)
      .run();
  }

  await audit(env.DB, 'knowledge.sync.ok', context.data.adminEmail, `${result.pages.length} صفحات`);

  return json({
    ok: true,
    llmsOk: result.llmsOk,
    pages: result.pages.map((page) => ({ url: page.url, title: page.title, bytes: page.bytes })),
    failures: result.failures,
    fetchedAt: new Date().toISOString(),
  });
}

export async function onRequestGet(context) {
  const live = await loadLivePages(context.env.DB, 1_000_000);
  return json({
    ok: true,
    pages: live.pages.map((page) => ({
      url: page.url,
      title: page.title,
      bytes: page.bytes,
      fetchedAt: page.fetched_at,
    })),
    fetchedAt: live.fetchedAt,
  });
}

export async function onRequest() {
  return fail('method_not_allowed', 'GET أو POST بس.', 405);
}
