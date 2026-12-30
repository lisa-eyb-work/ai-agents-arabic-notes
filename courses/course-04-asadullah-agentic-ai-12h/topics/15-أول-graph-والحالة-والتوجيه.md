<div dir="rtl" align="right">

# ١٥ — أول graph: الحالة والـ nodes والـ edges والتوجيه الشرطي

- **الفصل في الفيديو:** Getting Started with LangGraph + MessageState & StateReducer — يبدأ عند **05:25:28** (~٤٥ دقيقة)
- **الفيديو الأصلي:** https://youtu.be/pKgWFAaS28U

## المكوّنات الأساسية (تعريفه لكل واحد)

| المكوّن | معناه |
|---|---|
| **State** | بيانات مشتركة بين كل الـ nodes؛ الـ node بتقرأ منها وترجّع تحديث جزئي |
| **Node** | دالة بايثون عادية: بتاخد الحالة وترجّع تحديث لها |
| **Edge** | الوصلة بين node والتانية |
| **Conditional edge** | وصلة بتختار الـ node الجاي على حسب قيمة في الحالة |
| **START / END** | بداية الـ graph ونهايته |
| **compile** | بيجهّز الـ graph للتنفيذ |
| **invoke** | بيشغّل الـ graph |

## أول مثال: شات بوت

1. **State:** كلاس فيه حقلين — `question` (سؤال المستخدم) و`answer` (رد الموديل).
2. **Node:** دالة `chat_node` بتاخد الحالة، تستخرج السؤال، تنادي `llm.invoke(question)`، وترجّع `{"answer": response.content}`.
3. **البناء:** `StateGraph(ChatState)` → `add_node("chat", chat_node)` → `add_edge(START, "chat")` → `add_edge("chat", END)` → `compile()`.
4. **التشغيل:** `graph.invoke({"question": "What is AI?"})` → بترجع الحالة بعد التحديث، يعني فيها `answer`.

**درس من غلطة وقع فيها:** نسي يمرّر كلاس الحالة لـ `StateGraph` فطلع خطأ إن الـ graph عنده state قديمة؛ بعد ما مرّره (مع type hint اختياري) اشتغل.

**نقطة جوهرية بيقولها:** في LangGraph، **مدخلات المستخدم عبارة عن state** — بتدّي قيم، الـ workflow بيشتغل ويحدّث الحالة، وفي الآخر بتقرأ الحالة.

## تعدد الـ nodes: نظام دعم عملاء بسيط

حالة فيها تلات حقول: `customer_query` (سؤال العميل)، `category` (تصنيف السؤال)، `response` (رد الوكيل النهائي).

الـ nodes:

- **classify_query:** بيصنّف بكلمات مفتاحية (heuristic): لو السؤال فيه «payment» أو «refund» → التصنيف `billing`، غير كده `general`. بيرجّع `{"category": ...}` بس — والباقي بيفضل زي ما هو، لأن LangGraph بيحدّث الحقول اللي رجعت بس.
- **billing_support:** بيرجّع رد للفواتير.
- **general_support:** بيرجّع رد عام.

والربط: `START → classify → billing → END`، ولاحظ إن `general` **كان موجود لكن مش متوصل** — فالـ workflow كان بيبعت أي سؤال للفواتير مهما كان.

## الحل: conditional edge

بدل التسلسل الثابت، بتعمل **دالة توجيه (routing function)** بتقرأ الحالة وترجّع اسم الـ node الجاي:

- لو `category == "billing"` → `"billing"`.
- غير كده → `"general"`.

وبعدها `add_conditional_edges("classify", route_query, {...})`، والـ dict بيوضّح كل قيمة راجعة بتوصل لأنهي node.

النتيجة: الـ graph بقى بيوجّه حسب نوع السؤال، وده اللي بيخلي الـ workflows تشبه الواقع — مش كل الخطوات بتتنفّذ بنفس الترتيب لكل مدخل.

## ملاحظة على الـ reducer

الفصل اسمه `MessageState & StateReducer`، والفكرة الأساسية اللي بيوضّحها: الحالة **مش** بتتبدّل بالكامل مع كل node — الـ node بترجّع **تحديث جزئي**، وLangGraph بيدمجه في الحالة. وفي حالات زي تراكم الرسائل، بيستخدم **reducer** بيحدد إزاي القيمة القديمة تتدمج مع الجديدة (مثلًا `add_messages` اللي بتضيف الرسائل الجديدة لقائمة الرسائل بدل ما تستبدلها).

---

*الشرح من إعداد أحمد عبدالله، من تفريغ آلي للفيديو اتصحح يدويًا. الفيديو وصاحبه: Asadullah AI — https://youtu.be/pKgWFAaS28U*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الوكلاء في LangChain: create_agent](06-الوكلاء-في-langchain.md) (كورس ٤)
- **بعده — الموضوع ده بيفتح:** [interrupt وresume](19-interrupt-و-resume.md) (كورس ٤) · [الكوكب ٧: الذاكرة (checkpointers وPostgresSaver)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:55:55 – 7:22:32) · [الذاكرة في LangGraph: checkpointer وstore](18-الذاكرة-في-langgraph.md) (كورس ٤) · [الستريمنج والـSubgraph](21-الستريمنج-والـsubgraph.md) (كورس ٤) · [خدمة الوكيل ومعمارية LangGraph](../../course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) (كورس ٩) · [Tool Calling وToolNode](16-tool-calling-و-toolnode.md) (كورس ٤) · [التنفيذ المتوازي](17-التنفيذ-المتوازي.md) (كورس ٤) · [الوسائط المتعددة والوكلاء وتعددهم](../../course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) (كورس ٧) · [Time Travel وفحص الحالة](20-time-travel-وفحص-الحالة.md) (كورس ٤) · [Send API والتوجيه الديناميكي](22-send-api-والتوجيه-الديناميكي.md) (كورس ٤) · [الكوكب ١٠: الوكلاء المتعددين والمشرف](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 8:16:00 – النهاية) · [وكلاء متعددين وتواصلهم](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) (كورس ٢) · [أنظمة متعددة الوكلاء](../../course-03-mayank-agentic-ai-2027/topics/16-أنظمة-متعددة-الوكلاء.md) (كورس ٣) · [نظام دعم عملاء متعدد الوكلاء بمشرف](25-نظام-متعدد-الوكلاء-بمشرف.md) (كورس ٤) · [الأطر وMCP والأنظمة متعددة الوكلاء](../../course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) (كورس ٧) · [مساعد تنفيذي على Telegram](../../course-10-selling-ai-agents/topics/13-مساعد-تنفيذي-على-telegram.md) (كورس ١٠) · [نظرة على المشروع: المعمارية والست خدمات](../../course-09-multi-agent-platform-mern/topics/01-نظرة-على-المشروع.md) (كورس ٩)
- **نفس المفاهيم في كورسات تانية:**
  - **ليه graph + state:** [الكوكب ٩: LangGraph (الحالة والتوجيه الشرطي)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 7:35:03 – 8:16:00) · [خدمة الوكيل ومعمارية LangGraph](../../course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) (كورس ٩)
  - **الحالة والـreducers والتوجيه الشرطي:** [الكوكب ٩: LangGraph (الحالة والتوجيه الشرطي)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 7:35:03 – 8:16:00) · [تنفيذ الـGraph والراوتر والموديلات](../../course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) (كورس ٩)

<!-- link-topics:end -->

</div>
