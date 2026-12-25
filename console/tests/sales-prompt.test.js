/**
 * اختبارات دليل الأسلوب — الشرط اللي أحمد حدده:
 * «أي سؤال مباشر يتجاوب الأول، وممنوع الرد على سؤال بسؤال».
 *
 * الاختبار ده مش بيقيس الموديل (ده بيحتاج نداء حقيقي)، بيقيس إن القاعدة
 * موجودة في اللي بيتبعت للموديل فعلًا. لو حد شالها من الدليل، التست بيفشل.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STYLE_FILES } from '../functions/lib/knowledge.generated.js';

test('دليل الأسلوب موجود ومتحوّل', () => {
  assert.ok(STYLE_FILES.length > 0, 'مفيش دليل أسلوب في prompt/');
});

test('قاعدة السؤال المباشر موجودة في الدليل', () => {
  const all = STYLE_FILES.map((file) => file.body).join('\n');
  assert.match(all, /أي سؤال مباشر/, 'قاعدة «السؤال المباشر» اتشالت من الدليل');
  assert.match(all, /ممنوع ترد على سؤال بسؤال/, 'منع الرد على سؤال بسؤال اتشال');
});

test('الدليل فيه أمثلة ردود جاهزة على الاعتراضات', () => {
  const all = STYLE_FILES.map((file) => file.body).join('\n');
  for (const objection of ['غالي', 'مش دلوقتي', 'هنفكر', 'عندنا حد تاني']) {
    assert.ok(all.includes(objection), `الاعتراض «${objection}» مش في الدليل`);
  }
});

test('الدليل فيه ممنوعات صريحة (ندرة مفبركة/دليل مخترع)', () => {
  const all = STYLE_FILES.map((file) => file.body).join('\n');
  assert.match(all, /ندرة مفبركة/);
  assert.match(all, /دليل اجتماعي مخترع/);
});

test('الملف المولّد محدّث من knowledge/ وprompt/', () => {
  const generated = readFileSync(new URL('../functions/lib/knowledge.generated.js', import.meta.url), 'utf8');
  assert.match(generated, /STYLE_FILES/);
  assert.match(generated, /KNOWLEDGE_FILES/);
});

/**
 * تسريب العلامة: لو الموديل نسي يقفل [[/LEAD]]، الـJSON الخام ما يوصلش
 * للزائر. حصلت فعلًا على اللايف في اختبار ٢٥ ديسمبر.
 */
test('علامة LEAD مفتوحة من غير قفل ما تظهرش للزائر', async () => {
  const { parseAssistantReply } = await import('../functions/lib/leads.js');
  const out = parseAssistantReply('حاضر، هناخد بياناتك عشان فريقنا يبعتلك عرض. [[LEAD]]{"service":"web","problem":"مخزون"');
  assert.ok(!out.text.includes('[['), out.text);
  assert.ok(out.text.includes('هناخد بياناتك'), out.text);
});
