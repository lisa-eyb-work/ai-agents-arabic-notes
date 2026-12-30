<div dir="rtl" align="right">

# ٠٤ — تنفيذ RAG: التحميل والتقسيم والـ embeddings وقاعدة الفيكتور

- **الفصل في الفيديو:** RAG Implementation — يبدأ عند **01:40:07** (~ساعة)
- **الفيديو الأصلي:** https://youtu.be/pKgWFAaS28U
- **كود الكورس:** https://github.com/AsadullahShehbaz/advance-AI-Engineering-Course

## ١. تحميل المستندات (Document loaders)

LangChain فيه loader لكل نوع مصدر: PDF، CSV، Word، صفحات ويب، ومجلدات كاملة. اللي استخدمه:

- `PyPDFLoader` لملف PDF (محتاج `pip install langchain-community pypdf`).
- `TextLoader` لملف نص (مع `encoding="utf-8"`).
- `WebBaseLoader` لصفحة ويب (بتمرّر اللينك كنص، وبيرجّع محتوى الصفحة كله في نداء واحد).
- `DirectoryLoader` لمجلد فيه كل الـ PDFs (محتاج مكتبة `unstructured`).

كلهم بواجهة واحدة: `.load()`، وبيرجّعوا **list of Document**. وكل Document فيه حاجتين:

| الجزء | إيه فيه |
|---|---|
| `page_content` | نص الصفحة |
| `metadata` | بيانات وصفية: اسم الملف، المنتج اللي أنشأ الـ PDF، المؤلف، التاريخ، رقم الصفحة، وأي تصنيف تضيفه إنت |

وبيّن كمان إنك تقدر تعمل `Document` بإيدك من `langchain_core.documents` وتحدد `page_content` و`metadata` (مثلًا `page: 1`, `category: "AI"`).

## ٢. التقسيم لـ chunks — وليه الـ overlap

المشكلة: PDF ٥٠٠ صفحة لو دخل كله مرة واحدة، التوكنز هتبقى كتير والـ context window مش هتستوعبه، والاسترجاع هيبقى غير دقيق. الحل: تقسيم لـ chunks، وكل مرة نسترجع **أجزاء صغيرة ملائمة** بس.

شرحه للـ **chunk size** و**chunk overlap**: لو قسّمت كل ٢٠٠ صفحة لوحدها، ممكن فكرة مهمة تكون في آخر chunk الأول وبداية الـ chunk اللي بعده، فتنفصل. عشان كده بتخلي في **overlap** (مثاله: ٥٠) بحيث آخر جزء من كل chunk يتكرر في اللي بعده، والسياق يفضل متواصل.

## ٣. الأداة: RecursiveCharacterTextSplitter

من `langchain_text_splitters`. الإعدادات اللي استخدمها:

- `chunk_size` — أقصى عدد **حروف** في الـ chunk.
- `chunk_overlap` — عدد الحروف المتكررة بين chunk واللي بعده.
- `separators` — حدود التقسيم المفضّلة بالترتيب: فقرة، بعدها سطر جديد، بعدها مسافة، وأخيرًا تقسيم بالحرف.

وسبب اسمه **recursive**: بيحاول يحافظ على الفقرات والجمل الأول، ولو لسه الـ chunk أكبر من الحجم المطلوب ينزل لمستوى تقسيم أصغر (سطر، بعدها مسافة، بعدها حرف).

مثال عملي من الفيديو: ٣ مستندات، `chunk_size=300` و`chunk_overlap=100` → طلعوا **٢١ chunk** (٧ chunks لكل صفحة)، ولما عرض chunk ١ و٢ و٣ بان إن آخر سطور في chunk متكررة في اللي بعده — ده الـ overlap شغال.

**أرقام إرشادية بيقولها:** ٤٠٠–٨٠٠ حرف كبداية عامة، ٢٠٠–٤٠٠ لو عايز استرجاع مركّز، و٨٠٠–١٥٠٠ لو محتاج سياق أطول. ونبّه إن دي **نقاط بداية مش قواعد ثابتة**، لازم تجرّب وتقيس على مستنداتك.

## ٤. الـ Embeddings: تحويل النص لأرقام

الكمبيوتر مش بيفهم معنى النص، فبنحوّله لـ **vectors** بموديل embeddings، والفيكتور بيمثل المعنى. مثاله: «How can I learn AI?» و«Best way to start learning AI» كلماتهم مختلفة بس معناهم قريب → الفيكتورين قريبين من بعض في الـ vector space؛ وسؤال زي «What's the weather today?» بعيد عنهم.

**فرق مهم بيوضّحه:** الـ vector هو قائمة أرقام، والـ embedding نوع خاص من الـ vector بيمثل المعنى الدلالي. فكل embedding هو vector، بس مش كل vector embedding.

**الموديل اللي استخدمه:** `HuggingFaceEmbeddings` مع موديل `sentence-transformers/all-MiniLM-L6-v2` — مجاني ومفتوح المصدر، ٣٨٤ بُعد (dimension)، ٢٢٫٧ مليون بارامتر، حجمه ~٨٠ ميجا. وبرّر الاختيار إن موديلات OpenAI وGemini للـ embeddings **مدفوعة** وتحتاج API key.

**قاعدة حرجة:** لازم تستخدم **نفس موديل الـ embeddings** في الفهرسة وفي الاستعلام. مثال: OpenAI بيرجّع ١٠٢٤ بُعد وMiniLM ٣٨٤، ولو اختلفوا البحث مش هيشتغل صح.

والدالتين: `embed_query()` لسؤال واحد، و`embed_documents()` لقائمة مستندات.

## ٥. قاعدة الفيكتور (Vector store)

قواعد البيانات التقليدية بتخزن بيانات منظمة وتدوّر على قيم مطابقة؛ قاعدة الفيكتور بتخزن الـ embeddings وبتدور بـ **semantic search** (مقارنة الفيكتورات). أنواع ذكرها:

| القاعدة | وصفه ليها |
|---|---|
| Pinecone | مُدارة على السحابة، قابلة للتوسع، بتستخدمها شركات كبيرة |
| ChromaDB | مفتوحة المصدر، سهلة للمطورين، زي SQLite في الفكرة، تشتغل محليًا وعلى السحابة — وهي اللي بيستخدمها |
| Qdrant | متقدمة في الفلترة والبحث بالتشابه، عالية الأداء |
| FAISS | من Meta، مفتوحة المصدر، أبسطهم |

**استخدام Chroma في LangChain:** `Chroma(collection_name="...", embedding_function=embeddings, persist_directory="...")`. الـ **collection** هي المكافئ للجدول (table) في قواعد البيانات. ولو ما حددتش `persist_directory`، البيانات بتتحفظ في الرام وتضيع بمجرد ما تقفل البرنامج؛ عشان تفضل موجودة لازم تحدد مجلد للتخزين.

## الخلاصة العملية

الفهرسة عندك بقت: تحميل → تقسيم بـ overlap → embedding بنفس الموديل → تخزين في Chroma مع الـ metadata. الجزء الباقي (استرجاع + بناء prompt + توليد) هو اللي بيكمّل الـ RAG، وبيتعمل بـ retriever وقالب prompt.

---

*الشرح من إعداد أحمد عبدالله، من تفريغ آلي للفيديو اتصحح يدويًا. الفيديو وصاحبه: Asadullah AI — https://youtu.be/pKgWFAaS28U*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [هندسة الـPrompt: خمس تقنيات](../../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [السلاسل (Chains)](../../course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) (كورس ٦)
- **بعده — الموضوع ده بيفتح:** [GenAI وAgentic وRAG: المصطلحات والفرق](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) (كورس ٢) · [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [سلسلة RAG وretriever وLCEL](05-سلسلة-rag-و-lcel.md) (كورس ٤) · [سلاسل RAG وRouter وSQL](../../course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) (كورس ٦) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG وLlamaIndex](../../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧) · [قواعد المتجهات وطرق التقطيع](../../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · [Agentic RAG](23-agentic-rag.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **التضمينات:** [الكوكب ٣: الـEmbeddings والبحث الدلالي](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:32:48 – 3:58:35) · [جوه الـTransformer: التوكنة والإمبيدنج والـAttention](../../course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) (كورس ٦) · [التضمينات وقواعد المتجهات](../../course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) (كورس ٧) · [LangChain وRAG وLlamaIndex (موسّعة)](../../course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) (كورس ٧)
  - **التقطيع (chunking):** [قواعد المتجهات وطرق التقطيع](../../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [RAG وLlamaIndex](../../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧)
  - **قواعد المتجهات:** [قواعد المتجهات وطرق التقطيع](../../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [التضمينات وقواعد المتجهات](../../course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) (كورس ٧) · [LangChain وRAG وLlamaIndex (موسّعة)](../../course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) (كورس ٧)
  - **خط RAG الكامل:** [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · و٢ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)

<!-- link-topics:end -->

</div>
