/**
 * لوحة الأدمن.
 *
 * الحماية الحقيقية على السيرفر: أي نداء لـ/api/admin/* بيترفض من غير جلسة
 * (شوف functions/api/admin/_middleware.js). الصفحة دي بتفحص الجلسة عشان
 * تعرض صفحة الدخول بدل اللوحة، لكن ده ترتيب للعرض بس — مش هو الحماية.
 */
import AdminDashboard from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  return <AdminDashboard />;
}
