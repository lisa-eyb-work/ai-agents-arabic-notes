/** الحد اليومي: لكل IP وللموقع — وأهم حاجة إن الزيادة ذرّية. */
import test from 'node:test';
import assert from 'node:assert/strict';

import { onRequestPost as chat } from '../functions/api/chat.js';
import { BASE, makeEnv, postJson } from './helpers/env.js';

const say = (env, text, headers = {}) =>
  chat({ request: postJson(`${BASE}/api/chat`, { message: text }, headers), env });

test('الرسالة اللي بعد الحد بترجع 429 daily_limit', async () => {
  const { env } = makeEnv({ settings: { daily_message_limit: 2, global_daily_limit: 0 } });

  const first = await say(env, 'أول رسالة');
  const second = await say(env, 'تاني رسالة');
  const third = await say(env, 'تالت رسالة');

  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.equal(third.status, 429);

  const body = await third.json();
  assert.equal(body.error, 'daily_limit');
  assert.equal(body.limit, 2);
  assert.equal(body.remaining, 0);
});

test('الردود الناجحة بتقول كام رسالة فاضلة', async () => {
  const { env } = makeEnv({ settings: { daily_message_limit: 3, global_daily_limit: 0 } });
  const first = await (await say(env, 'مرحبا')).json();
  assert.equal(first.remaining, 2);
});

test('السقف العام للموقع بيوقف حتى لو الزائر عنده رسائل فاضلة', async () => {
  const { env } = makeEnv({ settings: { daily_message_limit: 50, global_daily_limit: 1 } });

  const first = await say(env, 'رسالة أولى', { 'cf-connecting-ip': '1.1.1.1' });
  const second = await say(env, 'رسالة تانية', { 'cf-connecting-ip': '2.2.2.2' });

  assert.equal(first.status, 200);
  assert.equal(second.status, 429);
  assert.equal((await second.json()).error, 'global_limit');
});

test('العداد بيتخزن مشفّر: مفيش IP خام في القاعدة', async () => {
  const { env, state } = makeEnv({ settings: { daily_message_limit: 10 } });
  await say(env, 'رسالة', { 'cf-connecting-ip': '203.0.113.7' });

  const keys = [...state.rateLimits.keys()];
  assert.ok(keys.length > 0);
  assert.ok(!keys.some((key) => key.includes('203.0.113.7')), 'الـIP الخام مش المفروض يظهر في المفتاح');
  // المفاتيح: ip:<هاش 64> أو v:<معرّف زائر> أو __global__
  assert.ok(
    keys.every(
      (key) =>
        /^ip:[a-f0-9]{64}\|/.test(key) || /^v:[0-9a-f-]{36}\|/.test(key) || key.startsWith('__global__|')
    ),
    `مفاتيح غير متوقعة: ${keys.join(', ')}`
  );
});

test('الرسالة الفاضية بترجع 400 قبل ما تلمس العداد', async () => {
  const { env, state } = makeEnv();
  const response = await chat({ request: postJson(`${BASE}/api/chat`, { message: '   ' }), env });
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error, 'empty_message');
  assert.equal(state.rateLimits.size, 0);
});
