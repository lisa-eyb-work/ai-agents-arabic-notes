/**
 * GET  /api/admin/settings — كل الإعدادات (بعد التحقق من الجلسة)
 * PUT  /api/admin/settings — تعديل جزئي
 *
 * الـPUT بياخد أي مجموعة من الحقول، بيعدّل اللي جاي بس. كل تعديل بيتسجل
 * في admin_audit بأسماء الحقول اللي اتغيرت.
 */
import { json, fail, readJson } from '../../lib/http.js';
import { getSettings, updateSettings, toApiShape, audit } from '../../lib/settings.js';
import { PROVIDER_PRESETS } from '../../lib/provider.js';

export async function onRequestGet(context) {
  const row = await getSettings(context.env.DB);
  return json({ ok: true, settings: toApiShape(row), providers: PROVIDER_PRESETS });
}

export async function onRequestPut(context) {
  const body = await readJson(context.request);
  if (!body || typeof body !== 'object') return fail('bad_request', 'الطلب مش مفهوم.', 400);

  const result = await updateSettings(context.env.DB, body, context.data.adminEmail);
  if (!result.ok) return fail('invalid_field', result.error, 400);
  if (result.changed.length === 0) return json({ ok: true, changed: [], settings: toApiShape(await getSettings(context.env.DB)) });

  await audit(context.env.DB, 'settings.update', context.data.adminEmail, result.changed.join(','));

  return json({ ok: true, changed: result.changed, settings: toApiShape(await getSettings(context.env.DB)) });
}

export async function onRequest() {
  return fail('method_not_allowed', 'GET أو PUT بس.', 405);
}
