/**
 * تنسيق التواريخ والأرقام — كلها بالعربي وبأرقام لاتينية.
 *
 * ليه أرقام لاتينية: قواعد المشروع (المكتوبة في بقية الريبو) أرقام لاتينية في
 * الواجهة. الأرقام العربية-هندية في الكود بتلخبط لما تتنسخ في JSON أو لوغ.
 */
/**
 * تاريخ + وقت بشكل مقروء.
 *
 * ليه مش `Intl.DateTimeFormat` بس: مع `ar-EG` المنسّق بيرجّع ترتيب مختلط
 * ("25‏/12‏/2026، 1:08 ص")، وفي سياق RTL بيتقلب على الشاشة لـ"1.08.2026/12/25".
 * فبناخد الأجزاء (formatToParts) ونركّبها بإيدينا بترتيب ثابت:
 *   "25 ديسمبر 2026 · 1:08 ص"
 * اسم الشهر بالحروف بيشيل أي احتمال لبس في الأرقام.
 */
export function formatDate(value: string | null | undefined): string {
  if (!value) return '—';
  const iso = value.includes('T') ? value : value.replace(' ', 'T') + 'Z';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return value;

  const parts = new Intl.DateTimeFormat('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Africa/Cairo',
    numberingSystem: 'latn',
  }).formatToParts(date);

  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  const day = pick('day');
  const month = pick('month');
  const year = pick('year');
  const hour = pick('hour').replace(/^0(?=\d)/, '');
  const minute = pick('minute');
  const period = pick('dayPeriod');

  return `${day} ${month} ${year} · ${hour}:${minute} ${period}`.trim();
}

export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined) return '0';
  return new Intl.NumberFormat('ar-EG', { numberingSystem: 'latn' }).format(value);
}

/** «قبل ٣ دقايق» — بتستخدم في السجل عشان تعرف آخر نشاط بسرعة. */
export function relativeTime(value: string | null | undefined): string {
  if (!value) return '';
  const iso = value.includes('T') ? value : value.replace(' ', 'T') + 'Z';
  const date = new Date(iso).getTime();
  if (Number.isNaN(date)) return '';
  const diffMinutes = Math.round((Date.now() - date) / 60000);
  if (diffMinutes < 1) return 'دلوقتي';
  if (diffMinutes < 60) return `قبل ${diffMinutes} دقيقة`;
  const hours = Math.round(diffMinutes / 60);
  if (hours < 24) return `قبل ${hours} ساعة`;
  const days = Math.round(hours / 24);
  return `قبل ${days} يوم`;
}
