<div dir="rtl" align="right">

# K28 — create_agent والـharness

**Agent harness** · المجال: LangChain · المرحلة ٧ — حلقة الوكيل والتحكم والأمان

> من إعداد أحمد عبدالله

## التعريف

غلاف بيدير الحلقة: موديل + أدوات + حالة، مع توزيع الرسائل وتنفيذ الأدوات.

## موضعه في المراحل

المفهوم ده في **المرحلة ٧ — حلقة الوكيل والتحكم والأمان** من خطة التعلم، وهدف المرحلة: تشغّل الحلقة، وتحط حدود قبل الفعل، وتخلي الوكيل يفتكر. ومجاله في خريطة المعرفة: **LangChain**.

## متطلبات قبله

[K25 — السلاسل وLCEL](k25-chains-lcel.md) · [K27 — الأدوات (tools)](k27-tools-tool-calling.md)

## بيفتح إيه بعده

[K23 — Agentic RAG](k23-agentic-rag.md) · [K29 — الـMiddleware](k29-middleware.md) · [K30 — الـGuardrails](k30-guardrails.md) · [K31 — Human-in-the-loop](k31-human-in-the-loop.md) · [K32 — الذاكرة في أنظمة الوكلاء](k32-agent-memory-thread-vs-user.md) · [K33 — الـRuntime وهندسة السياق في الوكيل](k33-runtime-context-in-agents.md) · [K34 — الستريمنج ومعالجة الأخطاء](k34-streaming-error-handling.md) · [K35 — ليه graph + state](k35-langgraph-why-graphs.md) · [K56 — المراقبة والتتبع](k56-monitoring-tracing.md)

## النسخة الأكمل

[C04-06 — الوكلاء في LangChain: create_agent](../courses/course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) — Agentic AI الكامل 2027 — Asadullah AI (الموضع 02:39:31). دي أعمق تغطية للمفهوم في الكورسات، ابدأ بيها لو وقتك ضيق.

## كل مواضع ظهوره

| الموضوع | الكورس | الموضع في الفيديو | التغطية |
|---|---|---|---|
| [C01-06 — الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../courses/course-01-neonlearn-ai-engineering/README.md) | AI Engineering كامل — neonlearn | 5:26:02 – 6:18:43 | تغطية إضافية |
| [C02-06 — بناء أول وكيل بـPython وOpenAI](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) | AI Agents من الصفر — سارة غانم | فيديو ٦ | تغطية إضافية |
| [C03-12 — من API call لوكيل](../courses/course-03-mayank-agentic-ai-2027/topics/12-من-api-call-لوكيل.md) | Agentic AI 2027 — Mayank Aggarwal | 06:07:05 + 06:39:07 | تغطية إضافية |
| [C03-15 — Skills وأول وكيل](../courses/course-03-mayank-agentic-ai-2027/topics/15-skills-وأول-وكيل.md) | Agentic AI 2027 — Mayank Aggarwal | 09:10:06 | تغطية إضافية |
| [C04-06 — الوكلاء في LangChain: create_agent](../courses/course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) | Agentic AI الكامل 2027 — Asadullah AI | 02:39:31 | **النسخة الأكمل** |

## الفرق بين التغطيات

موضوع واحد بس (كورس ٤-٠٦): الـharness، create_agent في سطور، شكل الحالة، ونقطة التوزيع.

## تمرين / سؤال تحقق

ابنِ أصغر مثال شغال بيستخدم «create_agent والـharness» لوحده، وبعدين اكسره قصدًا (مدخل ناقص أو نوع غلط) وشوف رسالة الخطأ: هل فهمت منها المشكلة فين؟ ده مقياس فهمك الحقيقي ليه.

---

[رجوع لفهرس المفاهيم](README.md) · الصفحة دي مولّدة من `knowledge-map/map.json` بالسكريبت `concepts/build_pages.py` — أي تصحيح يتعمل في البيانات هناك أو في المحتوى التحريري جوه السكريبت، وبعدين تتولد من جديد.

</div>
