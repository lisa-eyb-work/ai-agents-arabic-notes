/**
 * GET /api/admin/stats — أرقام سريعة فوق اللوحة.
 *
 * كلها استعلامات COUNT/SUM بسيطة على فهارس موجودة. الحاجة الوحيدة اللي
 * لازم تراقبها في الطبقة المجانية هي «الصفوف المقروءة في اليوم»، وده
 * الاستعلام ده بيقيسه لنفسه (راجع docs/database.md).
 */
import { json } from '../../lib/http.js';
import { getSettings } from '../../lib/settings.js';
import { todayUtc } from '../../lib/http.js';

export async function onRequestGet(context) {
  const { env } = context;
  const day = todayUtc();

  const today = await env.DB.prepare(
    `SELECT
       (SELECT COUNT(*) FROM messages WHERE created_at >= ?) AS messages_today,
       (SELECT COUNT(*) FROM messages WHERE created_at >= ? AND role = 'user') AS user_messages_today,
       (SELECT COUNT(*) FROM messages WHERE created_at >= ? AND blocked = 1) AS blocked_today,
       (SELECT COALESCE(SUM(COALESCE(prompt_tokens,0) + COALESCE(completion_tokens,0)),0)
          FROM messages WHERE created_at >= ?) AS tokens_today`
  )
    .bind(day, day, day, day)
    .first();

  const totals = await env.DB.prepare(
    `SELECT
       (SELECT COUNT(*) FROM conversations) AS conversations_total,
       (SELECT COUNT(*) FROM messages) AS messages_total`
  ).first();

  const rateLimit = await env.DB.prepare(
    `SELECT (SELECT COALESCE(SUM(count),0) FROM rate_limits WHERE day = ? AND ip_hash != '__global__') AS ip_messages_today,
            (SELECT count FROM rate_limits WHERE day = ? AND ip_hash = '__global__') AS global_today`
  )
    .bind(day, day)
    .first();

  /**
   * قمع التحويل: محادثات → محادثات فيها كلام → طلبات تواصل → ليدز متسجلة.
   * ومقسوم على نسختَي الافتتاحية (a/b) عشان A/B يتحسم بأرقام مش بإحساس.
   */
  const funnel = await env.DB.prepare(
    `SELECT
       COALESCE(c.variant, 'a') AS variant,
       COUNT(*) AS conversations,
       SUM(CASE WHEN c.message_count > 0 THEN 1 ELSE 0 END) AS talked,
       SUM(CASE WHEN l.id IS NOT NULL THEN 1 ELSE 0 END) AS contact_requests,
       SUM(CASE WHEN l.status IN ('submitted','contacted','won') THEN 1 ELSE 0 END) AS leads
     FROM conversations c
     LEFT JOIN leads l ON l.conversation_id = c.id
     GROUP BY COALESCE(c.variant, 'a')`
  ).all();

  const settings = await getSettings(env.DB);
  const keyName = settings.api_key_env || 'AI_API_KEY';

  return json({
    ok: true,
    day,
    today: {
      messages: today?.messages_today ?? 0,
      userMessages: today?.user_messages_today ?? 0,
      blocked: today?.blocked_today ?? 0,
      tokens: today?.tokens_today ?? 0,
    },
    totals: {
      conversations: totals?.conversations_total ?? 0,
      messages: totals?.messages_total ?? 0,
    },
    limits: {
      perIp: settings.daily_message_limit,
      global: settings.global_daily_limit,
      usedToday: rateLimit?.ip_messages_today ?? 0,
      globalUsedToday: rateLimit?.global_today ?? 0,
    },
    funnel: (funnel.results || []).map((row) => ({
      variant: row.variant,
      conversations: row.conversations ?? 0,
      talked: row.talked ?? 0,
      contactRequests: row.contact_requests ?? 0,
      leads: row.leads ?? 0,
      // نسبة التحويل: من اللي اتكلموا فعلاً لطلب التواصل
      rate: row.talked ? Math.round((row.contact_requests / row.talked) * 100) : 0,
    })),
    provider: {
      name: settings.provider,
      model: settings.model,
      keyConfigured: Boolean(env[keyName]),
      keyEnv: keyName,
    },
  });
}
