/** تسجيل الدخول، الجلسة، وحماية مسارات الأدمن. */
import test from 'node:test';
import assert from 'node:assert/strict';

import { onRequestPost as login } from '../functions/api/auth/login.js';
import { onRequestGet as sessionInfo } from '../functions/api/auth/session.js';
import { onRequestPost as logout } from '../functions/api/auth/logout.js';
import { onRequest as adminGuard } from '../functions/api/admin/_middleware.js';
import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  BASE,
  cookieFrom,
  getRequest,
  makeEnv,
  postJson,
} from './helpers/env.js';

const loginRequest = (body) => postJson(`${BASE}/api/auth/login`, body);

test('الدخول بالبيانات الصح بيرجّع 200 وكوكي HttpOnly موقّع', async () => {
  const { env } = makeEnv();
  const response = await login({ request: loginRequest({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }), env });

  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.email, ADMIN_EMAIL);

  const cookie = response.headers.get('set-cookie') || '';
  assert.match(cookie, /eyb_admin=/);
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Strict/);
  // الرد نفسه ما فيهوش التوكن ولا الباسورد
  assert.ok(!JSON.stringify(body).includes(ADMIN_PASSWORD));
});

test('الباسورد الغلط والإيميل الغلط بيرجّعوا نفس الـ401 ونفس الرسالة', async () => {
  const { env } = makeEnv();
  const wrongPassword = await login({ request: loginRequest({ email: ADMIN_EMAIL, password: 'nope' }), env });
  const wrongEmail = await login({ request: loginRequest({ email: 'someone@else.com', password: ADMIN_PASSWORD }), env });

  assert.equal(wrongPassword.status, 401);
  assert.equal(wrongEmail.status, 401);

  const a = await wrongPassword.json();
  const b = await wrongEmail.json();
  assert.equal(a.error, 'invalid_credentials');
  assert.equal(a.message, b.message, 'الرسالتين لازم يبقوا متطابقين — مفيش تأكيد إن الإيميل موجود');
});

test('محاولة الدخول الفاشلة بتتسجل في admin_audit', async () => {
  const { env, state } = makeEnv();
  await login({ request: loginRequest({ email: ADMIN_EMAIL, password: 'nope' }), env });
  assert.equal(state.audit.filter((row) => row.action === 'login.fail').length, 1);
});

test('البصمة (ADMIN_PASSWORD_HASH) بتتقدّم على النص، والنص مش بيتقري لو موجودة', async () => {
  const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ADMIN_PASSWORD)))]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  const { env } = makeEnv({ env: { ADMIN_PASSWORD_HASH: hash, ADMIN_PASSWORD: 'plain-text-that-must-be-ignored' } });

  const withHash = await login({ request: loginRequest({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }), env });
  assert.equal(withHash.status, 200);

  const withPlain = await login({
    request: loginRequest({ email: ADMIN_EMAIL, password: 'plain-text-that-must-be-ignored' }),
    env,
  });
  assert.equal(withPlain.status, 401, 'البصمة موجودة، فالنص الخام مش بيتقبل');
});

test('من غير ADMIN_EMAIL أو SESSION_SECRET الدخول بيرفض بـ500 ومش بيفتح بالغلط', async () => {
  const { env } = makeEnv({ env: { ADMIN_EMAIL: '', SESSION_SECRET: '' } });
  const response = await login({ request: loginRequest({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }), env });
  assert.equal(response.status, 500);
  assert.equal((await response.json()).error, 'not_configured');
});

test('الجلسة: بدون كوكي → authenticated:false، وبالكوكي الصح → true', async () => {
  const { env } = makeEnv();

  const anonymous = await sessionInfo({ request: getRequest(`${BASE}/api/auth/session`), env });
  assert.deepEqual(await anonymous.json(), { ok: true, authenticated: false });

  const loginResponse = await login({ request: loginRequest({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }), env });
  const cookie = cookieFrom(loginResponse);

  const authed = await sessionInfo({ request: getRequest(`${BASE}/api/auth/session`, { cookie }), env });
  const body = await authed.json();
  assert.equal(body.authenticated, true);
  assert.equal(body.email, ADMIN_EMAIL);
});

test('كوكي متزوّر أو موقّع بسر تاني مش بيتقبل', async () => {
  const { env } = makeEnv();
  const other = makeEnv({ env: { SESSION_SECRET: 'secret-tani-khales' } });
  const foreign = await login({
    request: loginRequest({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
    env: other.env,
  });

  const response = await sessionInfo({
    request: getRequest(`${BASE}/api/auth/session`, { cookie: cookieFrom(foreign) }),
    env,
  });
  assert.equal((await response.json()).authenticated, false);
});

test('ميدلوير /api/admin/* بيرفض بدون جلسة (401) وبيمرر الإيميل مع الجلسة', async () => {
  const { env } = makeEnv();
  const data = {};
  let reached = false;

  const denied = await adminGuard({
    request: getRequest(`${BASE}/api/admin/logs`),
    env,
    data,
    next: async () => {
      reached = true;
      return new Response('ok');
    },
  });
  assert.equal(denied.status, 401);
  assert.equal(reached, false, 'next() مش المفروض يتنفّذ بدون جلسة');

  const loginResponse = await login({ request: loginRequest({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }), env });
  const allowed = await adminGuard({
    request: getRequest(`${BASE}/api/admin/logs`, { cookie: cookieFrom(loginResponse) }),
    env,
    data,
    next: async () => {
      reached = true;
      return new Response('ok');
    },
  });
  assert.equal(allowed.status, 200);
  assert.equal(reached, true);
  assert.equal(data.adminEmail, ADMIN_EMAIL);
});

test('الخروج بيمسح الكوكي', async () => {
  const response = await logout();
  const cookie = response.headers.get('set-cookie') || '';
  assert.match(cookie, /eyb_admin=;/);
  assert.match(cookie, /Max-Age=0/);
});
