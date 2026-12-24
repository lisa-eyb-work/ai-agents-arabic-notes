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
    provider: {
      name: settings.provider,
      model: settings.model,
      keyConfigured: Boolean(env[keyName]),
      keyEnv: keyName,
    },
  });
}
