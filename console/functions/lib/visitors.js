/**
 * الزائر: هوية واحدة تفضل معاه بين المحادثات.
 *
 * ليه كوكي مش IP: الـIP بيتغير (موبايل، شبكة تانية)، والـIP الخام بيانات
 * شخصية مش محتاجينها. الكوكي معرّف عشوائي، والـIP بيتخزن مشفّر معاه
 * كمرجع تقني بس.
 *
 * الخصوصية: كل ده تحت إشعار ظاهر للزائر + صفحة خصوصية بتقول إن الزيارات
 * بتتربط ببعضها. مفيش تخزين من غير الإشعارين دول.
 */
import { readCookies, sha256Hex } from './http.js';

const COOKIE = 'eyb_vid';
const YEAR_SECONDS = 60 * 60 * 24 * 365;

/** كوكي أول-طرف: HttpOnly + SameSite=Lax (المتصفح بيبعتها مع تنقّل داخلي بس). */
export function visitorCookie(id, { secure }) {
  const parts = [`${COOKIE}=${id}`, 'Path=/', 'HttpOnly', 'SameSite=Lax', `Max-Age=${YEAR_SECONDS}`];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

/**
 * بيجيب الزائر من الكوكي أو بيعمل واحد جديد.
 * بيرجّع { visitorId, setCookie? } — والـsetCookie بيتحط على الرد لو الزائر جديد.
 */
export async function ensureVisitor(db, request, env, { ipHash, country, city, referrer }) {
  const existing = readCookies(request).get(COOKIE);
  const secure = new URL(request.url).protocol === 'https:';

  if (existing && /^[0-9a-f-]{36}$/i.test(existing)) {
    await db
      .prepare(
        `UPDATE visitors SET last_seen = datetime('now'),
           sessions = sessions + 1,
           country = COALESCE(country, ?), city = COALESCE(city, ?),
           referrer = COALESCE(referrer, ?)
         WHERE id = ?`
      )
      .bind(country ?? null, city ?? null, referrer ?? null, existing)
      .run();
    // نسخة الاختبار بتتقرأ من صف الزائر — الزائر بيثبت على نسخة واحدة
    let variant = 'a';
    try {
      const row = await db.prepare('SELECT variant FROM visitors WHERE id = ?').bind(existing).first();
      if (row && (row.variant === 'a' || row.variant === 'b')) variant = row.variant;
    } catch {
      // العمود لسه مش موجود (قاعدة قديمة) — منكمل بالنسخة a
    }
    return { visitorId: existing, setCookie: null, hadCookie: true, variant };
  }

  const id = crypto.randomUUID();
  // اختبار A/B: الزائر الجديد بياخد نسخة عشوائية ٥٠/٥٠ ويثبت عليها
  const variant = crypto.getRandomValues(new Uint8Array(1))[0] < 128 ? 'a' : 'b';
  await db
    .prepare(
      `INSERT INTO visitors (id, ip_hash, first_seen, last_seen, sessions, conversations, country, city, referrer, variant)
       VALUES (?, ?, datetime('now'), datetime('now'), 1, 0, ?, ?, ?, ?)`
    )
    .bind(id, ipHash, country ?? null, city ?? null, referrer ?? null, variant)
    .run();

  return { visitorId: id, setCookie: visitorCookie(id, { secure }), hadCookie: false, variant };
}

/** هاش الـIP بنفس طريقة بقية المشروع. */
export async function hashIp(env, request, clientIp) {
  return sha256Hex(`${env.IP_SALT || ''}:${clientIp}`);
}

/** هيدرز كلاودفلير الجغرافية (بتيجي من الشبكة، ومش موجودة محليًا). */
export function geoFromRequest(request) {
  return {
    country: request.headers.get('cf-ipcountry') || null,
    city: request.headers.get('cf-ipcity') || null,
  };
}

export { COOKIE as VISITOR_COOKIE };
