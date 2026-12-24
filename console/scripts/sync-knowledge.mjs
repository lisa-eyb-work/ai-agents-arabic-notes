/**
 * بيسحب معرفة الموقع ويكتبها ملفات Markdown في knowledge/.
 *
 * الفرق بينه وبين زرار «حدّث المعرفة» في اللوحة:
 *   - الزرار بيحفظ النسخة الحيّة في D1 (الوكيل بيستخدمها فورًا).
 *   - السكربت ده بيكتب ملفات في الريبو، عشان تراجعها وتعمل commit.
 * دوال Pages مش بتقدر تكتب في الريبو وقت التشغيل، عشان كده الاتنين موجودين.
 *
 * الاستخدام:  npm run sync:knowledge
 *
 * المصدر: https://eybtech.com/llms.txt وبعدها كل صفحة بـ?format=txt.
 * قراءة بس — مفيش أي كتابة على الموقع.
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const outDir = join(root, 'knowledge');

// نفس القايمة اللي في functions/lib/site-sync.js — لو غيّرت هناك، غيّر هنا
const PATHS = [
  ['01-about', '/ar/about', 'مين EYB Tech'],
  ['02-services', '/ar/services', 'الخدمات'],
  ['03-how-we-work', '/ar/how-we-work', 'طريقة الشغل'],
  ['04-pricing', '/ar/pricing', 'الأسعار والعروض'],
  ['05-contact', '/ar/contact', 'التواصل'],
  ['06-faq', '/ar/faq', 'أسئلة شائعة'],
  ['07-projects', '/ar/projects', 'المشاريع'],
  ['08-case-studies', '/ar/case-studies', 'دراسات الحالة'],
];

const TRANSLATION_KEY = /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+:?\s*$/;

function clean(raw) {
  return raw
    .split('\n')
    .filter((line) => !TRANSLATION_KEY.test(line.trim()))
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

mkdirSync(outDir, { recursive: true });
const stamp = new Date().toISOString().slice(0, 10);

for (const [slug, path, title] of PATHS) {
  const url = `https://eybtech.com${path}`;
  const response = await fetch(`${url}?format=txt`, { headers: { accept: 'text/plain' } });
  if (!response.ok) {
    console.error(`${slug}: فشل (${response.status}) — الملف القديم زي ما هو`);
    continue;
  }
  const body = clean(await response.text());
  const file = `---\ntitle: ${title}\nsource: ${url}\nupdated: ${stamp}\n---\n\n> **مسحوب من الموقع — يحتاج مراجعة أحمد.** المصدر: ${url}?format=txt بتاريخ ${stamp}.\n\n${body}\n`;
  writeFileSync(join(outDir, `${slug}.md`), file, 'utf8');
  console.log(`${slug}: ${body.length} حرف`);
}

console.log('\nخلاص. راجع الملفات وبعدين: npm run build');
