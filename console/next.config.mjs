/**
 * إعداد Next.js لمشروع Cloudflare Pages المجاني.
 *
 * output: 'export'
 *   بيخلي `next build` يطلّع ملفات ستاتيك بالكامل في فولدر `out/`.
 *   السبب: Pages المجاني بيقدّم ملفات ستاتيك بس، وأي حاجة محتاجة سيرفر
 *   (SSR أو API routes بتاعة Next) مش هتشتغل عليه من غير Workers مدفوعة.
 *   يعني مفيش Node على السيرفر خالص — كل اللي بيشتغل على السيرفر هو
 *   دوال Pages الصغيرة اللي في `functions/` (JavaScript عادي).
 *
 * trailingSlash: true
 *   بيخلي كل صفحة تطلع فولدر فيه index.html (`/admin/index.html` بدل
 *   `admin.html`). Pages بيعرف يقدّم الشكلين، بس الفولدر أنضف في الروابط
 *   وبيمنع مشاكل في المسارات النسبية.
 *
 * images.unoptimized: true
 *   مُحسِّن الصور بتاع Next محتاج سيرفر. مع export لازم نقفله، وإلا البيلد
 *   بيفشل. إحنا مش بنستخدم next/image أصلاً، بس ده بيقفل الباب.
 */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
