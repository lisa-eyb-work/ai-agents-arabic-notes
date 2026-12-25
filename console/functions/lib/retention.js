/**
 * الاحتفاظ بالبيانات: ٩٠ يوم وبعدها بيتشال.
 *
 * ليه: المحادثات فيها كلام زوار، ومفيش سبب نخزنه للأبد. أحمد ما حددش مدة،
 * والافتراضي اللي اتقرر هو ٩٠ يوم — موثّق في docs/privacy.md.
 *
 * ليه «تنظيف كسول» مش كرون: Pages Functions مش بتدعم Cron Triggers،
 * وعشان نفضل في الطبقة المجانية من غير Worker إضافي، بننضّف مع طلب عادي
 * باحتمال ١ من ٥٠. النتيجة: التنظيف بيحصل كل ما في حركة على الموقع،
 * والتكلفة صفر تقريبًا (استعلام DELETE واحد على فهرس created_at).
 */

/** مدة الاحتفاظ بالأيام. */
export const RETENTION_DAYS = 90;

/** احتمال التنظيف في الطلب الواحد (١ من ٥٠). */
const PURGE_CHANCE = 1 / 50;

/**
 * بينضّف المحادثات الأقدم من ٩٠ يوم (والرسائل والليدز بيتشالوا معاها
 * بـON DELETE CASCADE). بيرجّع عدد الصفوف اللي اتشالت، أو 0 لو ما اشتغلش.
 */
export async function maybePurgeOldData(db, random = Math.random()) {
  if (random >= PURGE_CHANCE) return 0;
  try {
    const result = await db
      .prepare(`DELETE FROM conversations WHERE created_at < datetime('now', '-${RETENTION_DAYS} days')`)
      .run();
    return result?.meta?.changes ?? 0;
  } catch {
    // التنظيف مش حرج: لو فشل ما نكسرش الشات
    return 0;
  }
}
