/**
 * اختبار عرض الماركداون في الشات.
 * السبب: الردود بتيجي من موديل، فلازم نتأكد إن ** و # و - بتطلع منسّقة،
 * وإن أي HTML خام بيتعرض نص، وإن اللينك المشبوه (javascript:) بيتحوّل نص
 * من غير href — يعني مفيش تنفيذ كود في متصفح الزائر.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseBlocks } from '../src/lib/markdown.js';

test('**نص** بيطلع عريض مش نجوم خام', () => {
  const [block] = parseBlocks('**عريض** عادي');
  assert.equal(block.type, 'p');
  assert.deepEqual(block.inlines[0], { type: 'strong', text: 'عريض' });
  assert.equal(block.inlines[1].text, ' عادي');
});

test('# عنوان بيطلع بلوك عنوان', () => {
  const [block] = parseBlocks('# خدماتنا');
  assert.equal(block.type, 'h');
  assert.equal(block.inlines[0].text, 'خدماتنا');
});

test('قايم نقط ومرقّمة بتطلع قوايم', () => {
  const blocks = parseBlocks('- أولى\n- تانية\n1. واحد\n2. اتنين');
  assert.equal(blocks[0].type, 'ul');
  assert.equal(blocks[0].items.length, 2);
  assert.equal(blocks[1].type, 'ol');
  assert.equal(blocks[1].items.length, 2);
});

test('اللينك بيطلع href آمن', () => {
  const [block] = parseBlocks('[الأسعار](https://eybtech.com/ar/pricing)');
  assert.deepEqual(block.inlines[0], {
    type: 'link',
    text: 'الأسعار',
    href: 'https://eybtech.com/ar/pricing',
  });
});

test('اللينك المكشوف بيتحوّل لينك', () => {
  const [block] = parseBlocks('شوف https://eybtech.com/ar/pricing');
  assert.equal(block.inlines[1].type, 'link');
  assert.equal(block.inlines[1].href, 'https://eybtech.com/ar/pricing');
});

test('<script> بيتعرض نص عادي مش HTML', () => {
  const [block] = parseBlocks('<script>alert(1)</script>');
  assert.equal(block.type, 'p');
  assert.equal(block.inlines[0].text, '<script>alert(1)</script>');
  assert.ok(!JSON.stringify(block).includes('"type":"html"'));
});

test('javascript: مرفوض ومفيش href', () => {
  const [block] = parseBlocks('[اضغط](javascript:alert(1))');
  assert.ok(!block.inlines.some((n) => n.type === 'link' && /javascript/i.test(n.href || '')));
  assert.equal(block.inlines[0].text, 'اضغط');
});
