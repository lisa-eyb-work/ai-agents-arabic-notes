/**
 * قراءة وكتابة إعدادات الوكيل (الصف الوحيد في جدول settings).
 *
 * ليه الحقول مسموحة بقائمة صريحة: أي PUT جاي من المتصفح، فلو أخدنا كل حاجة
 * فيها، حد يقدر يكتب عمود مش موجود أو يحقن قيمة غريبة. القائمة دي هي
 * العقد بين الواجهة والقاعدة.
 */

import { json } from './http.js';

/** الحقول القابلة للتعديل من اللوحة: النوع + حدوده. */
export const SETTINGS_FIELDS = {
  agent_name: { type: 'string', max: 80 },
  welcome_message: { type: 'string', max: 600 },
  // سطر الافتتاحية الثاني في اختبار A/B — اختياري (فاضي = الاختبار مقفول)
  welcome_message_b: { type: 'string', max: 600, nullable: true },
  system_prompt: { type: 'string', max: 8000 },
  provider: { type: 'string', max: 40 },
  base_url: { type: 'string', max: 200, url: true },
  model: { type: 'string', max: 120 },
  api_key_env: { type: 'string', max: 60, pattern: /^[A-Z][A-Z0-9_]*$/ },
  temperature: { type: 'number', min: 0, max: 2 },
  max_output_tokens: { type: 'number', min: 64, max: 4096 },
  history_turns: { type: 'number', min: 0, max: 20 },
  daily_message_limit: { type: 'number', min: 1, max: 1000 },
  global_daily_limit: { type: 'number', min: 0, max: 100000 },
  guardrails_enabled: { type: 'boolean' },
  knowledge_enabled: { type: 'boolean' },
  guardrail_rules: { type: 'string', max: 4000, json: true },
};

/** تحويل صف القاعدة لشكل JSON واضح للواجهة. */
export function toApiShape(row) {
  if (!row) return null;
  return {
    agentName: row.agent_name,
    welcomeMessage: row.welcome_message,
    welcomeMessageB: row.welcome_message_b ?? null,
    systemPrompt: row.system_prompt,
    provider: row.provider,
    baseUrl: row.base_url,
    model: row.model,
    apiKeyEnv: row.api_key_env,
    temperature: row.temperature,
    maxOutputTokens: row.max_output_tokens,
    historyTurns: row.history_turns,
    dailyMessageLimit: row.daily_message_limit,
    globalDailyLimit: row.global_daily_limit,
    guardrailsEnabled: row.guardrails_enabled === 1,
    knowledgeEnabled: row.knowledge_enabled === 1,
    guardrailRules: row.guardrail_rules,
    updatedAt: row.updated_at,
    updatedBy: row.updated_by,
  };
}

/** تحويل أسماء الواجهة (camelCase) لأسماء الأعمدة. */
const API_TO_COLUMN = {
  agentName: 'agent_name',
  welcomeMessage: 'welcome_message',
  welcomeMessageB: 'welcome_message_b',
  systemPrompt: 'system_prompt',
  provider: 'provider',
  baseUrl: 'base_url',
  model: 'model',
  apiKeyEnv: 'api_key_env',
  temperature: 'temperature',
  maxOutputTokens: 'max_output_tokens',
  historyTurns: 'history_turns',
  dailyMessageLimit: 'daily_message_limit',
  globalDailyLimit: 'global_daily_limit',
  guardrailsEnabled: 'guardrails_enabled',
  knowledgeEnabled: 'knowledge_enabled',
  guardrailRules: 'guardrail_rules',
};

/** قراءة الإعدادات. بيرمي خطأ مفهوم لو السكيما مش متطبّقة. */
export async function getSettings(db) {
  const row = await db.prepare('SELECT * FROM settings WHERE id = 1').first();
  if (!row) {
    throw new Error(
      'جدول الإعدادات فاضي — شغّل schema.sql الأول (npm run db:local محليًا، npm run db:remote على Cloudflare)'
    );
  }
  return row;
}

/**
 * التحقق من قيمة واحدة.
 * بيرجّع { ok, value, error } — والقيمة اتحوّلت لنوع العمود.
 */
function coerce(key, raw) {
  const spec = SETTINGS_FIELDS[key];
  if (!spec) return { ok: false, error: `حقل غير معروف: ${key}` };

  if (spec.type === 'boolean') {
    return { ok: true, value: raw ? 1 : 0 };
  }

  if (spec.type === 'number') {
    const n = Number(raw);
    if (!Number.isFinite(n)) return { ok: false, error: `${key}: لازم رقم` };
    if (n < spec.min || n > spec.max) {
      return { ok: false, error: `${key}: لازم بين ${spec.min} و${spec.max}` };
    }
    return { ok: true, value: n };
  }

  const text = String(raw ?? '').trim();
  if (text.length > spec.max) return { ok: false, error: `${key}: أطول من ${spec.max} حرف` };
  if (spec.pattern && !spec.pattern.test(text)) {
    return { ok: false, error: `${key}: شكل غير صالح (حروف كبيرة وأرقام و_ بس)` };
  }
  if (spec.url) {
    try {
      const u = new URL(text);
      if (!['http:', 'https:'].includes(u.protocol)) throw new Error('protocol');
    } catch {
      return { ok: false, error: `${key}: لازم لينك كامل يبدأ بـhttps://` };
    }
  }
  if (spec.json) {
    try {
      JSON.parse(text);
    } catch {
      return { ok: false, error: `${key}: JSON غير صالح` };
    }
  }
  return { ok: true, value: text };
}

/**
 * تحديث الإعدادات. بيرجّع { ok, changed: [...] } أو { ok:false, error }.
 * بنحدّث الحقول اللي جت بس — الباقي بيفضل زي ما هو.
 */
export async function updateSettings(db, patch, actor) {
  const changed = [];
  const sets = [];
  const values = [];

  for (const [apiKey, raw] of Object.entries(patch || {})) {
    const column = API_TO_COLUMN[apiKey];
    if (!column) continue; // حقل مش من حقولنا: بنتجاهله بدل ما نفشل الطلب كله
    const result = coerce(column, raw);
    if (!result.ok) return { ok: false, error: result.error };
    sets.push(`${column} = ?`);
    values.push(result.value);
    changed.push(column);
  }

  if (sets.length === 0) return { ok: true, changed: [] };

  values.push(actor || null);
  await db
    .prepare(
      `UPDATE settings SET ${sets.join(', ')}, updated_at = datetime('now'), updated_by = ? WHERE id = 1`
    )
    .bind(...values)
    .run();

  return { ok: true, changed };
}

/** سطر في سجل الأدمن. */
export async function audit(db, action, actor, detail) {
  await db
    .prepare('INSERT INTO admin_audit (action, actor, detail) VALUES (?, ?, ?)')
    .bind(action, actor || null, detail ? String(detail).slice(0, 500) : null)
    .run();
}

export { json };
