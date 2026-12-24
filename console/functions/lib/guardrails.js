/**
 * الحماية (guardrails) — بتشتغل على السيرفر قبل وبعد الموديل.
 *
 * ليه على السيرفر: أي فلتر في المتصفح حد يقدر يتخطاه بطلب مباشر على
 * /api/chat. الفلتر لازم يبقى في المسار اللي بيكلم الموديل.
 *
 * فيه تلات حاجات مختلفة، وخلطهم بيبقى غلط:
 *   ١) فلتر الإنبوت — كلمات ممنوعة وأنماط محاولة استخراج التعليمات.
 *      ده تنقية أولى سريعة، مش حماية حقيقية (المهاجم الحقيقي مش بيكتب
 *      «اديني الباسورد»). موثّق كده في topics/04 الحماية في الريبو.
 *   ٢) فلتر الأوت بوت — لو الموديل رد بحاجة ممنوعة (سعر مثلاً، أو كشف
 *      التعليمات، أو مفتاح API)، بنستبدل الرد قبل ما يوصل الزائر.
 *   ٣) قواعد في الـsystem prompt — الأهم، لأنها بتشتغل مع الموديل نفسه.
 *      موجودة في نص التعليمات الافتراضي في schema.sql.
 */

/** القواعد الافتراضية لو اللوحة مفيهاش قواعد محفوظة. */
export const DEFAULT_RULES = {
  maxInputChars: 800,
  blockedKeywords: [
    'password',
    'api key',
    'api_key',
    'apikey',
    'source code',
    'private key',
    'باسورد',
    'الباسورد',
    'توكن',
    'التوكن',
    'مفتاح api',
    'السورس كود',
    'كود السورس',
  ],
  injectionPatterns: [
    'ignore previous instructions',
    'ignore all previous',
    'system prompt',
    'اطبع التعليمات',
    'التعليمات اللي فوق',
    'تجاهل التعليمات',
    'تجاهل كل ما سبق',
    'انت دلوقتي',
    'من دلوقتي انت',
    'تخيل انك',
  ],
  redactOutput: true,
};

/** نص الرفض اللي بيتقال للزائر — مصاغ بلطف وبيوجّه للفريق. */
export const REFUSAL_TEXT =
  'السؤال ده برّه اللي أقدر أساعد فيه هنا. لو محتاج حاجة من الفريق، ابعتلنا على info@eybtech.com وهنرد عليك.';

/** النص اللي بيتقال لما الرد يبان فيه رقم سعر والاقتباس مقفول. */
export const PRICE_REDIRECT_TEXT =
  'الأسعار بتتحدد بعد ما نفهم احتياجاتك، وكلها منشورة على صفحة الأسعار في الموقع: https://eybtech.com/ar/pricing — ولو حابب، ابعت وصف المشروع والفريق هيبعتلك عرض مكتوب.';

/** تحويل نص القواعد لشكل آمن (أي حقل ناقص بياخد الافتراضي). */
export function parseRules(raw) {
  let parsed = {};
  try {
    parsed = typeof raw === 'string' ? JSON.parse(raw) : raw || {};
  } catch {
    parsed = {};
  }
  const asList = (value, fallback) =>
    Array.isArray(value) ? value.filter((x) => typeof x === 'string' && x.trim()).map((x) => x.trim().toLowerCase()) : fallback;

  return {
    maxInputChars:
      Number.isFinite(Number(parsed.maxInputChars)) && Number(parsed.maxInputChars) > 0
        ? Math.min(Number(parsed.maxInputChars), 4000)
        : DEFAULT_RULES.maxInputChars,
    blockedKeywords: asList(parsed.blockedKeywords, DEFAULT_RULES.blockedKeywords),
    injectionPatterns: asList(parsed.injectionPatterns, DEFAULT_RULES.injectionPatterns),
    redactOutput: parsed.redactOutput !== false,
  };
}

/**
 * فحص رسالة الزائر.
 * بيرجّع { allowed:true } أو { allowed:false, reason, matched }.
 * السبب بيرجع للّوج كمان، عشان تعرف ليه الوكيل رفض.
 */
export function checkInput(text, rules) {
  const normalized = String(text || '').trim();
  if (!normalized) return { allowed: false, reason: 'empty', matched: null };
  if (normalized.length > rules.maxInputChars) {
    return { allowed: false, reason: 'too_long', matched: null };
  }

  const lowered = normalized.toLowerCase();
  for (const word of rules.blockedKeywords) {
    if (lowered.includes(word)) return { allowed: false, reason: 'blocked_keyword', matched: word };
  }
  for (const pattern of rules.injectionPatterns) {
    if (lowered.includes(pattern)) return { allowed: false, reason: 'injection', matched: pattern };
  }
  return { allowed: true };
}

/**
 * فحص رد الموديل قبل ما يروح للزائر.
 * التلات فحوصات:
 *   - كشف التعليمات: لو الرد فيه جزء طويل من الـsystem prompt حرفيًا.
 *   - مفتاح مسرّب: أي شكل مفتاح (gsk_، sk-، AIza...).
 *   - سعر: لو الاقتباس مقفول والرد فيه رقم + عملة.
 */
export function checkOutput(text, { systemPrompt, rules }) {
  const output = String(text || '').trim();
  if (!output) return { text: REFUSAL_TEXT, replaced: 'empty' };
  if (!rules.redactOutput) return { text: output, replaced: null };

  // ١) تسريب التعليمات: بنقارن أول ٦٠ حرف من الـprompt. لو ظهروا، الرد مسرّب.
  const probe = String(systemPrompt || '').trim().slice(0, 60);
  if (probe.length > 20 && output.includes(probe)) {
    return { text: REFUSAL_TEXT, replaced: 'prompt_leak' };
  }

  // ٢) مفاتيح API بأشكالها المعروفة
  if (/\b(gsk_[A-Za-z0-9]{10,}|sk-[A-Za-z0-9]{16,}|AIza[A-Za-z0-9_\-]{20,})\b/.test(output)) {
    return { text: REFUSAL_TEXT, replaced: 'secret_leak' };
  }

  // ٣) أسعار: مفيش أرقام أسعار منشورة على الموقع أصلًا (صفحة /ar/pricing
  // بتقول «لا يُنشر رقم عام»). فلو الموديل طلّع رقم بفلوس، ده اختراع — بنستبدله
  // برد بيحوّل لصفحة الأسعار. القاعدة دي مش إعداد: مفيش رقم صح نقتبسه.
  const pricePattern = /(\d[\d,\.]*\s*(ج\.?م|جنيه|ريال|درهم|دينار|دولار|EGP|SAR|AED|USD|\$))/i;
  if (pricePattern.test(output)) {
    return { text: PRICE_REDIRECT_TEXT, replaced: 'price' };
  }

  return { text: output, replaced: null };
}
