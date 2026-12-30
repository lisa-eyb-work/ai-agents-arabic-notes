<div dir="rtl" align="right">

# ٠٥ — إكمال سلسلة RAG: الاسترجاع وقالب الـ prompt وLCEL

- **الفصل في الفيديو:** RAG Implementation (الجزء التاني) — من حوالي **02:05** لحد **02:39:31**
- **الفيديو الأصلي:** https://youtu.be/pKgWFAaS28U

## الاسترجاع (Retriever)

من قاعدة الفيكتور بنعمل retriever:

- `search_type="similarity"`.
- `search_kwargs={"k": 4}` — عدد المستندات اللي ترجع (استخدم ٣ أو ٤ في التجارب).

الـ retriever بياخد سؤال المستخدم ويرجّع الـ chunks الأقرب دلاليًا.

## قالب الـ prompt

القالب اللي كتبه (بالفكرة): «إنت مساعد مفيد، جاوب السؤال **بس** من الـ context المرفق. ولو الإجابة مش موجودة في الـ context، قول إنك ما عندكش المعلومة». وفيه متغيرين: `{context}` و`{question}`.

الهدف من الصياغة دي: **منع الموديل من اختراع إجابة** لما المعلومة مش في المستندات.

## السلسلة (LCEL)

بنى السلسلة بـ **LCEL = LangChain Expression Language**: صيغة تعريفية تربط المكوّنات بعلامة `|`:

```
prompt | llm | StrOutputParser()
```

كل خطوة بتاخد مخرج اللي قبلها كمدخل. و`StrOutputParser` من `langchain_core.output_parsers` بيستخرج **النص** من رد الموديل بس، بدل ما تتعامل مع `response.content` — لأن رد الموديل فيه كمان metadata (توكنز، تكلفة، اسم الموديل) مفيدة للتصحيح والمراقبة.

التشغيل: `chain.invoke({"context": context, "question": question})`.

**غلطة وقع فيها وبيوضّحها:** مرّر `StrOutputParser` كـ **class** بدل ما يعمل instance (يعني `StrOutputParser` مش `StrOutputParser()`)، والكود رفض. الدرس: أي مكوّن في السلسلة لازم يكون **instance** جاهز.

## تحسينات على التنفيذ النهائي

1. **مُعرّف لكل chunk:** كل chunk بياخد ID = اسم الملف + رقم الـ chunk، بيتخزن مع الـ embeddings. من غير كده، لما تسترجع chunks مش هتعرف رقم الصفحة/الـ chunk بالظبط.
2. **دالة `format_documents`:** بتجمع المستندات المسترجعة في **نص واحد**، وكل جزء معلَّم برقم الصفحة (`page + 1` لأن بايثون بيبدأ من صفر)، عشان الموديل يعرف كل معلومة جاية من صفحة أنهي.
3. **دالة طباعة المصادر:** بتطبع اسم الملف ورقم الصفحة لكل مستند مسترجع، ومعاها `set` لمنع تكرار نفس المصدر.
4. **حلقة محادثة في التيرمنال:** بتاخد سؤال من المستخدم، ولو كتب `exit` أو `quit` بتقفل؛ غير كده بتسترجع، بتعمل format، بتنادي السلسلة، وبتطبع **الإجابة + المصادر**.

النتيجة اللي عرضها: سأل «إيه اسم القناة؟» فرجّع الاسم والوصف والمصادر (صفحة ١ و٢)، وسأل «إيه لينك القناة؟» فرجّع اللينك — كله من مستند الـ PDF اللي اتحمّل.

## اعتراف مهم بيقوله

الـ RAG اللي بناه **أساسي (foundational)**. الـ RAG المتقدم فيه: **re-ranking** للنتائج، **query optimization**، **retrieval optimization**، و**evaluation**. وقال إنه لو حد طلب، هيعمل فيديو مخصوص للـ advanced RAG.

## الخلاصة: المسار الكامل اللي اتبنى

تحميل PDF → تقسيم بـ overlap → embeddings بـ HuggingFace → تخزين في ChromaDB → retriever (top-k) → قالب prompt فيه الـ context والسؤال → سلسلة LCEL → إجابة + مصادر.

---

*الشرح من إعداد أحمد عبدالله، من تفريغ آلي للفيديو اتصحح يدويًا. الفيديو وصاحبه: Asadullah AI — https://youtu.be/pKgWFAaS28U*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [هندسة الـPrompt: خمس تقنيات](../../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](04-تنفيذ-rag.md) (كورس ٤) · [قواعد المتجهات وطرق التقطيع](../../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦)
- **نفس المفاهيم في كورسات تانية:**
  - **خط RAG الكامل:** [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · و٢ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **قوالب البرومبت:** [هندسة الـPrompt: خمس تقنيات](../../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [الكوكب ٦: القوالب والمخرجات المنظمة](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:18:43 – 6:55:55) · [LangChain: القوالب والسلاسل والذاكرة](../../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧)
  - **السلاسل وLCEL:** [السلاسل (Chains)](../../course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) (كورس ٦) · [سلاسل RAG وRouter وSQL](../../course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) (كورس ٦) · [LangChain: القوالب والسلاسل والذاكرة](../../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧)
  - **الاسترجاع المتقدم:** [LangChain وRAG وLlamaIndex (موسّعة)](../../course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) (كورس ٧) · [RAG وLlamaIndex](../../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧)

<!-- link-topics:end -->

</div>
