/**
 * سحب المعرفة من موقع الشركة.
 *
 * المصدر الرسمي: `https://eybtech.com/llms.txt` — خريطة الموقع اللي الموقع
 * نفسه بينشرها (بتقول حرفيًا: أي صفحة بترد نص عادي لو ضفت ?format=txt).
 *
 * قواعد ثابتة في التصميم:
 *   ١) قراءة بس. مفيش أي طلب بيتكتب على الموقع، ومفيش توكن، ومفيش راوت جديد.
 *   ٢) بنقرا النسخة العربية (/ar) لأن الوكيل بيرد عربي.
 *   ٣) لو السحب فشل، الوكيل بيكمل بآخر نسخة محفوظة — ومش بيقول للزائر إن
 *      الموقع واقع (ده مش شغل الزائر).
 *   ٤) بنشيل سطور مفاتيح الترجمة اللي بتظهر في النص الخام (زي nav.help)
 *      لأنها مش عناوين ولا محتوى.
 */

const LLMS_URL = 'https://eybtech.com/llms.txt';
const TIMEOUT_MS = 12_000;

/**
 * الصفحات اللي بندخلها في معرفة الوكيل.
 * ليه قايمة صريحة مش كل الموقع: المدونة والخصوصية والشروط مش إجابة على
 * سؤال عميل، وبتزوّد حجم الـprompt من غير فايدة.
 */
export const KNOWLEDGE_PATHS = [
  '/ar',
  '/ar/services',
  '/ar/services/web-applications',
  '/ar/services/ai',
  '/ar/services/consulting',
  '/ar/how-we-work',
  '/ar/pricing',
  '/ar/quote',
  '/ar/faq',
  '/ar/contact',
  '/ar/about',
  '/ar/projects',
  '/ar/case-studies',
  '/ar/work',
];

/** مفتاح ترجمة زي nav.help أو legal.privacy أو courses.index.title. */
const TRANSLATION_KEY = /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+:?\s*$/;

/** تنظيف نص الصفحة: سطور مفاتيح الترجمة والسطور الفاضية الزيادة. */
export function cleanPageText(raw) {
  const lines = String(raw || '').split('\n');
  const kept = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (TRANSLATION_KEY.test(trimmed)) continue;
    kept.push(line.replace(/\s+$/, ''));
  }
  return kept.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

async function get(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      headers: { accept: 'text/plain, text/markdown;q=0.9, */*;q=0.5' },
      signal: controller.signal,
    });
    if (!response.ok) return { ok: false, status: response.status, url };
    return { ok: true, url, text: await response.text() };
  } catch (error) {
    return { ok: false, status: 0, url, error: String(error?.message || error) };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * سحب كل الصفحات.
 * بيرجّع { ok, llmsOk, pages:[{url,title,body,bytes}], failures:[...] }
 */
export async function syncKnowledge() {
  const llms = await get(LLMS_URL);

  // عناوين الصفحات من llms.txt لو متاح، وإلا القايمة الثابتة
  const titles = new Map();
  if (llms.ok) {
    for (const line of llms.text.split('\n')) {
      // الشكل: - Services: [عربي](https://eybtech.com/ar/services) · [English](...)
      const label = line.match(/^-\s*([^:]+):/);
      for (const match of line.matchAll(/\[عربي\]\((https:\/\/eybtech\.com\/[^)]+)\)/g)) {
        if (label) titles.set(match[1].replace(/\/$/, ''), label[1].trim());
      }
    }
  }

  const pages = [];
  const failures = [];

  for (const path of KNOWLEDGE_PATHS) {
    const base = `https://eybtech.com${path}`;
    const result = await get(`${base}?format=txt`);
    if (!result.ok) {
      failures.push({ url: base, status: result.status });
      continue;
    }
    const body = cleanPageText(result.text);
    if (!body) {
      failures.push({ url: base, status: 0, reason: 'empty' });
      continue;
    }
    pages.push({
      url: base,
      title: titles.get(base) || path.replace('/ar', '') || 'الرئيسية',
      body,
      bytes: new TextEncoder().encode(body).length,
    });
  }

  return { ok: pages.length > 0, llmsOk: llms.ok, pages, failures };
}

/**
 * ترتيب الأهمية — مين يدخل الـprompt الأول لو الحجم مش كفّي.
 * ليه: الصفحة الرئيسية كبيرة (١١ كيلو) وفيها كلام تسويقي، أما صفحات الخدمات
 * والأسئلة فهي اللي بترد على أسئلة العملاء فعلًا. لو الترتيب أبجدي، الرئيسية
 * بتاكل الميزانية وتطلع الخدمات بره السياق.
 */
const PRIORITY = [
  '/ar/services',
  '/ar/services/web-applications',
  '/ar/services/ai',
  '/ar/services/consulting',
  '/ar/how-we-work',
  '/ar/pricing',
  '/ar/faq',
  '/ar/contact',
  '/ar/about',
  '/ar/projects',
  '/ar/case-studies',
  '/ar/work',
  '/ar/quote',
  '/ar',
];

/** أقصى طول لصفحة واحدة داخل السياق — الباقي بيتقص (شوف docs/knowledge.md). */
const MAX_CHARS_PER_PAGE = 1400;

/** آخر نسخة محفوظة في القاعدة، مرتبة بالأهمية ومقصوصة. */
export async function loadLivePages(db, maxChars = 16_000) {
  const rows = await db
    .prepare('SELECT url, title, body, bytes, fetched_at FROM knowledge_pages')
    .all();
  const list = rows.results || [];
  if (!list.length) return { pages: [], fetchedAt: null, truncated: false };

  const rank = (url) => {
    const index = PRIORITY.findIndex((path) => url.endsWith(path));
    return index === -1 ? PRIORITY.length : index;
  };
  const ordered = [...list].sort((a, b) => rank(a.url) - rank(b.url));

  let used = 0;
  const pages = [];
  let truncated = false;
  for (const row of ordered) {
    const body = row.body.length > MAX_CHARS_PER_PAGE ? row.body.slice(0, MAX_CHARS_PER_PAGE) : row.body;
    if (used + body.length > maxChars) { truncated = true; continue; }
    pages.push({ ...row, body });
    used += body.length;
  }
  return { pages, fetchedAt: ordered[0].fetched_at, truncated };
}
