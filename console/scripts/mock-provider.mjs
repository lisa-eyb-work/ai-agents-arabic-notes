/**
 * مزوّد وهمي للتطوير المحلي — **مش جزء من التطبيق**.
 *
 * ليه موجود: عشان تقدر تجرّب الصفحة والشات واللوحة من غير مفتاح API حقيقي،
 * ومن غير ما تستهلك أي رصيد. بيرد ردود ثابتة على شكل رد OpenAI
 * (choices[0].message.content + usage) عشان الكود الحقيقي يمشي في نفس المسار.
 *
 * الاستخدام:
 *   node scripts/mock-provider.mjs            # بيسمع على http://127.0.0.1:8899/v1
 *   وبعدها من لوحة الأدمن: Base URL = http://127.0.0.1:8899/v1 والموديل أي حاجة
 *
 * ⚠️ أي رد جاي من هنا **مش رد موديل حقيقي**. لو الصفحة بتشتغل بيه، متقولش
 * إن الوكيل «اتأكد» — ده اختبار للكود بس.
 */
import { createServer } from 'node:http';

const PORT = Number(process.env.MOCK_PORT || 8899);

/** رد ثابت بيتغير حسب كلمة في آخر رسالة — عشان التجربة تبان حقيقية. */
function reply(messages) {
  const last = [...messages].reverse().find((m) => m.role === 'user')?.content || '';
  const text = String(last);

  if (/سعر|تكلفة|كام|price|cost/i.test(text)) {
    return 'الأسعار بتتحدد بعد ما نفهم احتياجاتك، وكل التفاصيل منشورة على صفحة الأسعار: https://eybtech.com/ar/pricing — ولو حابب، ابعت وصف المشروع والفريق هيبعتلك عرض مكتوب.';
  }
  if (/خدم|بتعملوا|services/i.test(text)) {
    return 'إحنا بنشتغل في تلات حاجات: تطبيقات ويب وأنظمة داخلية، ذكاء اصطناعي داخل المنتج، واستشارات تقنية. كل خدمة بنطاق مكتوب ومدة معتادة معلنة، والمدة بتتثبت في العرض المكتوب.';
  }
  if (/كود|مستودع|repo|code/i.test(text)) {
    return 'أيوه، الكود بيتسلّم على مستودع خاص بحسابك من أول يوم، ومعاه توثيق التشغيل.';
  }
  if (/وقت|مدة|متى|time|duration/i.test(text)) {
    return 'المدة المعتادة المنشورة: تطبيقات ويب من 6 إلى 12 أسبوع، الذكاء الاصطناعي من 3 إلى 6 أسابيع، والاستشارات من 2 إلى 4 أسابيع. دي مدد معتادة، والملزم هو اللي في العرض المكتوب.';
  }
  return 'أهلاً بيك. EYB Tech شركة تقنية في أسوان بتشتغل مع عملاء في مصر والخليج: تطبيقات ويب، ذكاء اصطناعي، واستشارات تقنية. تحب نبدأ بإيه — خدمة معينة، ولا تحب تحكيلي عن المشروع؟';
}

createServer((req, res) => {
  if (req.method !== 'POST' || !req.url.endsWith('/chat/completions')) {
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: { message: 'not found' } }));
    return;
  }

  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    let payload = {};
    try { payload = JSON.parse(body); } catch { /* body مش JSON — بنرد بالافتراضي */ }

    const messages = Array.isArray(payload.messages) ? payload.messages : [];
    const content = reply(messages);

    // تأخير صغير عشان مؤشر «بيكتب» يبان في السكرين شوت
    setTimeout(() => {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(
        JSON.stringify({
          id: 'chatcmpl-mock',
          object: 'chat.completion',
          model: payload.model || 'mock-model',
          choices: [{ index: 0, message: { role: 'assistant', content }, finish_reason: 'stop' }],
          usage: {
            prompt_tokens: Math.round(body.length / 4),
            completion_tokens: Math.round(content.length / 4),
            total_tokens: Math.round((body.length + content.length) / 4),
          },
        })
      );
    }, 350);
  });
}).listen(PORT, '127.0.0.1', () => {
  console.log(`mock provider on http://127.0.0.1:${PORT}/v1`);
});
