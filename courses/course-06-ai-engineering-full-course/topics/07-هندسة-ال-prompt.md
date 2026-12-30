<div dir="rtl" align="right">

# ٠٧ — هندسة الـ Prompt: خمس تقنيات بكودها

**الفيديو:** Tech With Mala · **التوقيت:** ٤:٢٠ – ٥:١٨ · **الفصول:** Prompt Engineering Introduction · Basic · Role-Task-Context · Few-Shot · Chain of Thought · Constrained Output

---

## الفكرة في سطر

نفس الموديل بيدي نتايج مختلفة حسب **طريقة السؤال**. الفصل ده خمس تقنيات، كل واحدة بتحل مشكلة مختلفة، وكلها بنفس الأدوات: `PromptTemplate` + `LLMChain`.

---

## اللي اتقال بالتفصيل

### الهيكل المشترك لكل ديمو

```
1. قراءة المفتاح من .env
2. تهيئة الموديل (ChatOpenAI)
3. PromptTemplate بمتغيرات
4. LLMChain(llm, prompt)
5. chain.run(قيمة المتغير)
```

**الحزم:** `pip install langchain-community openai python-dotenv`.

### ١. الـ Basic Prompt

- template بسيط: «إنت مساعد خدمة عملاء، العميل بيقول: {customer_message}».
- **المشكلة:** الرد عام — مثال من الفيديو، عميل غاضب بيقول: **«I paid extra for express delivery… I want my money back immediately»** والرد جه عام («قولّي تفاصيل الأوردر»).

### ٢. Role-Task-Context

- بتحدد تلات حاجات:

| الجزء | معناه | المثال |
|---|---|---|
| **Role** | إنت مين | «متخصص خدمة عملاء محترف في شركة تقنية» |
| **Task** | مطلوب منك إيه | «عالج شكوى العميل بهدوء» |
| **Context** | الخلفية | «العميل دفع زيادة للتوصيل السريع» |

- وبيضيف **شروط للرد** (٤ شروط في المثال): يعترف بمشاعر العميل، يعالج المشكلة باحترافية، يقدم حلول ملموسة، وينهي بنبرة إيجابية.
- **النتيجة:** رد فيه اعتذار محترف + خطوة تالية واضحة.

### ٣. Few-Shot

- بتدي الموديل **أمثلة** للشكل المطلوب:
  - عميل: «عايز فلوسي دلوقتي، أسوأ خدمة» → الرد المطلوب: «أتفهم خيبة أملك تمامًا، وهساعدك في الاسترجاع فورًا…»
- الموديل بيلقط **الأسلوب** ويطبقه على رسالة جديدة.
- **متى تستخدمها:** لما يكون عندك **أسلوب أو فورمات** معين عايز تكرره.

### ٤. Chain of Thought (فكّر الأول)

- بتقول للموديل **خطوات التفكير** قبل الرد:
  1. حلّل مشاعر العميل وحدد المشاكل الأساسية.
  2. صياغة اعتراف متعاطف.
  3. عالج كل مشكلة.
  4. اختم بحل واضح.
- **النتيجة في المثال:** الموديل طلّع الأول: **sentiment = frustration**، والمشاكل = **late delivery، unmet expectations، refund request**، وبعدين كتب الرد.
- **متى تستخدمها:** أي مهمة فيها **استدلال/قرار**، وأي حالة عايز فيها المستخدم **يشوف التفكير** ويطمن.

### ٥. Constrained Output

- بتفرض **قيود صريحة** على الشكل:
  - «الرد **٣ فقرات بالظبط**، الفقرة الأولى **جملتين** بالظبط وتعبر عن التعاطف…»
- الموديل التزم بالشكل حرفيًا.
- **متى تستخدمها:** لما الناتج هيتقرا آليًا (JSON/فورمات ثابت) أو لما العميل عايز شكل موحّد.

### ٦. نصائح عامة للـ prompt

- استخدم **أحدث موديل** متاح.
- حط **التعليمات في أول الـ prompt**، واستخدم فواصل واضحة بين التعليمات والسياق.
- في توليد الكود: استخدم **leading words** توجّه الموديل للنمط المطلوب.
- **متكتبش من الصفر:** فيه مكتبات prompts جاهزة على Hugging Face، وفيه أدوات AI تساعدك تكتب الـ prompt.

### ٧. Document Loaders (الجزء الأخير من الفصل)

عشان متحطش النص يدوي في الكود، بتستخدم **loaders**:

| Loader | بيحمّل إيه | ملاحظة |
|---|---|---|
| **CSVLoader** | ملف CSV → list of documents | كل صف بيبقى document |
| **BSHTMLLoader** | HTML | محتاج `beautifulsoup4` |
| **PyPDFLoader** | PDF | `load_and_split()` بيرجع صفحات |

- الـ PDF في المثال كان **صفحتين**، والكود طبع الصفحة الأولى (`index 0`) والتانية (`index 1`).
- وممكن تدور على loaders تانية في توثيق LangChain حسب نوع ملفك.

---

## أمثلة من الفيديو نفسه

| التقنية | المثال |
|---|---|
| Basic | رسالة عميل غاضب عن التوصيل السريع |
| Role-Task-Context | نفس الرسالة + دور + مهمة + سياق + ٤ شروط |
| Few-Shot | مثالين لردود على عملاء غاضبين |
| Chain of Thought | ٤ خطوات تفكير قبل الرد |
| Constrained | ٣ فقرات، أول فقرة جملتين |

---

## اللي أنا شايفه (رأيي)

- **Role-Task-Context** هي أرخص تحسين في الجودة: سطرين زيادة بيرفعوا الرد كتير.
- **Chain of Thought** مفيدة، لكنها **بتزود التوكنز والتكلفة** — استخدمها في القرارات المهمة بس.
- **Constrained Output** هي الطريقة الصح لما الناتج بيتقرا بكود (JSON مثلًا).
- **Loaders** هي بداية أي RAG حقيقي: من غيرها إنت بتنسخ نص بإيدك، وده مش هيشتغل في الإنتاج.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧)
- **بعده — الموضوع ده بيفتح:** [LangChain وRAG](05-langchain-و-rag.md) (كورس ٦) · [الـMiddleware](../../course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) (كورس ٤) · [الـRuntime وهندسة السياق](../../course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md) (كورس ٤) · [الكوكب ٦: القوالب والمخرجات المنظمة](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:18:43 – 6:55:55) · [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤) · [LangChain: القوالب والسلاسل والذاكرة](../../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧) · [السلاسل (Chains)](09-السلاسل-chains.md) (كورس ٦) · [سلاسل RAG وRouter وSQL](10-سلاسل-rag-و-router-و-sql.md) (كورس ٦) · [الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 3:58:35 – 5:26:02) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [LangChain وRAG وLlamaIndex (موسّعة)](../../course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) (كورس ٧) · [RAG](../../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · [أول وكيل: Voiceflow](../../course-10-selling-ai-agents/topics/10-أول-وكيل-voiceflow.md) (كورس ١٠) · [البناء التقني الكامل](../../course-10-selling-ai-agents/topics/06-البناء-التقني-الكامل.md) (كورس ١٠) · [Speed-to-Lead](../../course-10-selling-ai-agents/topics/12-speed-to-lead.md) (كورس ١٠) · [بناء الديمو وحضور المكالمة](../../course-10-selling-ai-agents/topics/03-بناء-الديمو-وحضور-المكالمة.md) (كورس ١٠) · [Voice Agent لمكتب محامين (Retell)](../../course-10-selling-ai-agents/topics/11-voice-agent-لمكتب-محامين.md) (كورس ١٠)
- **نفس المفاهيم في كورسات تانية:**
  - **هندسة البرومبت:** [الكوكب ٢: التصنيف (تحليل المشاعر، هندسة البرومبت، NLI، BERT، pipeline)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 2:55:53 – 3:32:48) · [التحكم في التصرف بالـinstructions](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) (كورس ٢) · [هندسة البرومبت وهندسة السياق](../../course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) (كورس ٧) · [الذكاء التوليدي وهندسة البرومبت (موسّعة)](../../course-07-simplilearn-agentic-ai/topics/21-الذكاء-التوليدي-وهندسة-البرومبت.md) (كورس ٧) · و١ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **قوالب البرومبت:** [الكوكب ٦: القوالب والمخرجات المنظمة](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:18:43 – 6:55:55) · [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤) · [LangChain: القوالب والسلاسل والذاكرة](../../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧)

<!-- link-topics:end -->

</div>
