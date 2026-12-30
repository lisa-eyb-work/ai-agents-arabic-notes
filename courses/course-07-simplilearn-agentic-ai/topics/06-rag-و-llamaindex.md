<div dir="rtl" align="right">

# ٠٦ — RAG وLlamaIndex: من الاسترجاع للوكيل

**التوقيت:** ٠٦:٢٠ – ٠٨:٢٠ · **الوحدات:** ٦

---

## الفكرة في سطر

RAG = **امتحان كتاب مفتوح**: الموديل بيجيب الصفحة الصح قبل ما يجاوب. ولما تضيف له وكيل يقرر ويستخدم أدوات، يبقى **Agentic RAG**.

---

## اللي اتقال بالتفصيل

**التشبيه الأساسي:** امتحان **مقفول الكتاب** = الموديل لوحده (بيعتمد على تدريبه). امتحان **مفتوح الكتاب** = RAG (بيجيب الجزء المطلوب ويستدل بيه).

**مكونات RAG الأربعة:**

| المكوّن | وظيفته |
|---|---|
| **Query encoder** | يحوّل السؤال لمتجه يفهمه الـretriever |
| **Retriever** | يجيب أعلى المستندات تشابهًا |
| **Knowledge base** | المستودع (PDF، دعم، أدلة، أوراق) |
| **Generator** | الموديل يكتب الرد من المسترجَع |

**التقطيع (chunking):**
- `RecursiveCharacterTextSplitter` بـ`chunk_size` و`chunk_overlap`.
- `MarkdownHeaderTextSplitter` بيقسّم على العناوين (H1/H2/H3) — مثال نوتس فيه `chapter one` و`header three`.
- القاعدة اللي قالها: القطعة الكبيرة بتضيّع الدقة، والصغيرة بتضيّع السياق.

**LlamaIndex:** إطار متخصص في RAG (اسمه القديم GPT Index). بيفهرس مستندات وقواعد وAPIs، وفيه **SimpleDirectoryReader** لتحميل ملفات من فولدر.

**نوعان من الفهارس وquery engines:**
- **Summary index** → يرجّع ملخصات.
- **Vector index** → يرجّع نتايج تشابه دلالي.
- الاثنان بيتحولوا لـ**أدوات** (summary tool / vector tool) والوكيل بيختار بينهم.

**الاستعلامات المعقدة:** بتتفكك لأسئلة فرعية (**query decomposition**)، وكل جزء بياخد الأداة المناسبة، وبعدين النتايج بتتجمع.

**Agentic RAG:** مش بس بيسترجع — **بيتصرف**. مثال: مساعد اجتماعات بيقرا التقويم، يلاقي فاضي، ويحجز لوحده.

---

## مثال من الفيديو

مقارنة ورقتين بحثيتين (**LoRA** و**LoftQ**) من OpenReview: الوكيل نزّل الـPDF، فهرسه، وجاب ملخص لكل واحدة، وبعدين جاوب على سؤال مقارنة بينهم. المثال التاني: تقرير عن مجموعات البيانات المستخدمة في الأوراق (`feature 19 test plate`) مع مصادر.

---

## اللي أنا شايفه (رأيي)

- **التقطيع** هو اللي بيحدد جودة أي RAG، وأغلب المشاريع بتفشل هنا مش في الموديل.
- تحويل الفهارس لأدوات والوكيل يختار: ده الفرق العملي بين RAG تقليدي وagentic RAG.
- **query decomposition** هي الحل الصح للأسئلة المركبة، بس بتضاعف التكلفة — لازم حد أقصى لعدد الأسئلة الفرعية.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Simplilearn في كورس ٧ — https://youtu.be/CW01eBY9rGk*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](02-الـllm-وحدود-السياق.md) (كورس ٧) · [الأدوات في LangChain وإيه هو RAG](../../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [الوكلاء في LangChain: create_agent](../../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **ليه RAG:** [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [الأدوات في LangChain وإيه هو RAG](../../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤)
  - **Agentic RAG:** [Agentic RAG](../../course-04-asadullah-agentic-ai-12h/topics/23-agentic-rag.md) (كورس ٤) · [GenAI وAgentic وRAG: المصطلحات والفرق](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) (كورس ٢)
  - **الاسترجاع المتقدم:** [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤)
  - **التقطيع (chunking):** [قواعد المتجهات وطرق التقطيع](../../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤)

<!-- link-topics:end -->

</div>
