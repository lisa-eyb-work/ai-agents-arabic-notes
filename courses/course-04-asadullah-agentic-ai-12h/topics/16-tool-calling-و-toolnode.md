<div dir="rtl" align="right">

# ١٦ — Tool Calling وToolNode في LangGraph

- **الفصل في الفيديو:** Tool Calling & ToolNode — يبدأ عند **06:11:52** (~٢٠ دقيقة)
- **الفيديو الأصلي:** https://youtu.be/pKgWFAaS28U

## المشكلة

عميل بيسأل «فين أوردري؟» برقم أوردر. الموديل **ما يعرفش** حالة الأوردر الحقيقية من معرفته المدرَّبة — فمحتاج **أداة خارجية** تجيب الحالة من قاعدة البيانات.

## الأداة

- دالة عليها `@tool` من `langchain_core.tools`.
- اسمها `check_order_status(order_id)`، والـ docstring بيوصف للموديل إنها «بتتحقق من حالة أوردر العميل».
- جواها **محاكاة** لقاعدة بيانات (dictionary فيه أرقام الأوردرات وحالتها)، وبترجّع «Order not found» لو الرقم مش موجود.

## الربط: `bind_tools`

`llm.bind_tools([check_order_status])` بيخلّي تعريف الأداة متاح للموديل. ونقطة مهمة بيقولها صريح: **مجرد الربط مش تنفيذ** — الموديل بس بيقرر إنه **عايز** ينادي الأداة، وبيرجّع الطلب ده في الرد.

## التنفيذ: `ToolNode`

- `from langgraph.prebuilt import ToolNode`.
- `ToolNode([check_order_status])` — بتدّيه قائمة الأدوات، وهو **بينفّذ** طلبات الأدوات اللي الموديل بيطلبها ويرجّع النتايج كـ messages.
- يقدر يشيل أكتر من أداة في نفس الـ node (مثلًا check_order_status وrefund).

## المسار الكامل

`START → classify → general (مع tools) → ToolNode → general → END`

1. سؤال المستخدم يدخل.
2. الـ node بتاعت الدعم بتنادي **الموديل المربوط بالأدوات** (مش الموديل العادي) — عشان تقدر تطلب tool call.
3. **edge شرطية** بتشوف: الموديل طلب أداة؟ → رايح لـ `ToolNode`. خلص من غير أدوات؟ → الـ workflow ينتهي.
4. `ToolNode` ينفّذ، ويرجّع النتيجة للموديل، والموديل يكتب الرد النهائي للمستخدم.

## الأدوات اللي بتتحكم في المسار

`tools_condition` (من `langgraph.prebuilt`) هي الدالة الجاهزة اللي بتفحص آخر رسالة: لو فيها `tool_calls` بترجّع مسار الأدوات، وإلا بترجّع `END`. وفي المثال استخدمها مع `add_conditional_edges("general", tools_condition, {...})`.

## الخلاصة

الفرق بين LangChain وLangGraph هنا واضح: في LangChain الوكيل بيلف لوحده؛ في LangGraph إنت اللي بتحط الـ node اللي بينفّذ، وإنت اللي بتحدد الشرط اللي بيقرر يكمل ولا يستخدم أداة ولا يقف.

---

*الشرح من إعداد أحمد عبدالله، من تفريغ آلي للفيديو اتصحح يدويًا. الفيديو وصاحبه: Asadullah AI — https://youtu.be/pKgWFAaS28U*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الأدوات في LangChain وإيه هو RAG](03-الأدوات-وما-هو-rag.md) (كورس ٤) · [أول graph: الحالة والتوجيه الشرطي](15-أول-graph-والحالة-والتوجيه.md) (كورس ٤)
- **بعده — الموضوع ده بيفتح:** [المشروع: وكيل استرجاع فلوس](../../course-08-eval-self-improvement/topics/05-المشروع-وكيل-استرجاع.md) (كورس ٨) · [الإعداد وهيكل المشروع](../../course-08-eval-self-improvement/topics/06-الإعداد-وهيكل-المشروع.md) (كورس ٨) · [التقييم والمسؤولية والخصوصية](../../course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) (كورس ٧) · [ReAct وPlanner-Executor](24-react-و-planner-executor.md) (كورس ٤) · [تجميع المقاييس والقرارات](../../course-08-eval-self-improvement/topics/10-تجميع-المقاييس-والقرارات.md) (كورس ٨) · [اختبار الوكيل بسيناريوهات حقيقية](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/15-اختبار-الوكيل.md) (كورس ٢) · [مجموعة الاختبار والسيناريوهات](../../course-08-eval-self-improvement/topics/08-مجموعة-الاختبار-والسيناريوهات.md) (كورس ٨) · [المقاييس السبعة](../../course-08-eval-self-improvement/topics/09-المقاييس-السبعة.md) (كورس ٨)

<!-- link-topics:end -->

</div>
