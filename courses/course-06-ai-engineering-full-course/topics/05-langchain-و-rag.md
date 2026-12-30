<div dir="rtl" align="right">

# ٠٥ — LangChain و RAG: إزاي تدي الموديل معرفتك

**الفيديو:** Tech With Mala · **التوقيت:** ١:٥٦ – ٣:١٩ · **الفصول:** LangChain Introduction · Deep Dive · RAG Explained · Build a RAG QA System

---

## الفكرة في سطر

الموديل الجاهز عارف **الإنترنت**، مش عارف **شركتك**. وعشان تعرّفه، عندك ٥ طرق — أذكاهم **RAG**: تقطّع بياناتك، تحوّلها لأرقام، تخزنها، وتبعت للموديل **أقرب حتة** للسؤال.

---

## اللي اتقال بالتفصيل

### ١. ليه LangChain؟

- عندك **أكتر من مليون موديل** مفتوح المصدر على Hugging Face + موديلات مدفوعة (OpenAI، Anthropic، Gemini، Grok، DeepSeek).
- الكود بيتغير من موديل لموديل، وإنت **مش هتقدر تلتزم بموديل واحد** للأبد.
- **LangChain بتوحّد الواجهة**: تغيّر اسم الموديل وتكمّل — من غير ما تعيد كتابة التطبيق.

**منتجات LangChain:**

| المنتج | الاستخدام |
|---|---|
| **LangChain** | بناء تطبيقات single-agent |
| **LangSmith** | متابعة/تتبع |
| **LangGraph** | multi-agent (الكورس بيستخدم **CrewAI** بدالها) |

### ٢. الـ ٥ طرق عشان الموديل يعرف بياناتك

| الطريقة | التكلفة | ملاحظة |
|---|---|---|
| **١. Fine-tuning** | **الأغلى** | بتعيد تدريب الموديل على بياناتك |
| **٢. RAG** (vector DB) | متوسطة | بتخزن بياناتك وتدي الموديل وصول ليها |
| **٣. Tools** | منخفضة | الموديل بينادي API/بحث (Google، DuckDuckGo) |
| **٤. Computer control** | متوسطة | الموديل بيتحكم في الكمبيوتر زي الإنسان |
| **٥. Prompt engineering** | **الأرخص** | تسأل صح |

وقاعدته: **لو مفيش حل من دول شغال → fine-tuning**. وكله مع بعض = **Agentic AI**.

### ٣. المشكلة الأساسية: context window

- كل موديل ليه **حد أقصى للتوكنز** (input + output).
- أمثلة قالها: **Claude** لحد **٢ مليون token**، و**Llama 4** لحد **١٠ مليون**.
- فلو المستند ضخم، مش هينفع تحطه كله في الـ prompt → **لازم تقطّعه**.

### ٤. خط الـ RAG (٦ خطوات)

```
1. Document (بياناتك: PDF/Word/Text)
2. Chunking (تقطيع)         ← عشان context window
3. Embeddings (تحويل لأرقام)
4. Vector store (تخزين: Chroma/Pinecone/Milvus/FAISS…)
5. Similarity search (أقرب K نتيجة)
6. LLM + الـ context → إجابة
```

**ملاحظة مهمة:** الـ LLM **مش بيفهم نص**، بيفهم **أرقام/tokens** — وده سبب وجود خطوة الـ embeddings.

### ٥. الـ Chunking بالأرقام

- مثال من الفيديو: مستند **٥٠٠ token**، `chunk_size = 200`، `chunk_overlap = 50`.
- الناتج: **١–٢٠٠**، **١٥٠–٣٥٠**، **٣٠٠–٥٠٠** — يعني ٣ chunks.
- **الـ overlap** موجود عشان الكلام اللي على الحدود ميتقطعش.

### ٦. البناء العملي (rag demo)

| الخطوة | اللي عمله |
|---|---|
| **الإعداد** | مجلد `rag demo`، ملف `.env` بمفتاح **Anthropic API** |
| **الحزم** | `langchain`, `langchain-text-splitters`, `langchain-community`, `langchain-anthropic`, `chromadb`, `sentence-transformers`, `python-dotenv` |
| **قراءة المستند** | نص جاهز (مستند تجريبي **٩٤٤ حرف**) |
| **التقطيع** | `RecursiveCharacterTextSplitter` (chunk 200، overlap 50، separators: سطرين/سطر/نقطة) |
| **الـ embeddings** | **Hugging Face sentence-transformers** (مجاني) — أو OpenAI |
| **التخزين** | **Chroma** محلي في نفس المجلد |
| **البحث** | `similarity_search(query, k=2)` |
| **السلسلة** | `RetrievalQA` بـ`chain_type="stuff"` + retriever = vector store |

**ناتج التجربة:** المستند اتقسم **٧ chunks**، والسؤال «what is reinforcement learning؟» رجّع **أقرب ٢ chunks**، وبعدها الأسئلة التلاتة اتردت من المستند.

### ٧. نصيحة تشخيصية قالها

> **لو تطبيق الـ RAG بيهلوس، أول حاجة تشك فيها هي التقطيع (chunking).** جرّب تغيّر `chunk_size` و`chunk_overlap`.

### ٨. تغيير الموديل

- **Anthropic**: مفتاح API (شحن **٥ دولار** بيفضل سنة).
- **OpenAI**: نفس الفكرة بمفتاح تاني.
- **Hugging Face**: موديل مفتوح مجاني.
- التغيير كله في **سطر واحد** لو الكود متبني على LangChain.

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| حجم المستند التجريبي | ٩٤٤ حرف |
| chunk_size / overlap | ٢٠٠ / ٥٠ |
| عدد الـ chunks | ٧ |
| k في البحث | ٢ |
| قاعدة المتجهات | Chroma (محلي) |
| الـ embeddings | Hugging Face sentence-transformers |

---

## اللي أنا شايفه (رأيي)

- **ترتيب الطرق الخمسة** أنفع حاجة في الفصل: معظم الناس بتروح لـ fine-tuning وده **الأغلى والأبطأ**، والـ RAG بيحل ٨٠٪ من الحالات.
- **«الـ chunking هو أول مشتبه فيه»** نصيحة عملية بتوفر ساعات.
- **الـ overlap** تفصيلة صغيرة، لكن من غيرها بتفقد الجملة اللي على الحدود.
- **التجربة كلها بمفاتيح وموديلات مجانية** (Hugging Face + Chroma) — يعني تقدر تجرب RAG من غير ما تدفع.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [من AI للـGenerative AI](01-من-ai-لل-generative-ai.md) (كورس ٦) · [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [الـFoundation Models واختيار الموديل](04-ال-foundation-models-واختيار-الموديل.md) (كورس ٦) · [هندسة الـPrompt: خمس تقنيات](07-هندسة-ال-prompt.md) (كورس ٦) · [السلاسل (Chains)](09-السلاسل-chains.md) (كورس ٦) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [قواعد المتجهات وطرق التقطيع](06-قواعد-المتجهات-والتقطيع.md) (كورس ٦)
- **بعده — الموضوع ده بيفتح:** [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤) · [السلاسل (Chains)](09-السلاسل-chains.md) (كورس ٦) · [سلاسل RAG وRouter وSQL](10-سلاسل-rag-و-router-و-sql.md) (كورس ٦) · [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [أدوات الوكلاء: Apify وMath وSQL](12-أدوات-الوكلاء-apify-و-math-و-sql.md) (كورس ٦) · [الأدوات والوكيل والذاكرة](../../course-08-eval-self-improvement/topics/07-الأدوات-والوكيل-والذاكرة.md) (كورس ٨) · [إضافة أدوات للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) (كورس ٢) · [أدوات في n8n (أسعار، بيانات، APIs)](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) (كورس ٢) · [خريطة الأدوات وكلود](../../course-03-mayank-agentic-ai-2027/topics/04-خريطة-الأدوات-وكلود.md) (كورس ٣) · [صندوق عدّة كلود](../../course-03-mayank-agentic-ai-2027/topics/07-صندوق-عدة-كلود.md) (كورس ٣) · [الأدوات في LangChain وإيه هو RAG](../../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤) · [العنوان ووكيل البحث والعرض](../../course-09-multi-agent-platform-mern/topics/10-العنوان-ووكيل-البحث-والعرض.md) (كورس ٩) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [LangChain وRAG وLlamaIndex (موسّعة)](../../course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) (كورس ٧) · [قواعد المتجهات وطرق التقطيع](06-قواعد-المتجهات-والتقطيع.md) (كورس ٦) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣)
- **نفس المفاهيم في كورسات تانية:**
  - **ليه RAG:** [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [الأدوات في LangChain وإيه هو RAG](../../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤) · [RAG وLlamaIndex](../../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧)
  - **خط RAG الكامل:** [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · و٢ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **LangChain: إيه وليه:** [البدء مع LangChain واختيار الموديل](../../course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) (كورس ٤) · [LangChain: القوالب والسلاسل والذاكرة](../../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧)
  - **التوكنة ونافذة السياق:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 13:35 – 2:55:53)

<!-- link-topics:end -->

</div>
