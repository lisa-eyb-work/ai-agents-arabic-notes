/**
 * حد الرسائل اليومي — لكل IP ولكل الموقع.
 *
 * ليه ده أهم ملف في المشروع: الصفحة العامة مفتوحة لأي حد، وكل رسالة بتكلف
 * استدعاء للموديل. من غير الحد ده، أي حد (أو بوت) يقدر يحرق مفتاح API
 * في دقايق.
 *
 * ليه استعلام واحد: بنزوّد العداد وبنقراه في نفس الـstatement
 * (INSERT ... ON CONFLICT DO UPDATE ... RETURNING). لو عملناها قراءة وبعدين
 * كتابة، طلبين في نفس اللحظة يعدّوا الحد. هنا الزيادة ذرّية في القاعدة.
 *
 * المفتاح '__global__' محجوز للعدّاد العام — بيستخدم نفس الجدول عشان
 * يبقى نفس المنطق ونفس الذرّية.
 */

import { todayUtc } from './http.js';

const GLOBAL_KEY = '__global__';

/** يزوّد العدّاد ويرجّع القيمة الجديدة. */
async function bump(db, key, day) {
  const row = await db
    .prepare(
      `INSERT INTO rate_limits (ip_hash, day, count)
       VALUES (?, ?, 1)
       ON CONFLICT(ip_hash, day) DO UPDATE SET count = count + 1, updated_at = datetime('now')
       RETURNING count`
    )
    .bind(key, day)
    .first();
  return row?.count ?? 1;
}

/** يرجّع العداد الحالي من غير زيادة (للعرض في الصفحة). */
export async function peek(db, key, day = todayUtc()) {
  const row = await db
    .prepare('SELECT count FROM rate_limits WHERE ip_hash = ? AND day = ?')
    .bind(key, day)
    .first();
  return row?.count ?? 0;
}

/**
 * الفحص الرئيسي.
 * الترتيب مقصود: العدّاد العام الأول (لو الموقع كله وقف، مش مهم نزوّد عدّاد
 * الزائر)، وبعده عدّاد الـIP.
 *
 * بيرجّع:
 *   { allowed:true, remaining, limit }
 *   { allowed:false, scope:'global'|'ip', limit, used }
 */
export async function checkAndBump(db, { ipHash, perIpLimit, globalLimit }) {
  const day = todayUtc();

  if (globalLimit > 0) {
    const globalCount = await bump(db, GLOBAL_KEY, day);
    if (globalCount > globalLimit) {
      return { allowed: false, scope: 'global', limit: globalLimit, used: globalCount - 1 };
    }
  }

  const ipCount = await bump(db, ipHash, day);
  if (ipCount > perIpLimit) {
    return { allowed: false, scope: 'ip', limit: perIpLimit, used: perIpLimit };
  }

  return { allowed: true, remaining: Math.max(0, perIpLimit - ipCount), limit: perIpLimit };
}

/** كام رسالة فاضلة للزائر النهاردة. */
export async function remainingFor(db, ipHash, perIpLimit) {
  const used = await peek(db, ipHash);
  return Math.max(0, perIpLimit - used);
}

export { GLOBAL_KEY };
