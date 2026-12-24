/** بيئة اختبار جاهزة: D1 وهمي + أسرار ثابتة، ومساعدات بناء الطلبات. */
import { createFakeD1 } from './fake-d1.js';

export const ADMIN_EMAIL = 'admin@eybtech.com';
export const ADMIN_PASSWORD = 'correct-horse-battery-staple';

export function makeEnv({ settings, env, knowledgePages } = {}) {
  const { db, state } = createFakeD1({ settings, knowledgePages });
  const fullEnv = {
    DB: db,
    IP_SALT: 'test-ip-salt',
    ADMIN_EMAIL,
    ADMIN_PASSWORD,
    SESSION_SECRET: 'test-session-secret',
    ...env,
  };
  return { env: fullEnv, state };
}

export function postJson(url, body, headers = {}) {
  return new Request(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: JSON.stringify(body),
  });
}

export function getRequest(url, headers = {}) {
  return new Request(url, { headers });
}

/** كوكي الجلسة من رد الدخول، جاهز يتحط في الهيدر. */
export function cookieFrom(response) {
  const raw = response.headers.get('set-cookie') || '';
  return raw.split(';')[0];
}

export const BASE = 'https://eyb-agent-console.test';

export async function loginCookie(env) {
  const { onRequestPost } = await import('../../functions/api/auth/login.js');
  const response = await onRequestPost({
    request: postJson(`${BASE}/api/auth/login`, { email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
    env,
  });
  if (response.status !== 200) throw new Error(`login فشل في التحضير: ${response.status}`);
  return cookieFrom(response);
}
