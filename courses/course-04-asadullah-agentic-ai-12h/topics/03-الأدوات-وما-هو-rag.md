<div dir="rtl" align="right">

# ٠٣ — الأدوات في LangChain، وإيه هو RAG

- **الفصل في الفيديو:** Tools in LangChain + What is RAG — يبدأ عند **01:15:57**
- **الفيديو الأصلي:** https://youtu.be/pKgWFAaS28U

## ليه محتاجين أدوات أصلًا

الموديل اتدرب على بيانات لحد تاريخ معين (ضرب مثل: بيانات لحد ٢٠ نوفمبر). أي حاجة بعد التاريخ ده أو أي بيانات خاصة بشركتك أو قواعد بياناتك، الموديل **مش عارفها**. فلما تحتاج تجيب معلومة حديثة أو معلومة من عندك، لازم تعرّف للموديل **أدوات** يستخدمها.

الفرق في التدفق: من غير أدوات، إنت بتبعت input والموديل بيرجّع output. مع الأدوات، إنت بتدّي الموديل قائمة أدوات، وهو بيقرر يستخدم إيه عشان يبني الرد.

## تعريف الأداة في LangChain

الأداة ببساطة **دالة بايثون** عليها decorator اسمه `@tool`:

- اسم الدالة = **اسم الأداة** اللي الموديل هيشوفه.
- الـ parameters = **input schema** بتاع الأداة.
- الـ **docstring** = وصف الأداة، والموديل بيقراه عشان يفهم الأداة بتعمل إيه.

المثال اللي بناه: دالة `get_weather(location)` بترجّع نص ثابت (مش API حقيقي، للتبسيط).

## ربط الأداة بالموديل وتنفيذها

1. `bind_tools([get_weather])` — بيربط قائمة الأدوات بالموديل (قائمة عشان ممكن يكون عندك أدوات كتير: قاعدة بيانات، بحث ويب…).
2. لما تسأله «الجو عامل إيه في بوستون؟»، بيرجّع **content فاضي** و`tool_calls` فيها اسم الأداة والـ arguments، و`reasoning_content` بيقول إنه قرر ينادي أداة الطقس.
3. **الموديل مش بينفّذ الأداة**، هو بس بيقرر إنها تتنده. التنفيذ بيتم بكودك: `get_weather.invoke(tool_call)`.
4. النتيجة بتتضاف للـ messages، وبتبعت المحادثة كاملة للموديل تاني عشان يجاوب بالكلام.

ونقطة مهمة بيقولها: الأدوات **مش بتحتفظ بحالة** — مفيش conversation history جوه الأداة، عشان كده إنت اللي بتبني قائمة الرسائل وتبعت التاريخ كامل كل مرة. ولما نوصل للوكلاء (agents)، الوكيل هو اللي هينفّذ الأداة أوتوماتيك بدل ما تنفّذها بإيدك.

## مشكلة الـ LLM اللي بتودّينا لـ RAG

الموديل قوي بس عنده حدود: مش بيوصل لبياناتك الخاصة أوتوماتيك، ومعرفته بتقدم، ولما معلومة مش موجودة عنده بيخترع رد — وده اسمه **hallucination**.

## RAG إيه هو

**Retrieval Augmented Generation**: بتدّي الموديل القدرة يجيب المعلومة من مصدر خارجي **قبل** ما يجاوب. مكوّنين أساسيين: **retrieval** (تلاقي المعلومة الملائمة) + **generation** (الموديل يكتب الجواب بناءً عليها).

المثال اللي بيستخدمه: «إيه سياسة الإجازات في شركتي؟» — من غير RAG الموديل مش عارف؛ وبعد ما ترفع مستند السياسة، بيستخدم القسم الخاص بيها ويجاوب على أساسه.

## خطوتين (two pipelines)

**١. Indexing pipeline** (تجهيز المستندات وتخزينها):

1. تحميل المستندات (PDF، صفحات ويب، ملفات نص، مصادر تانية).
2. تقسيمها لـ **chunks** (مثاله: PDF ٣ صفحات × ٣ فقرات = ٩ chunks).
3. تحويل كل chunk لـ **vector** بموديل embeddings (الموديل بيفهم أرقام مش نص).
4. تخزين الـ vectors + النص + الـ metadata في **vector database**.

**٢. Retrieval & generation pipeline** (وقت السؤال):

1. استقبال سؤال المستخدم.
2. تحويله لـ embedding.
3. بحث في الـ vector database عن أقرب chunks (مثاله: أعلى ٣ أو ٤ نتائج بالـ similarity score).
4. بناء prompt فيه السؤال + الـ context المسترجع.
5. إرساله للموديل، ويرجّع **إجابة grounded** (مبنية على مستنداتك).

ونقطة بيكررها: **RAG مش بيعيد تدريب الموديل ولا بيعمل fine-tuning** — هو بس بيوفّر معلومة ملائمة وقت الاستدلال (inference time).

## مكونات بناء RAG

| المكوّن | وظيفته |
|---|---|
| Document loader | تحميل المستندات الخارجية |
| Text splitter | تقسيمها لـ chunks مع **metadata** (رقم الصفحة، رقم الفقرة) |
| Embedding model | تحويل النص لفيكتور |
| Vector store | قاعدة فيكتور زي **ChromaDB** أو **Pinecone**، بتخزن وتبحث |
| Retriever | زي أداة بترجّع المستندات الملائمة من المخزن |
| Prompt template | قالب بيركّب السؤال + الـ context في prompt واحد |
| LLM | يولّد الجواب النهائي |

النتيجة في نظره: نظام **أكتر موثوقية وأمانًا** وبيقلل الهلوسة.

---

*الشرح من إعداد أحمد عبدالله، من تفريغ آلي للفيديو اتصحح يدويًا. الفيديو وصاحبه: Asadullah AI — https://youtu.be/pKgWFAaS28U*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧)
- **بعده — الموضوع ده بيفتح:** [GenAI وAgentic وRAG: المصطلحات والفرق](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) (كورس ٢) · [بناء أول وكيل بـPython وOpenAI](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) (كورس ٢) · [مفاهيم الـagentic AI ووكلاء Bedrock](../../course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) (كورس ٧) · [RAG وLlamaIndex](../../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧) · [من API call لوكيل](../../course-03-mayank-agentic-ai-2027/topics/12-من-api-call-لوكيل.md) (كورس ٣) · [Skills وأول وكيل](../../course-03-mayank-agentic-ai-2027/topics/15-skills-وأول-وكيل.md) (كورس ٣) · [الوكلاء في LangChain: create_agent](06-الوكلاء-في-langchain.md) (كورس ٤) · [Tool Calling وToolNode](16-tool-calling-و-toolnode.md) (كورس ٤) · [الأطر وMCP والأنظمة متعددة الوكلاء](../../course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) (كورس ٧) · [MCP](../../course-03-mayank-agentic-ai-2027/topics/13-mcp.md) (كورس ٣) · [MCP](13-mcp.md) (كورس ٤) · [Agentic RAG](23-agentic-rag.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **الأدوات (tools):** [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [إضافة أدوات للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) (كورس ٢) · [أدوات في n8n (أسعار، بيانات، APIs)](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) (كورس ٢) · [خريطة الأدوات وكلود](../../course-03-mayank-agentic-ai-2027/topics/04-خريطة-الأدوات-وكلود.md) (كورس ٣) · و٥ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **ليه RAG:** [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG وLlamaIndex](../../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧)

<!-- link-topics:end -->

</div>
