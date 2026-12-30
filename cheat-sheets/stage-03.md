<div dir="rtl" align="right" style="background:#ffffff;color:#111111">

# مرحلة ٣ — LangChain: أدوات البناء الأساسية

*من إعداد أحمد عبدالله*

**الهدف:** توصّل الخطوات وتدير القوالب والذاكرة.

## أهم المفاهيم

| المفهوم | يعني إيه |
|---|---|
| [K24 — LangChain: إيه وليه](../knowledge-map/concepts.md#k24--langchain-إيه-وليه) | طبقة توحّد التعامل مع الموديلات والأدوات والذاكرة، فتغيّر الموديل من غير ما تعيد كتابة التطبيق. |
| [K25 — السلاسل وLCEL](../knowledge-map/concepts.md#k25--السلاسل-وlcel) | توصيل خطوتين أو أكتر بحيث مخرج خطوة يبقى مدخل اللي بعدها، بـ| في LCEL. |
| [K26 — ذاكرة LangChain](../knowledge-map/concepts.md#k26--ذاكرة-langchain) | تلات استراتيجيات للتذكر: احفظ كل حاجة، احفظ آخر K، أو احفظ ملخص — وكل واحدة ليها عيب. |
| [K70 — APIs وأكواد الحالة والتكلفة](../knowledge-map/concepts.md#k70--apis-وأكواد-الحالة-والتكلفة) | الطلب والرد بين الأنظمة: مفتاح، endpoint، كود حالة، وتكلفة كل نداء. |

## قواعد عملية

- LangChain طبقة توحيد: بدّل الموديل أو الأداة من غير ما تعيد كتابة التطبيق.
- السلسلة (LCEL) للتدفق الخطي: مخرج خطوة مدخل اللي بعدها.
- استراتيجية الذاكرة قرار: كل حاجة (buffer)، آخر K (window)، أو ملخص (summary) — وكل واحدة ليها عيب.
- كل نداء API ليه كود حالة وتكلفة؛ سجّلهم من أول يوم.

## أخطاء شائعة

- حشر فروع ودورات معقدة جوه سلسلة خطية بدل الانتقال لـgraph.
- ذاكرة buffer بتكبر لحد ما تزحم نافذة السياق وتغلّي كل نداء.
- تجاهل أكواد الحالة والتكلفة لحد ما الفاتورة أو الأعطال تفاجئك.

## القراءة الأكمل

- [LangChain وRAG](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md)
- [السلاسل (Chains)](../courses/course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md)
- [الذاكرة في LangChain](../courses/course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md)
- [APIs: تشبيه المطعم](../courses/course-03-mayank-agentic-ai-2027/topics/09-apis-تشبيه-المطعم.md)
- [كتالوج المفاهيم](../knowledge-map/concepts.md) · [مسار التعلم](../knowledge-map/learning-path.md) · [كل المراحل](README.md)

---

*من إعداد أحمد عبدالله*

</div>
