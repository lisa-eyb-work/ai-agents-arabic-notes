/**
 * بيحوّل ملفات `knowledge/*.md` لملف JavaScript تقدر دوال Pages تستورده.
 *
 * ليه محتاجين الخطوة دي: دوال Pages بتشتغل في Workers، ومفيش فيها `fs`
 * تقرا ملفات من الريبو وقت التشغيل. فبنعمل التحويل وقت البيلد: الملفات
 * بتتقرا هنا (على جهازك أو على Cloudflare وقت البيلد) وبتتحول لـmodule
 * ثابت. النتيجة: مصدر واحد للمعرفة (ملفات Markdown) ونسخة مولّدة بتتحدّث
 * مع كل بيلد.
 *
 * بيتشغّل تلقائيًا قبل `npm run dev` و`npm run build` (سكربت prebuild/predev).
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const knowledgeDir = join(root, 'knowledge');
const outFile = join(root, 'functions', 'lib', 'knowledge.generated.js');

const styleDir = join(root, 'prompt');
const files = readdirSync(knowledgeDir)
  .filter((name) => name.endsWith('.md') && name.toLowerCase() !== 'readme.md')
  .sort();

const entries = files.map((name) => {
  const raw = readFileSync(join(knowledgeDir, name), 'utf8');

  // الميتا في أول الملف:
  //   ---
  //   title: عنوان
  //   source: https://...
  //   ---
  const meta = {};
  const match = raw.match(/^---\n([\s\S]*?)\n---\n/);
  let body = raw;
  if (match) {
    for (const line of match[1].split('\n')) {
      const i = line.indexOf(':');
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    body = raw.slice(match[0].length);
  }

  return {
    slug: name.replace(/\.md$/, ''),
    title: meta.title || name.replace(/\.md$/, ''),
    source: meta.source || '',
    updated: meta.updated || '',
    body: body.trim(),
  };
});

// دليل الأسلوب (prompt/) بيتحوّل كمان، بس في مصفوفة لوحدها — عشان ياخد
// ميزانية سياق مستقلة عن معلومات الشركة، وما يزحمش صفحات الموقع.
const styleFiles = existsSync(styleDir)
  ? readdirSync(styleDir)
      .filter((name) => name.endsWith('.md') && name.toLowerCase() !== 'readme.md')
      .sort()
      .map((name) => {
        const raw = readFileSync(join(styleDir, name), 'utf8');
        const meta = {};
        const match = raw.match(/^---\n([\s\S]*?)\n---\n/);
        let body = raw;
        if (match) {
          for (const line of match[1].split('\n')) {
            const i = line.indexOf(':');
            if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
          }
          body = raw.slice(match[0].length);
        }
        return { slug: name.replace(/\.md$/, ''), title: meta.title || name, body: body.trim() };
      })
  : [];

const header = `/**
 * ملف مولّد — متعدّلش فيه بإيدك.
 * المصدر: knowledge/*.md   |   بيتولّد بالأمر: npm run knowledge
 * عدد الملفات: ${entries.length}
 */

export const KNOWLEDGE_FILES = ${JSON.stringify(entries, null, 2)};

export const STYLE_FILES = ${JSON.stringify(styleFiles, null, 2)};
`;

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, header, 'utf8');
console.log(`knowledge: ${entries.length} ملف + ${styleFiles.length} دليل أسلوب → functions/lib/knowledge.generated.js`);
