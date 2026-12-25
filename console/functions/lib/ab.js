/**
 * اختبار A/B للافتتاحية — على مستوى الزائر.
 *
 * ليه على مستوى الزائر مش الجلسة: الزائر بيثبت على نسخة واحدة، فالمقارنة
 * بين مجموعتين مختلفتين من الناس مش بين نفس الشخص مرتين. النسخة بتتحدد
 * أول زيارة وبتتخزن في visitors.variant.
 */

/** بيختار سطر الافتتاحية المناسب للنسخة. */
export function pickWelcome(settings, variant) {
  const b = typeof settings?.welcomeMessageB === 'string' ? settings.welcomeMessageB.trim() : '';
  if (variant === 'b' && b) return b;
  return settings?.welcomeMessage ?? '';
}
