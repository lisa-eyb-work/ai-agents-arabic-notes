/**
 * اختبار قاعدة «ما تعيدش صياغة سؤال الزائر».
 * السبب: النموذج كان بيبدأ بـ«فهمت إنك عايز تعرف الخدمات…» قبل الجواب،
 * وأحمد طلب إن السؤال المباشر يتجاوب على طول. الاختبار بيثبت إن الشيل
 * بيشتغل على الصياغة المتكررة وبيسيب الردود العادية زي ما هي.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { stripRestatement } from '../functions/api/chat.js';

test('بيشيل جملة إعادة الصياغة ويسيب الجواب', () => {
  const out = stripRestatement(
    'فهمت إنك عايز تعرف الخدمات اللي بنقدمها. بنشتغل في تلات خدمات: تطبيقات ويب، ذكاء اصطناعي، واستشارات تقنية. إنت شغال في إيه؟'
  );
  assert.ok(out.startsWith('بنشتغل في تلات خدمات'), out);
  assert.ok(!out.includes('فهمت إنك'), out);
});

test('بيسيب الرد العادي زي ما هو', () => {
  const text = 'أيوة. بنعمل أنظمة مخزون كاملة بقاعدة بيانات وتقارير. عندك كام فرع؟';
  assert.equal(stripRestatement(text), text);
});

test('بيسيب النص القصير اللي مالوش جملة تانية', () => {
  const text = 'فهمت إنك عايز تعرف الخدمات.';
  assert.equal(stripRestatement(text), text);
});
