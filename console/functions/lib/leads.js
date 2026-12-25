/**
 * الطلبات (leads): قراءة إشارات الموديل، التحقق من البيانات، وبناء الملخص.
 *
 * الفكرة: الموديل بيكمّل الحوار ويقنع، ولما الزائر نفسه يطلب التواصل بيكتب
 * في آخر ردّه علامة مخفية. السيرفر بيشيل العلامة من الرد (الزائر ما يشوفهاش)
 * وبيسجل إن المحادثة وصلت لمرحلة «طلب تواصل».
 *
 * علامتين:
 *   [[CONTACT_REQUEST]]      — الزائر طلب التواصل (إجباري للتحويل)
 *   [[LEAD]]{json}[[/LEAD]]  — اختياري: حقول التأهيل اللي اتجمعت في الحوار
 *
 * ليه JSON اختياري مش إجباري: لو الموديل نسي الشكل، الفورم بتفتح فاضية
 * والزائر يكمّلها — مفيش كسر في التجربة. أي رد مش مفهوم بيتجاهل بهدوء.
 */

/** أسماء الخدمات زي ما بتظهر في المعرفة. */
export const SERVICE_LABELS = {
  web: 'تطبيقات ويب',
  ai: 'ذكاء اصطناعي',
  consulting: 'استشارات تقنية',
  unsure: 'مش متأكد',
};

/** الفئات السعرية — فئة عامة، مش رقم (قرار أحمد ٣-ب). */
export const BUDGET_LABELS = {
  small: 'ميزانية محدودة',
  medium: 'ميزانية متوسطة',
  large: 'ميزانية أكبر',
  unsure: 'لسه مش واضح',
};

export const TIMELINE_LABELS = {
  now: 'عايز يبدأ فورًا',
  quarter: 'خلال التلات شهور الجاية',
  later: 'بعد كده',
  unsure: 'لسه مش محدد',
};

const SERVICE_VALUES = Object.keys(SERVICE_LABELS);
const BUDGET_VALUES = Object.keys(BUDGET_LABELS);
const TIMELINE_VALUES = Object.keys(TIMELINE_LABELS);

/**
 * استخراج العلامات من رد الموديل.
 * بيرجّع الرد النضيف + { contactRequested, draft }
 */
export function parseAssistantReply(raw) {
  let text = String(raw || '');
  const contactRequested = /\[\[\s*CONTACT_REQUEST\s*\]\]/i.test(text);
  text = text.replace(/\[\[\s*CONTACT_REQUEST\s*\]\]/gi, '');

  /**
   * أي أثر علامة لسه في النص ما يوصلش للزائر.
   * الموديل ساعات بينسى يقفل [[/LEAD]] أو بيكتب العلامة غلط، وكانت
   * بتظهر خام في الفقاعة ([[LEAD]]{"service":...}). القاعدة: من أول
   * [[LEAD]] لآخر النص بيتشال، وأي [[...]] سايبة بتتشال كمان.
   */
  text = text.replace(/\[\[\s*LEAD\s*\]\][\s\S]*$/i, '');
  text = text.replace(/\[\[[^\]]{0,40}\]\]/g, '');

  let draft = null;
  const block = text.match(/\[\[\s*LEAD\s*\]\]([\s\S]*?)\[\[\s*\/\s*LEAD\s*\]\]/i);
  if (block) {
    try {
      const parsed = JSON.parse(block[1].trim());
      draft = {
        service: SERVICE_VALUES.includes(parsed.service) ? parsed.service : null,
        problem: typeof parsed.problem === 'string' ? parsed.problem.slice(0, 400) : null,
        timeline: TIMELINE_VALUES.includes(parsed.timeline) ? parsed.timeline : null,
        budgetBand: BUDGET_VALUES.includes(parsed.budget_band) ? parsed.budget_band : null,
        company: typeof parsed.company === 'string' ? parsed.company.slice(0, 120) : null,
      };
    } catch {
      draft = null; // JSON بايظ: بنتجاهله، والفورم هتفتح فاضية
    }
    text = text.replace(block[0], '');
  }

  return { text: text.trim(), contactRequested, draft };
}

/* --------------------------- التحقق من البيانات --------------------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
/** موبايل مصري أو خليجي: أرقام و+ ومسافات وشرطات، من 8 لـ15 رقم. */
const PHONE_RE = /^\+?[\d\s\-()]{8,20}$/;

export function classifyContact(value) {
  const text = String(value || '').trim();
  if (!text) return null;
  if (EMAIL_RE.test(text)) return 'email';
  const digits = text.replace(/\D/g, '');
  if (PHONE_RE.test(text) && digits.length >= 8 && digits.length <= 15) return 'phone';
  return null;
}

/**
 * التحقق من الفورم.
 * بيرجّع { ok:true, value } أو { ok:false, field, error }.
 * الموافقة إجبارية — القرار ٢-أ: إشعار صريح وموافقة قبل التخزين.
 */
export function validateLeadInput(body) {
  const name = String(body?.name || '').trim();
  if (name.length < 2 || name.length > 80) {
    return { ok: false, field: 'name', error: 'اكتب اسمك (حرفين على الأقل).' };
  }

  const contact = String(body?.contact || '').trim();
  const contactKind = classifyContact(contact);
  if (!contactKind) {
    return { ok: false, field: 'contact', error: 'اكتب موبايل أو إيميل صحيح عشان نقدر نوصلك.' };
  }

  if (body?.consent !== true) {
    return { ok: false, field: 'consent', error: 'محتاج موافقتك على تخزين البيانات عشان نكمل.' };
  }

  const service = SERVICE_VALUES.includes(body?.service) ? body.service : 'unsure';
  const timeline = TIMELINE_VALUES.includes(body?.timeline) ? body.timeline : 'unsure';
  const budgetBand = BUDGET_VALUES.includes(body?.budgetBand) ? body.budgetBand : 'unsure';
  const company = String(body?.company || '').trim().slice(0, 120) || null;
  const problem = String(body?.problem || '').trim().slice(0, 400) || null;

  return {
    ok: true,
    value: { name, contact, contactKind, company, service, problem, timeline, budgetBand },
  };
}

/* ------------------------------ الملخص ------------------------------ */

/**
 * ملخص من جملتين لمحادثة واتساب.
 * القاعدة: من البيانات المحفوظة بس — مفيش أرقام سعر، ومفيش أي حاجة مخترعة.
 */
export function buildSummary(lead) {
  const parts = [];

  const who = lead.company ? `${lead.name} من ${lead.company}` : lead.name;
  parts.push(`${who} — طلب تواصل من الموقع.`);

  const interest = [];
  if (lead.service && lead.service !== 'unsure') interest.push(`مهتم بـ${SERVICE_LABELS[lead.service]}`);
  if (lead.timeline && lead.timeline !== 'unsure') interest.push(TIMELINE_LABELS[lead.timeline]);
  if (lead.budget_band && lead.budget_band !== 'unsure') interest.push(BUDGET_LABELS[lead.budget_band]);
  if (interest.length) parts.push(interest.join(' · ') + '.');

  if (lead.problem) parts.push(`المشكلة: ${lead.problem}`);

  return parts.join(' ');
}

/**
 * ترتيب تأهيل الطلب (0-100).
 * ليه: تاب الطلبات بيبقى مفيد لو الأولوية واضحة. الترتيب ده **إرشادي**،
 * ومبني على اللي الزائر قاله بنفسه — مش على تخمين.
 */
export function scoreLead(lead) {
  let score = 0;
  if (lead.contact) score += 20;
  if (lead.name) score += 10;
  if (lead.company) score += 5;
  if (lead.service && lead.service !== 'unsure') score += 15;
  if (lead.problem && lead.problem.length >= 20) score += 20;

  const timelineScore = { now: 20, quarter: 12, later: 5, unsure: 0 };
  score += timelineScore[lead.timeline] ?? 0;

  const bandScore = { large: 15, medium: 12, small: 6, unsure: 0 };
  score += bandScore[lead.budget_band] ?? 0;

  return Math.min(100, score);
}

/**
 * ملخص من كلام الزائر نفسه — لما الموديل ما يوصّلش حقول التأهيل.
 * ليه: لحظة طلب التواصل هي أهم لحظة في الفانل. لو الموديل فشل أو رد بخطأ،
 * لازم يبقى فيه ملخص حقيقي نبعته على واتساب، مش رسالة «حصلت مشكلة».
 * بنستخدم كلام الزائر بالحرف (مقصوص)، ومفيش أي رقم سعر بيدخل فيه.
 */
export function buildConversationSummary(userMessages, draft) {
  const cleaned = (userMessages || [])
    .map((text) => String(text || '').trim())
    .filter(Boolean)
    // بنشيل أي رقم + عملة، عشان الملخص ما يبقاش فيه سعر أبدًا
    .map((text) => text.replace(/\d[\d,\.]*\s*(ج\.?م|جنيه|ريال|درهم|دينار|دولار|EGP|SAR|AED|USD|\$)/gi, '[رقم]'));

  const picked = cleaned.slice(-4).join(' · ').slice(0, 300);

  const parts = ['زائر من الموقع طلب التواصل.'];
  if (draft?.service && draft.service !== 'unsure') parts.push(`الخدمة: ${SERVICE_LABELS[draft.service]}.`);
  if (draft?.timeline && draft.timeline !== 'unsure') parts.push(`التوقيت: ${TIMELINE_LABELS[draft.timeline]}.`);
  if (draft?.budgetBand && draft.budgetBand !== 'unsure') parts.push(`الميزانية: ${BUDGET_LABELS[draft.budgetBand]}.`);
  if (picked) parts.push(`من كلامه: ${picked}`);

  return parts.join(' ');
}

/** لينك واتساب جاهز بالملخص مرمّز. */
export function buildWhatsAppUrl(summary, phone = '201150466277') {
  return `https://wa.me/${phone}?text=${encodeURIComponent(summary)}`;
}
