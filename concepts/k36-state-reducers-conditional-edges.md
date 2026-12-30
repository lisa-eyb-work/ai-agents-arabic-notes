<div dir="rtl" align="right">

# K36 — الحالة والـreducers والتوجيه الشرطي

**State, reducers, conditional edges** · المجال: LangGraph · المرحلة ٨ — LangGraph: التحكم الكامل

> من إعداد أحمد عبدالله

## التعريف

state بيمشي بين الـnodes، والـreducer بيحدد الدمج، والـconditional edge بيوجّه حسب القيمة.

## موضعه في المراحل

المفهوم ده في **المرحلة ٨ — LangGraph: التحكم الكامل** من خطة التعلم، وهدف المرحلة: تبني تدفق بحالة وفروع واستئناف، وتفهم اللي بيحصل جوه الـgraph. ومجاله في خريطة المعرفة: **LangGraph**.

## متطلبات قبله

[K35 — ليه graph + state](k35-langgraph-why-graphs.md)

## بيفتح إيه بعده

[K37 — Tool calling وToolNode](k37-toolnode.md) · [K38 — التنفيذ المتوازي](k38-parallel-execution.md) · [K39 — الـCheckpointing وtime travel](k39-checkpointing-time-travel.md) · [K40 — الـSubgraph](k40-subgraph.md) · [K41 — الـSend API وmap-reduce](k41-send-api-map-reduce.md) · [K42 — LangGraph في خدمة إنتاجية](k42-langgraph-in-a-real-service.md) · [K46 — Supervisor (تعدد وكلاء)](k46-supervisor-multi-agent.md)

## النسخة الأكمل

[C04-15 — أول graph: الحالة والتوجيه الشرطي](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) — Agentic AI الكامل 2027 — Asadullah AI (الموضع 05:25:28 + 05:48:46). دي أعمق تغطية للمفهوم في الكورسات، ابدأ بيها لو وقتك ضيق.

## كل مواضع ظهوره

| الموضوع | الكورس | الموضع في الفيديو | التغطية |
|---|---|---|---|
| [C01-10 — الكوكب ٩: LangGraph (الحالة والتوجيه الشرطي)](../courses/course-01-neonlearn-ai-engineering/README.md) | AI Engineering كامل — neonlearn | 7:35:03 – 8:16:00 | تغطية إضافية |
| [C04-15 — أول graph: الحالة والتوجيه الشرطي](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) | Agentic AI الكامل 2027 — Asadullah AI | 05:25:28 + 05:48:46 | **النسخة الأكمل** |
| [C09-07 — تنفيذ الـGraph والراوتر والموديلات](../courses/course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) | منصة وكلاء MERN — VIRTUAL CODE | 4:14 | تغطية إضافية |

## الفرق بين التغطيات

كورس ٤-١٥ الأوسع (nodes/edges/conditional edges/reducer). كورس ٩-٠٧ بيوري نفس الميكانيكا في كود إنتاجي (addNode + addConditionalEdges + router بيرجّع اسم الوكيل) — أنفع كتطبيق بعد النظرية.

## تمرين / سؤال تحقق

ارسم «الحالة والـreducers والتوجيه الشرطي» على ورقة كعقد وحواف وحالة بتعدي بينهم، وتتبع تنفيذ واحد خطوة خطوة: الحالة شكلها إيه بعد كل عقدة؟ لو معرفتش ترسمها، لسه ما استقرتش.

---

[رجوع لفهرس المفاهيم](README.md) · الصفحة دي مولّدة من `knowledge-map/map.json` بالسكريبت `concepts/build_pages.py` — أي تصحيح يتعمل في البيانات هناك أو في المحتوى التحريري جوه السكريبت، وبعدين تتولد من جديد.

</div>
