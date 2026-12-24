/**
 * الصفحة العامة — شات مع وكيل الدعم، من غير تسجيل.
 *
 * الصفحة دي ستاتيك بالكامل: مفيش أي بيانات بتتجهّز على السيرفر وقت البيلد.
 * كل حاجة بتيجي من /api/config و/api/chat بعد ما الصفحة تفتح.
 */
import ChatApp from '@/components/ChatApp';

export default function HomePage() {
  return <ChatApp />;
}
