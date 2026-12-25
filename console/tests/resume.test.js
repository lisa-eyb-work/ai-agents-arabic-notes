/**
 * اختبار اللينك المحفوظ (مسار الرجوع بدون إيميل).
 * السبب: أحمد اختار إن الزائر يرجع لمحادثته بلينك بس. الاختبار بيثبت
 * إن التوكن عشوائي وصالح، وإن اللينك بيتبني صح، وإن أي توكن مش ٦٤ hex
 * بيترفض قبل أي استعلام على القاعدة.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { newReturnToken, buildResumeUrl, isReturnToken } from '../functions/lib/resume.js';

test('التوكن ٦٤ حرف hex وعشوائي', () => {
  const a = newReturnToken();
  const b = newReturnToken();
  assert.match(a, /^[a-f0-9]{64}$/);
  assert.notEqual(a, b);
});

test('اللينك بيتبني على الأصل من غير سلاش مكرر', () => {
  assert.equal(buildResumeUrl('https://eyb-agent-console.pages.dev/', 'abc'), 'https://eyb-agent-console.pages.dev/?c=abc');
  assert.equal(buildResumeUrl('https://x.dev', 'abc'), 'https://x.dev/?c=abc');
});

test('توكن غلط أو ناقص بيترفض', () => {
  assert.equal(isReturnToken(''), false);
  assert.equal(isReturnToken('abc'), false);
  assert.equal(isReturnToken('../etc/passwd'), false);
  assert.equal(isReturnToken('A'.repeat(64)), false); // حروف كابيتال مش من التوليد
  assert.equal(isReturnToken(newReturnToken()), true);
});
