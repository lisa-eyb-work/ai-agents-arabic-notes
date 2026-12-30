<div dir="rtl" align="right">

# K62 — n8n وZapier والربط بين الأدوات

**No-code automation** · المجال: هندسة ومنتج · المرحلة ١١ — من السكربت للمنتج

> من إعداد أحمد عبدالله

## التعريف

ربط نموذج أو فورم أو أداة بغير كود: trigger → خطوات → فعل في نظام تاني.

## موضعه في المراحل

المفهوم ده في **المرحلة ١١ — من السكربت للمنتج** من خطة التعلم، وهدف المرحلة: تحوّل الوكيل لخدمة منشورة بواجهة ومصادقة وأتمتة. ومجاله في خريطة المعرفة: **هندسة ومنتج**.

## متطلبات قبله

[K43 — تشريح الوكيل](k43-agent-anatomy.md)

## بيفتح إيه بعده

مش بيفتح مفاهيم تانية مباشرة في الخريطة — قيمته في نفسه وفي الشغل اللي هتبنيه عليه.

## النسخة الأكمل

[C07-12 — مشاريع: RAG وn8n/Zapier وFastAPI](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) — Simplilearn — ٢١س٥١د + ٤٢س٤٢د (الموضع 18:20 – 21:00). دي أعمق تغطية للمفهوم في الكورسات، ابدأ بيها لو وقتك ضيق.

## كل مواضع ظهوره

| الموضوع | الكورس | الموضع في الفيديو | التغطية |
|---|---|---|---|
| [C02-11 — وكيل مبيعات على n8n من الصفر](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) | AI Agents من الصفر — سارة غانم | فيديو ١١ | تغطية إضافية |
| [C02-12 — التحكم في التصرف بالـinstructions](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) | AI Agents من الصفر — سارة غانم | فيديو ١٢ | تغطية إضافية |
| [C02-13 — إضافة قاعدة معرفة للوكيل](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) | AI Agents من الصفر — سارة غانم | فيديو ١٣ | تغطية إضافية |
| [C02-14 — أدوات في n8n (أسعار، بيانات، APIs)](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) | AI Agents من الصفر — سارة غانم | فيديو ١٤ | تغطية إضافية |
| [C02-16 — Guardrails في n8n](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) | AI Agents من الصفر — سارة غانم | فيديو ١٦ | تغطية إضافية |
| [C03-05 — أساسيات n8n](../courses/course-03-mayank-agentic-ai-2027/topics/05-أساسيات-n8n.md) | Agentic AI 2027 — Mayank Aggarwal | 01:21:38 | تغطية إضافية |
| [C03-06 — الـtriggers وأول workflow حقيقي](../courses/course-03-mayank-agentic-ai-2027/topics/06-الـtriggers-وأول-workflow-حقيقي.md) | Agentic AI 2027 — Mayank Aggarwal | 02:03:36 + 02:21:32 | تغطية إضافية |
| [C03-11 — curl وPostman ومشروع الأخبار](../courses/course-03-mayank-agentic-ai-2027/topics/11-curl-وpostman-ومشروع-الأخبار.md) | Agentic AI 2027 — Mayank Aggarwal | 05:07:10 + 05:18:05 | تغطية إضافية |
| [C07-12 — مشاريع: RAG وn8n/Zapier وFastAPI](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | 18:20 – 21:00 | **النسخة الأكمل** |
| [C10-06 — البناء التقني الكامل](../courses/course-10-selling-ai-agents/topics/06-البناء-التقني-الكامل.md) | بيع وبناء وكلاء الـAI — ٣ قنوات | 3:58 (فيديو ١) | تغطية إضافية |
| [C10-12 — Speed-to-Lead](../courses/course-10-selling-ai-agents/topics/12-speed-to-lead.md) | بيع وبناء وكلاء الـAI — ٣ قنوات | 1:33 (فيديو ٢) | تغطية إضافية |
| [C10-13 — مساعد تنفيذي على Telegram](../courses/course-10-selling-ai-agents/topics/13-مساعد-تنفيذي-على-telegram.md) | بيع وبناء وكلاء الـAI — ٣ قنوات | 2:04 (فيديو ٢) | تغطية إضافية |
| [C10-14 — Sales Copilot بـClaude Code](../courses/course-10-selling-ai-agents/topics/14-sales-copilot.md) | بيع وبناء وكلاء الـAI — ٣ قنوات | 2:49 (فيديو ٢) | تغطية إضافية |

## الفرق بين التغطيات

كورس ٧-١٢ (أتمتة بلا كود)، كورس ١٠-١٢ (Typeform→n8n→Retell)، كورس ١٠-١٣ (Telegram + n8n)، وكورس ١٠-٠٦ (11Labs + Make + GoHighLevel).

## تمرين / سؤال تحقق

ارسم رحلة طلب واحد من أول ما المستخدم يضغط لحد ما النتيجة ترجع، وعلّم على مكان «n8n وZapier والربط بين الأدوات» فيها: إيه اللي بيحصل لو الجزء ده وقع؟ وإزاي هتعرف إنه وقع؟

---

[رجوع لفهرس المفاهيم](README.md) · الصفحة دي مولّدة من `knowledge-map/map.json` بالسكريبت `concepts/build_pages.py` — أي تصحيح يتعمل في البيانات هناك أو في المحتوى التحريري جوه السكريبت، وبعدين تتولد من جديد.

</div>
