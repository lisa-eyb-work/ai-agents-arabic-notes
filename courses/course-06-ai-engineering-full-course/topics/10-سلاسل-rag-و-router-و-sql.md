<div dir="rtl" align="right">

# ١٠ — سلاسل RAG والـ Router والـ SQL

**الفيديو:** Tech With Mala · **التوقيت:** ٧:٣٩ – ٨:٢٤ · **الفصول:** RAG Chain · Router Chain · LLMRouter Chain · SQL Chain

---

## الفكرة في سطر

تلات سلاسل بتوسّع قدرة التطبيق: **RAG chain** بتربط الاسترجاع بالإجابة، **Router chain** بتحوّل السؤال للمسار الصح، و**SQL chain** بتحوّل الكلام لاستعلام قاعدة بيانات.

---

## اللي اتقال بالتفصيل

### ١. RAG Chain (بصيغة LCEL)

```python
rag_chain = (
    {"context": retriever, "question": RunnablePassthrough()}
    | prompt | llm | parser
)
```

- **`retriever`** بيجيب الـ chunks، و**`RunnablePassthrough`** بتمرر السؤال زي ما هو.
- الـ prompt بيبني: «جاوب على السؤال ده باستخدام السياق: {context} — السؤال: {question}».
- **التجربة:** مستند فيه **HP printer وLenovo laptop وA3 printer**، والسؤال عن الـ HP printer → الإجابة جت من **chunk رقم ٣**.
- وسأل سؤال **مش موجود في المستند** → الموديل **ما قدرش** يجاوب (وده السلوك الصح).

### ٢. Router Chain (بمنطق يدوي)

- الفكرة: المستخدم ممكن يسأل **علم / تاريخ / رياضة**، فكل نوع ليه prompt مختلف.
- الخطوات:
  1. تعمل **prompt لكل نوع** + **chain** لكل نوع.
  2. تعمل **router prompt**: «صنّف السؤال، ورد باسم الفئة بس».
  3. تنادي الـ router → ترجع **science / history / math** → تنفّذ الـ chain المناسب.
- **المشكلة:** المنطق هنا **مكتوب بإيدك** (`if category == ...`).

### ٣. LLM Router Chain (توجيه تلقائي)

- بدل الـ if/else، بتستخدم **MultiPromptChain**:

```python
router_chain = MultiPromptChain.from_prompts(llm, prompt_infos, ...)
```

- كل prompt ليه **name** و**description**، والموديل **بيختار** الأنسب.
- **المثال:** prompts لـ **empty** و**expert** و**beginner** في الفيزياء:
  - سؤال بسيط → **beginner**
  - سؤال متقدم (زي «Feynman diagrams») → **expert**
  - سؤال مش مفهوم → **empty**
- **الميزة:** المنطق بقى **عند الموديل**، وإنت بتضيف prompts بس.

### ٤. SQL Chain

- بياخد **سؤال بلغة طبيعية** ويحوّله لـ **استعلام SQL**.
- **التجربة:** قاعدة بيانات **Chinook** (عينات SQL Server) + `SQLDatabase` من `langchain_community`.
- سؤال: **«How many employees are there?»** → الموديل ولّد استعلام SQL.
- **تنبيه:** السلسلة دي **بتولّد** الاستعلام؛ تنفيذه على قاعدة حقيقية مسؤولية إضافية (لازم تتحكم في الصلاحيات).

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| مستند الـ RAG | HP printer، Lenovo laptop، A3 printer |
| chunk المستخدم | الثالث |
| prompts الـ router | science / history / math |
| prompts الـ LLMRouter | empty / expert / beginner (فيزياء) |
| قاعدة الـ SQL | Chinook |

---

## اللي أنا شايفه (رأيي)

- **`RunnablePassthrough`** هي القطعة اللي بتخلي الـ RAG chain يشتغل صح، لأنها بتحفظ السؤال الأصلي جنب السياق.
- **«سؤال مش في المستند → مفيش إجابة»** هو الاختبار اللي لازم تعمله في أي RAG، وإلا هتلاقي هالوسينيشن.
- **LLMRouter** أنضف من if/else، لكنه بيضيف **استدعاء موديل** لكل سؤال → تكلفة وزمن أعلى.
- **SQL chain** قوية بس خطر: لازم **مستخدم قاعدة بيانات بصلاحيات قراءة بس**، وإلا ممكن توليد استعلام يمسح بيانات.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [LangChain وRAG](05-langchain-و-rag.md) (كورس ٦) · [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [هندسة الـPrompt: خمس تقنيات](07-هندسة-ال-prompt.md) (كورس ٦) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [قواعد المتجهات وطرق التقطيع](06-قواعد-المتجهات-والتقطيع.md) (كورس ٦)
- **نفس المفاهيم في كورسات تانية:**
  - **السلاسل وLCEL:** [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤) · [LangChain: القوالب والسلاسل والذاكرة](../../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧)
  - **خط RAG الكامل:** [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · و٢ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **الأدوات (tools):** [الأدوات في LangChain وإيه هو RAG](../../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤) · [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [إضافة أدوات للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) (كورس ٢) · [أدوات في n8n (أسعار، بيانات، APIs)](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) (كورس ٢) · و٤ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)

<!-- link-topics:end -->

</div>
