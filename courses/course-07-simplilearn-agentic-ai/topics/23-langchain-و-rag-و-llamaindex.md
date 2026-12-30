<div dir="rtl" align="right">

# ٢٣ — LangChain وRAG وLlamaIndex (النسخة الموسّعة)

**التوقيت:** ٢٥:٠٠ – ٣٠:٠٠

---

## الفكرة في سطر

نفس فكرة الـRAG، بس بكود أكتر: تحميل مستند → تقطيع → تخزين متجهات → استرجاع بـMMR → توليد إجابة، وبعدها LlamaIndex وأدوات.

---

## اللي اتقال بالتفصيل

**LangChain عمليًا:**
- تحميل مستند نصي (`TextLoader`) وتقسيمه بـ`RecursiveCharacterTextSplitter` (chunk size + overlap).
- تخزين في **vector store** (Chroma) مع مفتاح OpenAI في البيئة.
- **الاسترجاع**: تشابه عادي مقابل **MMR** (Max Marginal Relevance) اللي بيقلل التكرار في النتائج المسترجَعة — والفرق بينهم اتشاف في الكود.

**التضمينات:** جملتين مختلفتين في اللفظ ومتشابهتين في المعنى («I love movies» / «I enjoy films») بيرجّعوا متجهات قريبة — وده أساس البحث الدلالي.

**LlamaIndex:**
- تحويل دالة عادية لـ**أداة** (`FunctionTool.from_defaults`) يستخدمها الوكيل.
- بناء **query engines** فوق الفهارس، وأدوات للوكيل.
- مثال تطبيقي: **شات بوت للفيديوهات** — يسترجع من محتوى فيديو ويجاوب (بحث في محتوى + تفاعل).

**الوسائط المتعددة:** chat completion لصور (وصف صورة)، وتوليد/تحليل صوت.

---

## مثال من الفيديو

سؤال على مستند مسترجَع: نسخة التشابه رجّعت مقطعين متشابهين في المعنى، وMMR رجّع مقطعين **مختلفين** — والفرق ده هو اللي بيخلي الإجابة أشمل.

---

## اللي أنا شايفه (رأيي)

- MMR هي التفصيلة اللي بتفرّق بين RAG بيجاوب وRAG بيكرر نفس الجملة بصيغ مختلفة.
- تحويل الدوال لأدوات (`FunctionTool`) هو الخطوة اللي بتحوّل RAG لوكيل.
- اللي ناقص: مفيش قياس جودة الاسترجاع (precision/recall) على مثال حقيقي، ولا كلام عن تكلفة إعادة التضمين.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Simplilearn في كورس ٧ — https://youtu.be/xl4dvczQWOA*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](02-الـllm-وحدود-السياق.md) (كورس ٧) · [هندسة الـPrompt: خمس تقنيات](../../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [السلاسل (Chains)](../../course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) (كورس ٦) · [قواعد المتجهات وطرق التقطيع](../../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦)
- **نفس المفاهيم في كورسات تانية:**
  - **خط RAG الكامل:** [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · و٣ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **الاسترجاع المتقدم:** [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤)
  - **قواعد المتجهات:** [قواعد المتجهات وطرق التقطيع](../../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤)
  - **التضمينات:** [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [الكوكب ٣: الـEmbeddings والبحث الدلالي](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:32:48 – 3:58:35) · [جوه الـTransformer: التوكنة والإمبيدنج والـAttention](../../course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) (كورس ٦)

<!-- link-topics:end -->

</div>
