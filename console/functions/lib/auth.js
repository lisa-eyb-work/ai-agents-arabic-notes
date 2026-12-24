/**
 * تسجيل دخول الأدمن — حساب واحد بس، من متغيرات البيئة.
 *
 * ليه مفيش جدول مستخدمين: الطلب نفسه قال «حساب واحد، إيميل وباسورد من
 * environment variables». جدول مستخدمين لصف واحد = كود زيادة وسطح هجوم زيادة.
 *
 * الجلسة: توكن موقّع بـHMAC-SHA256 في كوكي HttpOnly.
 *   - HttpOnly: الجافاسكريبت في الصفحة ما يقدرش يقراه (حماية من XSS).
 *   - SameSite=Strict: أي طلب من موقع تاني مش بياخد الكوكي (حماية من CSRF).
 *   - مفيش جدول جلسات: التوكن نفسه فيه تاريخ الانتهاء وموقّع، فمفيش صفوف
 *     بتتكتب في D1 على كل دخول. الخروج = مسح الكوكي.
 */

import { readCookies, sha256Hex } from './http.js';

const COOKIE_NAME = 'eyb_admin';
const SESSION_TTL_SECONDS = 60 * 60 * 12; // ١٢ ساعة — يوم شغل

/* ----------------------------- أدوات تشفير ----------------------------- */

function b64urlEncode(text) {
  return btoa(text).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlDecode(text) {
  const padded = text.replace(/-/g, '+').replace(/_/g, '/');
  return atob(padded + '='.repeat((4 - (padded.length % 4)) % 4));
}

/** توقيع HMAC-SHA256 بـbase64url. */
async function sign(secret, data) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return b64urlEncode(String.fromCharCode(...new Uint8Array(sig)));
}

/** مقارنة نصين في زمن ثابت — عشان التوقيت ما يدلّش على عدد الحروف الصح. */
function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/* ------------------------------- الجلسة -------------------------------- */

/** توكن = base64url(payload) + "." + توقيع. */
export async function createSession(email, secret) {
  const payload = { sub: email, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS };
  const body = b64urlEncode(JSON.stringify(payload));
  const sig = await sign(secret, body);
  return `${body}.${sig}`;
}

/** بيرجّع الـpayload لو التوكن سليم ومش منتهي، وإلا null. */
export async function verifySession(token, secret) {
  if (!token || !secret) return null;
  const dot = token.lastIndexOf('.');
  if (dot < 1) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = await sign(secret, body);
  if (!timingSafeEqual(sig, expected)) return null;
  try {
    const payload = JSON.parse(b64urlDecode(body));
    if (!payload?.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

/* ------------------------------ كلمة السر ------------------------------- */

/**
 * التحقق من كلمة سر الأدمن.
 * الأولوية لـADMIN_PASSWORD_HASH (بصمة SHA-256 hex) لو موجودة، وبعدها
 * ADMIN_PASSWORD كنص. الاتنين بيتقارنوا في زمن ثابت.
 * لو مفيش أي واحد فيهم، الدخول مرفوض دايمًا (مش مفتوح بالغلط).
 */
export async function verifyAdminCredentials(email, password, env) {
  const expectedEmail = (env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (!expectedEmail || !password) return false;
  if ((email || '').trim().toLowerCase() !== expectedEmail) return false;

  const hash = (env.ADMIN_PASSWORD_HASH || '').trim().toLowerCase();
  if (hash) {
    const inputHash = await sha256Hex(password);
    return timingSafeEqual(inputHash, hash);
  }

  const plain = env.ADMIN_PASSWORD || '';
  if (!plain) return false;
  // مقارنة النص الخام: بنقارن البصمة برضه عشان الطول ما يبانش
  return timingSafeEqual(await sha256Hex(password), await sha256Hex(plain));
}

/* ------------------------------- الكوكي -------------------------------- */

export function sessionCookie(token, { secure }) {
  const parts = [
    `${COOKIE_NAME}=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  // Secure على https بس — على http محلي المتصفح بيرفض يحفظها
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;
}

/** هل الطلب جاي على https؟ (محليًا wrangler بيشتغل http) */
export function isSecureRequest(request) {
  return new URL(request.url).protocol === 'https:';
}

/** الجلسة الحالية من الكوكي، أو null. */
export async function currentSession(request, env) {
  const token = readCookies(request).get(COOKIE_NAME);
  if (!token) return null;
  return verifySession(token, env.SESSION_SECRET);
}

/** اختصار: هل الطلب ده أدمن مسجّل دخول؟ */
export async function requireAdmin(request, env) {
  const session = await currentSession(request, env);
  return session?.sub || null;
}
