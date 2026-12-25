/**
 * اختبار A/B على مستوى الزائر.
 * السبب: المقارنة لازم تكون بين زوار ثابتين على نسخة واحدة، مش بين جلسات.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { pickWelcome } from '../functions/lib/ab.js';

const settings = { welcomeMessage: 'أهلاً (أ)', welcomeMessageB: 'أهلاً (ب)' };

test('النسخة أ هي الافتراضي', () => {
  assert.equal(pickWelcome(settings, 'a'), 'أهلاً (أ)');
});

test('النسخة ب بتظهر لو ليها سطر', () => {
  assert.equal(pickWelcome(settings, 'b'), 'أهلاً (ب)');
});

test('لو النسخة ب فاضية الكل بياخد أ', () => {
  assert.equal(pickWelcome({ ...settings, welcomeMessageB: null }, 'b'), 'أهلاً (أ)');
  assert.equal(pickWelcome({ ...settings, welcomeMessageB: '   ' }, 'b'), 'أهلاً (أ)');
});
