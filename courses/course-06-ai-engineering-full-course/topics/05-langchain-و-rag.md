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

</div>
