/**
 * تنسيق التواريخ والأرقام — كلها بالعربي وبأرقام لاتينية.
 *
 * ليه أرقام لاتينية: قواعد المشروع (المكتوبة في بقية الريبو) أرقام لاتينية في
 * الواجهة. الأرقام العربية-هندية في الكود بتلخبط لما تتنسخ في JSON أو لوغ.
 */
export function formatDate(value: string | null | undefined): string {
  if (!value) return '—';
  // القاعدة بترجّع التوقيت بصيغة "YYYY-MM-DD HH:MM:SS" بتوقيت UTC
  const iso = value.includes('T') ? value : value.replace(' ', 'T') + 'Z';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('ar-EG', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'Africa/Cairo',
    numberingSystem: 'latn',
  }).format(date);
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
