/** /api/config: اللي بيروح للمتصفح، واللي ممنوع يروح. */
import test from 'node:test';
import assert from 'node:assert/strict';

import { onRequestGet as config } from '../functions/api/config.js';
import { onRequestPost as chat } from '../functions/api/chat.js';
import { BASE, getRequest, makeEnv, postJson } from './helpers/env.js';

test('الـconfig بيقول إنه ديمو لما المزوّد mock، ومفيش مفتاح مضبوط', async () => {
  const { env } = makeEnv();
  const body = await (await config({ request: getRequest(`${BASE}/api/config`), env })).json();

  assert.equal(body.ok, true);
  assert.equal(body.demoMode, true);
  assert.equal(body.providerConfigured, false);
  assert.equal(body.dailyLimit, 30);
  assert.equal(body.remaining, 30);
  assert.ok(body.demoNotice.includes('عرض تجريبي'));
  assert.equal(body.contact.email, 'info@eybtech.com');
});

test('الـconfig مش بيسرّب أي إعداد داخلي', async () => {
  const { env } = makeEnv();
  const body = await (await config({ request: getRequest(`${BASE}/api/config`), env })).json();
  const serialized = JSON.stringify(body);

  for (const forbidden of ['systemPrompt', 'system_prompt', 'apiKeyEnv', 'api_key_env', 'baseUrl', 'base_url', 'model', 'guardrail']) {
    assert.ok(!serialized.includes(forbidden), `الـconfig بيسرّب ${forbidden}`);
  }
  assert.ok(!('apiKey' in body));
});

test('remaining بينقص بعد كل رسالة، وبيتملّى من جديد لزائر تاني', async () => {
  const { env } = makeEnv({ settings: { daily_message_limit: 5, global_daily_limit: 0 } });

  await chat({ request: postJson(`${BASE}/api/chat`, { message: 'مرحبا' }, { 'cf-connecting-ip': '9.9.9.9' }), env });
  await chat({ request: postJson(`${BASE}/api/chat`, { message: 'تاني' }, { 'cf-connecting-ip': '9.9.9.9' }), env });

  const mine = await (
    await config({ request: getRequest(`${BASE}/api/config`, { 'cf-connecting-ip': '9.9.9.9' }), env })
  ).json();
  assert.equal(mine.remaining, 3);

  const other = await (
    await config({ request: getRequest(`${BASE}/api/config`, { 'cf-connecting-ip': '8.8.8.8' }), env })
  ).json();
  assert.equal(other.remaining, 5);
});

test('قاعدة مش مجهّزة → 500 schema_missing برسالة مفهومة', async () => {
  const { env } = makeEnv();
  env.DB = {
    prepare() {
      return { bind: () => ({ first: async () => null, all: async () => ({ results: [] }), run: async () => ({}) }) };
    },
  };
  const response = await config({ request: getRequest(`${BASE}/api/config`), env });
  assert.equal(response.status, 500);
  assert.equal((await response.json()).error, 'schema_missing');
});
