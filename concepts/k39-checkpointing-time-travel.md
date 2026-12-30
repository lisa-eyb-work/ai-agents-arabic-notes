<div dir="rtl" align="right">

# K39 — الـCheckpointing وtime travel

**Checkpointing & time travel** · المجال: LangGraph · المرحلة ٨ — LangGraph: التحكم الكامل

> من إعداد أحمد عبدالله

## التعريف

حفظ الحالة عند كل خطوة عشان تقدر ترجع، تستأنف، وتفحص تاريخ التنفيذ.

## موضعه في المراحل

المفهوم ده في **المرحلة ٨ — LangGraph: التحكم الكامل** من خطة التعلم، وهدف المرحلة: تبني تدفق بحالة وفروع واستئناف، وتفهم اللي بيحصل جوه الـgraph. ومجاله في خريطة المعرفة: **LangGraph**.

## متطلبات قبله

[K36 — الحالة والـreducers والتوجيه الشرطي](k36-state-reducers-conditional-edges.md) · [K32 — الذاكرة في أنظمة الوكلاء](k32-agent-memory-thread-vs-user.md)

## بيفتح إيه بعده

مش بيفتح مفاهيم تانية مباشرة في الخريطة — قيمته في نفسه وفي الشغل اللي هتبنيه عليه.

## النسخة الأكمل

[C04-18 — الذاكرة في LangGraph: checkpointer وstore](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) — Agentic AI الكامل 2027 — Asadullah AI (الموضع 06:36:58 + 06:55:06). دي أعمق تغطية للمفهوم في الكورسات، ابدأ بيها لو وقتك ضيق.

## كل مواضع ظهوره

| الموضوع | الكورس | الموضع في الفيديو | التغطية |
|---|---|---|---|
| [C01-08 — الكوكب ٧: الذاكرة (checkpointers وPostgresSaver)](../courses/course-01-neonlearn-ai-engineering/README.md) | AI Engineering كامل — neonlearn | 6:55:55 – 7:22:32 | تغطية إضافية |
| [C04-18 — الذاكرة في LangGraph: checkpointer وstore](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) | Agentic AI الكامل 2027 — Asadullah AI | 06:36:58 + 06:55:06 | **النسخة الأكمل** |
| [C04-19 — interrupt وresume](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) | Agentic AI الكامل 2027 — Asadullah AI | 07:21:37 | تغطية إضافية |
| [C04-20 — Time Travel وفحص الحالة](../courses/course-04-asadullah-agentic-ai-12h/topics/20-time-travel-وفحص-الحالة.md) | Agentic AI الكامل 2027 — Asadullah AI | 07:38:04 | تغطية إضافية |

## الفرق بين التغطيات

كورس ٤-١٨ (checkpointer + thread_id)، ٤-٢٠ (get_state / get_state_history / time travel)، و٤-١٩ (interrupt بينهم). كورس ٤-١١ نفس الفكرة بمخزن Postgres.

## تمرين / سؤال تحقق

ارسم «الـCheckpointing وtime travel» على ورقة كعقد وحواف وحالة بتعدي بينهم، وتتبع تنفيذ واحد خطوة خطوة: الحالة شكلها إيه بعد كل عقدة؟ لو معرفتش ترسمها، لسه ما استقرتش.

---

[رجوع لفهرس المفاهيم](README.md) · الصفحة دي مولّدة من `knowledge-map/map.json` بالسكريبت `concepts/build_pages.py` — أي تصحيح يتعمل في البيانات هناك أو في المحتوى التحريري جوه السكريبت، وبعدين تتولد من جديد.

</div>
