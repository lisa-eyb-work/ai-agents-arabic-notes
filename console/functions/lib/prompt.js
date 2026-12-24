/**
 * بناء الرسائل اللي بتتبعت للموديل.
 *
 * القاعدة: الـsystem prompt من اللوحة + المعرفة من `knowledge/` + آخر
 * رسائل المحادثة من القاعدة. المتصفح مش بيبعت تاريخ المحادثة — لو بعت،
 * أي حد يقدر يزوّر سياق ويخلي الوكيل يقول أي حاجة.
 */

import { KNOWLEDGE_FILES, STYLE_FILES } from './knowledge.generated.js';
import { loadLivePages } from './site-sync.js';

/**
 * أقصى حجم للمعرفة يدخل في الـprompt.
 * 4000 حرف (حوالي 1200 توكن) — الرقم ده اتظبط على حد الطبقة المجانية في Groq:
 * أول تجربة كانت المعرفة 16 كيلو، فالطلب الواحد بقى ~5300 توكن، وGroq رد
 * 429 بعد أول رسالة. تقليل السياق بيرفع عدد الرسايل الممكنة في الدقيقة.
 */
const MAX_KNOWLEDGE_CHARS = 2_600;
/** ميزانية دليل الأسلوب لوحده — مش بتاكل من ميزانية معلومات الشركة. */
const MAX_STYLE_CHARS = 1_800;

/**
 * تجميع المعرفة في بلوك واحد.
 *
 * مصدرين، وترتيب الأولوية مقصود:
 *   ١) النسخة الحيّة في D1 (من زرار «حدّث المعرفة») — دي آخر اللي الموقع
 *      بيقوله النهاردة.
 *   ٢) لو مفيش نسخة حيّة: ملفات knowledge/ في الريبو (النسخة المراجَعة).
 * كل بلوك بيذكر مصدره وتاريخه، عشان الموديل ما يدّعيش حداثة مش موجودة.
 */
export async function buildKnowledgeBlock(db) {
  const live = db ? await loadLivePages(db, MAX_KNOWLEDGE_CHARS) : { pages: [], fetchedAt: null };

  if (live.pages.length) {
    const parts = live.pages.map(
      (page) => `## ${page.title}\n(المصدر: ${page.url} — سُحبت ${page.fetched_at} UTC)\n\n${page.body}`
    );
    return parts.join('\n\n---\n\n');
  }

  const parts = [];
  let used = 0;
  for (const file of KNOWLEDGE_FILES) {
    const chunk = `## ${file.title}\n(المصدر: ${file.source})\n\n${file.body}`;
    if (used + chunk.length > MAX_KNOWLEDGE_CHARS) break;
    parts.push(chunk);
    used += chunk.length;
  }
  return parts.join('\n\n---\n\n');
}

/**
 * رسائل الموديل النهائية.
 *   settings   — صف الإعدادات
 *   history    — رسائل سابقة [{role, content}] مرتبة من الأقدم للأحدث
 *   userText   — رسالة الزائر الجديدة
 */
export async function buildMessages({ settings, history, userText, db }) {
  const sections = [String(settings.system_prompt || '').trim()];

  if (settings.knowledge_enabled === 1) {
    const knowledge = await buildKnowledgeBlock(db);
    if (knowledge) {
      sections.push(
        '=== معلومات الشركة (المصدر الوحيد المسموح) ===\n' +
          'كل اللي تحت مأخوذ من موقع الشركة الرسمي. لو السؤال مش متغطي هنا، متخمّنش: قول إنك مش متأكد وحوّل للفريق.\n\n' +
          knowledge
      );
    }
  }

  {
    // دليل الأسلوب: سلوك البيع. بيتحط بعد المعرفة وقبل قاعدة السعر، عشان
    // آخر حاجة يقراها الموديل تكون القواعد الصارمة.
    const style = STYLE_FILES.map((file) => `## ${file.title}\n\n${file.body}`)
      .join('\n\n')
      .slice(0, MAX_STYLE_CHARS);
    if (style) {
      sections.push('=== دليل الأسلوب (إجباري) ===\n' + style);
    }
  }

  {
    sections.push(
      '=== قاعدة السعر ===\n' +
        'ممنوع تذكر أي رقم سعر أو ميزانية. لو اتسألت عن السعر، قول إن الأسعار منشورة على صفحة الأسعار في الموقع وابعت اللينك https://eybtech.com/ar/pricing، واعرض إن الفريق يبعت عرض مكتوب بعد ما يفهم المتطلبات.'
    );
  }

  const messages = [{ role: 'system', content: sections.filter(Boolean).join('\n\n') }];

  const turns = Number(settings.history_turns) || 0;
  if (turns > 0 && Array.isArray(history) && history.length) {
    for (const item of history.slice(-turns * 2)) {
      if (!item?.content) continue;
      messages.push({ role: item.role === 'assistant' ? 'assistant' : 'user', content: String(item.content) });
    }
  }

  messages.push({ role: 'user', content: userText });
  return messages;
}
