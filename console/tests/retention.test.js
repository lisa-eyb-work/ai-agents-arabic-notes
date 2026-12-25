/**
 * اختبار الاحتفاظ بالبيانات (٩٠ يوم).
 * السبب: المحادثات فيها كلام زوار، والاتفاق إنها تتشال بعد ٩٠ يوم.
 * الاختبار بيثبت إن التنظيف مش بيشتغل غير في الطلب اللي بيقع في الاحتمال،
 * وإن فشل التنظيف ما بيكسرش الشات.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { maybePurgeOldData, RETENTION_DAYS } from '../functions/lib/retention.js';

test('المدة ٩٠ يوم', () => {
  assert.equal(RETENTION_DAYS, 90);
});

test('معظم الطلبات ما بتنضّفش', async () => {
  let called = 0;
  const db = { prepare: () => ({ run: async () => { called += 1; return { meta: { changes: 1 } }; } }) };
  const removed = await maybePurgeOldData(db, 0.9);
  assert.equal(removed, 0);
  assert.equal(called, 0);
});

test('الطلب اللي بيقع في الاحتمال بينضّف', async () => {
  let sqlSeen = '';
  const db = {
    prepare: (sql) => {
      sqlSeen = sql;
      return { run: async () => ({ meta: { changes: 3 } }) };
    },
  };
  const removed = await maybePurgeOldData(db, 0.001);
  assert.equal(removed, 3);
  assert.match(sqlSeen, /-90 days/);
});

test('فشل التنظيف ما بيكسرش الشات', async () => {
  const db = { prepare: () => ({ run: async () => { throw new Error('db down'); } }) };
  assert.equal(await maybePurgeOldData(db, 0.0), 0);
});
