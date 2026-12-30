<div dir="rtl" align="right">

# ٠٩ — السلاسل (Chains): توصيل المهام ببعضها

**الفيديو:** Tech With Mala · **التوقيت:** ٦:٢١ – ٧:٣٩ · **الفصول:** LangChain Chains · Single Chain · Simple Sequential Chain · Employee Review · Academic Questions · MathChain

---

## الفكرة في سطر

الـ **chain** هي توصيل خطوتين أو أكتر بحيث **مخرج خطوة يبقى مدخل اللي بعدها**. ولما المهمة تبقى مركّبة (اكتب outline → اكتب المقال)، السلسلة بتخليك تعملها بنداء واحد.

---

## اللي اتقال بالتفصيل

### ١. أنواع السلاسل في LangChain

| النوع | الوظيفة |
|---|---|
| **LLM Chain** | prompt template + LLM (أبسط سلسلة) |
| **Sequential Chain** | مخرج سلسلة = مدخل اللي بعدها |
| **Router Chain** | يوجّه السؤال لسلسلة مناسبة |
| **Transform Chain** | يعمل تحويل على النص (string manipulation) |

### ٢. Single Chain

- **المثال:** «اعمل اسم شركة مضحك لمنتج {product}».
- الخطوات: `ChatPromptTemplate` → `ChatOpenAI` → `prompt | llm` (أو `chain = prompt | llm`) → `chain.invoke({"product": "travel"})`.
- جرّب **travel** وبعدها **tennis** → نفس الكود بنتيجة مختلفة.

### ٣. Simple Sequential Chain

- **المهمة ١:** outline بسيط لموضوع.
- **المهمة ٢:** اكتب بوست مدونة **باستخدام الـ outline** (من غير ما تدخل الموضوع تاني).
- التوصيل: `full_chain = chain_one | chain_two`.
- **المخرج:** outline + المقال كامل، بنداء واحد `full_chain.invoke({"topic": "AI"})`.
- ولو فيه **chain three**، مخرج اتنين يبقى مدخل تلاتة — وهكذا.

### ٤. تطبيق: تقييم موظف (٣ مهام)

| المهمة | المدخل | المخرج |
|---|---|---|
| ١ | نص تقييم طويل لـ«Joe» | **ملخص** |
| ٢ | الملخص | **نقاط الضعف** (time management، written communication، delegation) |
| ٣ | الضعف | **خطة تطوير شخصية** |

- التوصيل: `sequential_chain = chain_one | chain_two | chain_three`.

### ٥. تطبيق: أسئلة أكاديمية (RunnablePassthrough)

- **المهمة ١:** ولّد **موضوع أكاديمي عشوائي**.
- **المهمة ٢:** ولّد **٣ أسئلة** عن الموضوع ده.
- **المشكلة:** عايزين الموضوع يظهر في المخرج النهائي كمان.
- **الحل:** `RunnablePassthrough()` — بتمرر المدخل **زي ما هو** للمرحلة الجاية جنب مخرج المرحلة الأولى.
- **النتيجة:** الموضوع (مثال: **virtual reality in mental health**) + ٣ أسئلة.

### ٦. LLMMathChain

- **المشكلة:** الموديل بيغلط في الحساب — مثال: **«17 ^ 11»**.
- **الحل:** `LLMMathChain` بتحوّل السؤال لـ **معادلة Python** وتنفذها، فالنتيجة حسابية دقيقة.
- وبيّن الفرق: لو طلبت من الموديل **الصيغة بس** («only reply with the formula») بيدي معادلة، لكن بـ `LLMMathChain` بيدي **الناتج النهائي**.

### ٧. MathChain مع Few-Shot

- بيديله **أمثلة** للشكل المطلوب:
  - «2 + 2» → `2 + 2`
  - «3 apples × 4» → `3 * 4`
  - «25 × 4» → `25 * 4`
- وبيطلب الناتج بصيغة `Answer: <expression>` — فالـ chain بتحوّل التعبير لرقم.
- **متى تستخدمه:** أي تطبيق فيه **حسابات**، خصوصًا المعقدة؛ الأسئلة البسيطة الموديل بيعرفها لوحده.

---

## أمثلة من الفيديو نفسه

| المثال | التفاصيل |
|---|---|
| Single chain | اسم شركة مضحك (travel / tennis) |
| Sequential | outline → بوست كامل |
| Employee review | تلخيص → نقاط ضعف → خطة |
| Academic | موضوع عشوائي → ٣ أسئلة + الموضوع |
| Math | 17 ^ 11 بـ LLMMathChain |

---

## اللي أنا شايفه (رأيي)

- **`prompt | llm`** هي الصيغة اللي لازم تثبت: أي سلسلة بتبدأ كده وبتكبر بالتوصيل.
- **`RunnablePassthrough`** هي الحل لمشكلة متكررة: عايز **المدخل الأصلي** يوصل للنهاية مع النتيجة.
- **LLMMathChain** درس مهم: **متخليش الموديل يحسب** — خليه يكتب المعادلة، والكود ينفذها.
- **تقسيم المهمة لسلاسل صغيرة** بيسهّل التشخيص: لو النتيجة غلط، تعرف أي خطوة فيها المشكلة.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [LangChain وRAG](05-langchain-و-rag.md) (كورس ٦) · [هندسة الـPrompt: خمس تقنيات](07-هندسة-ال-prompt.md) (كورس ٦)
- **بعده — الموضوع ده بيفتح:** [بناء أول وكيل بـPython وOpenAI](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) (كورس ٢) · [الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 13:35 – 2:55:53) · [LangChain وRAG](05-langchain-و-rag.md) (كورس ٦) · [الذاكرة في LangChain](08-الذاكرة-في-langchain.md) (كورس ٦) · [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [LangChain وRAG وLlamaIndex (موسّعة)](../../course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) (كورس ٧) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · [من API call لوكيل](../../course-03-mayank-agentic-ai-2027/topics/12-من-api-call-لوكيل.md) (كورس ٣) · [Skills وأول وكيل](../../course-03-mayank-agentic-ai-2027/topics/15-skills-وأول-وكيل.md) (كورس ٣) · [الوكلاء في LangChain: create_agent](../../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **السلاسل وLCEL:** [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤) · [LangChain: القوالب والسلاسل والذاكرة](../../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧)

<!-- link-topics:end -->

</div>
