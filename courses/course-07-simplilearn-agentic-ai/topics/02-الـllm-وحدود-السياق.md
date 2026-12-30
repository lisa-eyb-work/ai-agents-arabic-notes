<div dir="rtl" align="right">

# ٠٢ — الـLLM: توقّع الكلمة، التوكنز، ونافذة السياق

**التوقيت:** ٠٢:٠٠ – ٠٢:٤٠ · **الوحدات:** ٢

---

## الفكرة في سطر

الموديل مش «بيفهم» ثم بيرد؛ هو **بيتوقّع الكلمة اللي بعدها** — وكل حاجة تانية (ذاكرة، هلوسة، حدود) بتتفرّع من الحقيقة دي.

---

## اللي اتقال بالتفصيل

**التوليد كلمة بكلمة:** طلب «اكتب قصة» → الرد «once» → الطلب + «once» → «upon» → «a» → «time»… لحد ما القصة تخلص. ده مش تشبيه، ده اللي بيحصل فعليًا.

**دورة التدريب (pretraining):**
1. تحميل دفعة من تسلسلات التوكنز.
2. **Forward pass** → توقعات.
3. حساب **الخسارة (loss)**: قد إيه التوقعات غلط.
4. **Backpropagation** → حساب التدرجات.
5. **Optimizer** بيعدّل الأوزان.
6. تكرار n مرة.

**التوكنز:** أصغر وحدة في الموديل. مش حرف ولا كلمة بالضرورة — ممكن تكون جزء كلمة. فيه أداة اسمها **tokenizer**، والمتوسط في الإنجليزي **~١.٥ توكن للكلمة**، فـ١٠٠٠ كلمة ≈ ١٥٠٠ توكن.

**نافذة السياق (context window):** هي «الذاكرة العاملة» للموديل. لو المحادثة طولت أكتر منها، **الرسايل القديمة بتخرج من النافذة** والموديل مبيبقاش شايفها. وقتها بيحاول يكمّل من غيرها → **هلوسة**: تخمين مبني على تعليم معقول مش على معلومة.

**Self-attention:** الميكانيزم اللي بيحدد كل توكن بيرتبط بأنهي توكنز تانية، وده اللي بيخلي الموديل يفهم «هو» بيرجع على مين.

---

## مثال من الفيديو

مثال «عاصمة فرنسا»: الموديل شاف السؤال، ربط «فرنسا» بجغرافيا، ورجّع «باريس» — لأن ده النص الأكثر احتمالًا بعد السؤال ده في بياناته. **مفيش قاعدة مكتوبة جواه**، فيه احتمالات.

---

## اللي أنا شايفه (رأيي)

- فهم «توقّع الكلمة» هو أرخص تفسير لكل عيوب الـLLMs: الهلوسة، الحاجة لتأكيد الحقائق، وضعف الحساب.
- حد «١.٥ توكن/كلمة» مفيد جدًا في حساب التكلفة قبل ما تبني أي حاجة.
- اللي بيقول «الموديل نسي» في محادثة طويلة: الحقيقة إن الرسالة خرجت من النافذة — والحل تلخيص أو ذاكرة خارجية، مش إعادة صياغة السؤال.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Simplilearn في كورس ٧ — https://youtu.be/CW01eBY9rGk*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [من AI للـGenerative AI](../../course-06-ai-engineering-full-course/topics/01-من-ai-لل-generative-ai.md) (كورس ٦)
- **بعده — الموضوع ده بيفتح:** [الأتمتة وAI automation وagents](../../course-03-mayank-agentic-ai-2027/topics/02-الأتمتة-وAI-automation-وagents.md) (كورس ٣) · [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [الأساسيات: مكونات الوكيل](../../course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) (كورس ١٠) · [الكوكب ٢: التصنيف (تحليل المشاعر، هندسة البرومبت، NLI، BERT، pipeline)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 2:55:53 – 3:32:48) · [التحكم في التصرف بالـinstructions](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) (كورس ٢) · [هندسة الـPrompt: خمس تقنيات](../../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [هندسة البرومبت وهندسة السياق](03-هندسة-البرومبت-والسياق.md) (كورس ٧) · [الذكاء التوليدي وهندسة البرومبت (موسّعة)](21-الذكاء-التوليدي-وهندسة-البرومبت.md) (كورس ٧) · [LangChain: القوالب والسلاسل والذاكرة](04-langchain-والسلاسل.md) (كورس ٧) · [سلاسل RAG وRouter وSQL](../../course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) (كورس ٦) · [الذاكرة في LangChain](../../course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) (كورس ٦) · [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [يعني إيه AI Agent؟](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) (كورس ٢) · [٧ مكونات أساسية لتصميم AI Agent](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) (كورس ٢) · [وكيل مبيعات على n8n من الصفر](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) (كورس ٢) · [تطبيق عملي: تلات طرق](../../course-03-mayank-agentic-ai-2027/topics/03-تطبيق-عملي-تلات-طرق.md) (كورس ٣) · [مقدمة الكورس وما هو Agentic AI](../../course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) (كورس ٤) · [أدوات الوكلاء: Apify وMath وSQL](../../course-06-ai-engineering-full-course/topics/12-أدوات-الوكلاء-apify-و-math-و-sql.md) (كورس ٦) · [مفاهيم الـagentic AI ووكلاء Bedrock](08-مفاهيم-ال-agentic-ai-و-bedrock.md) (كورس ٧) · [المشروع: وكيل استرجاع فلوس](../../course-08-eval-self-improvement/topics/05-المشروع-وكيل-استرجاع.md) (كورس ٨) · [الإعداد وهيكل المشروع](../../course-08-eval-self-improvement/topics/06-الإعداد-وهيكل-المشروع.md) (كورس ٨) · [الأدوات والوكيل والذاكرة](../../course-08-eval-self-improvement/topics/07-الأدوات-والوكيل-والذاكرة.md) (كورس ٨) · [Sales Copilot بـClaude Code](../../course-10-selling-ai-agents/topics/14-sales-copilot.md) (كورس ١٠) · [إضافة أدوات للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) (كورس ٢) · [أدوات في n8n (أسعار، بيانات، APIs)](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) (كورس ٢) · [خريطة الأدوات وكلود](../../course-03-mayank-agentic-ai-2027/topics/04-خريطة-الأدوات-وكلود.md) (كورس ٣) · [صندوق عدّة كلود](../../course-03-mayank-agentic-ai-2027/topics/07-صندوق-عدة-كلود.md) (كورس ٣) · [الأدوات في LangChain وإيه هو RAG](../../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤) · [العنوان ووكيل البحث والعرض](../../course-09-multi-agent-platform-mern/topics/10-العنوان-ووكيل-البحث-والعرض.md) (كورس ٩) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG وLlamaIndex](06-rag-و-llamaindex.md) (كورس ٧) · [الكوكب ٣: الـEmbeddings والبحث الدلالي](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:32:48 – 3:58:35) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [التضمينات وقواعد المتجهات](05-التضمينات-وقواعد-المتجهات.md) (كورس ٧) · [LangChain وRAG وLlamaIndex (موسّعة)](23-langchain-و-rag-و-llamaindex.md) (كورس ٧)
- **نفس المفاهيم في كورسات تانية:**
  - **التوكنة ونافذة السياق:** [الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 13:35 – 2:55:53) · [جوه الـTransformer: التوكنة والإمبيدنج والـAttention](../../course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) (كورس ٦) · [الـDecoder: التوليد كلمة كلمة](../../course-06-ai-engineering-full-course/topics/03-ال-decoder-والتوليد.md) (كورس ٦) · [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦)
  - **الـLLM كتوقّع للكلمة وحدوده:** [الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 13:35 – 2:55:53) · [الأساسيات: مكونات الوكيل](../../course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) (كورس ١٠)

<!-- link-topics:end -->

</div>
