<div dir="rtl" align="right">

# كورس AI Engineering كامل (٨ ساعات ونص) — شرح وملاحظات

- **العنوان الأصلي:** AI Engineering Full Course | 8+ Hours | LLMs, RAG, LangChain, LangGraph, AI Agents
- **القناة:** [neonlearn](https://www.youtube.com/channel/UCGMRROa0-RfC9mTDyI3DVhQ)
- **لينك الفيديو الأصلي:** https://youtu.be/WIW5hN-hApQ
- **النشر:** ١٦ نوفمبر ٢٠٢٦ · **المدة:** ٨:٣١:٣٢ · **عدد الفصول:** ٦٥
- **كود الكورس:** https://github.com/mohamad-sw/ai-engineering-tutorial
- **مصدر الشرح:** التفريغ الكامل للفيديو (حوالي ٧٢ ألف كلمة) + قائمة الفصول المنشورة في وصف الفيديو

> **الفيديو الأصلي:** https://youtu.be/WIW5hN-hApQ
> الملاحظات دي شرح وفهم للفيديو، مش بديل عنه ومش تفريغ ليه. لو هتتعلم منه، اتفرج من المصدر.

---

## تنويه

الملاحظات دي **مش تابعة لقناة neonlearn ولا معتمدة منها**، وحقوق الفيديو وصاحبه محفوظة له. اللي مكتوب هنا شرح بأسلوبي أنا، مبني على اللي اتقال في الفيديو فعلاً، مش نص الفيديو ولا ترجمة حرفية له. أي رقم أو اسم أداة أو أمر مكتوب تحت جه من كلام المتحدث، والملاحظات اللي في قسم «نقدي» هي رأيي أنا ومنسوبة ليّا، مش للفيديو.

---

## الفكرة في سطرين

كورس واحد طويل (٨ ساعات ونص) بيبني **١٠ مشاريع** بالترتيب، من شات بوت بيتكلم مع موديل لحد نظام متعدد الوكلاء، بمزوّد واحد (Groq) وتلات عائلات مكتبات: OpenAI SDK، Hugging Face وsentence-transformers، وبعدها LangChain وLangGraph.

أسلوبه ثابت: شرح مفهوم في ١٠ دقايق، كود على الشاشة خطوة خطوة، وبعدها المفهوم ده بيتحول لحتة في المشروع. كل «كوكب» في الكورس = مشروع، والكورس مبني على تشبيه رحلة طيران (مطار، كواكب، رحلة).

---

## الشرح

### الكوكب صفر: البداية وبيئة العمل (00:00 → 13:35)

الافتتاحية بتحدد وعد الكورس: المفاهيم المهمة في AI Engineering كلها في كورس واحد، وكل حاجة هتتعلمها في مشروع. بعدها إعداد البيئة: Python، بيئة افتراضية (pipenv في الكورس)، VS Code، وتثبيت أول مكتبة خارجية.

الجزء ده بسيط ومقصود إنه يبقى بسيط: الهدف إن أي حد مبتدئ يوصل لنفس نقطة البداية قبل ما الكود يبدأ.

### الكوكب ١: الشات بوت من الصفر (13:35 → 2:55:53)

أطول كوكب في الكورس، وفيه تقريبًا نص المفاهيم الأساسية.

**١. الشات بوت الوهمي (13:35).** دالة `main` فاضية بتاخد إدخال من المستخدم وترد رد ثابت. الغرض إنه يوضح الفصل بين «حلقة المحادثة» و«الموديل» قبل ما يتوصّلوا.

**٢. يعني إيه LLM (18:10).** الموديل بيمشي خطوة خطوة: بياخد السياق، يحسب احتمال لكل توكن ممكن في القاموس بتاعه (probability distribution)، ويختار واحد، وبيعيد. التشبيه اللي بيستخدمه إن الكلام ممكن يكمل بـ "tired" أو "happy" أو "sad" وكل واحد له احتمال. ده التفسير العملي ليه الموديل مش «بيفهم» بالمعنى البشري.

**٣. Hugging Face (26:51).** موقع بيتجمع فيه الموديلات والداتاسيتس وأدوات التجربة. الكورس بيقف عنده لأنه هيرجع له كتير: موديل BERT للتصنيف، وموديل embeddings للـ RAG.

**٤. مزوّد Groq (36:14).** سبب الاختيار: **طبقة مجانية** تسمح للكورس إنه يشتغل من غير فلوس. وفيه تنويه مقصود: Groq (بالمزوّد) مش Grok (شات بوت تبع xAI) — تشابه أسماء وخلاص. الموديل المستخدم في الكورس **gpt-oss بحجم 20 مليار parameter**، وهو موديل من عائلة OpenAI متاح على Groq.

**٥. الـ wrapper (41:43 → 49:42).** بدل ما تكلم الـ API بـ HTTP بنفسك، بتستخدم SDK بيغلف الطلب. الكورس بيستخدم **مكتبة OpenAI** وبيغيّر عنوان الخدمة (base_url) للمزوّد، والفكرة إن نفس المكتبة تشتغل مع مزوّدين مختلفين. الطلب نفسه عبارة عن قائمة `messages`، كل رسالة فيها `role` (system / user / assistant) و`content`.

**٦. باراميترز الطلب (1:04:31).** الموديل، `temperature` (كل ما تقرب من صفر يبقى أكثر ثباتًا، وكل ما تعلى يبقى أكثر تنويعًا)، و`top_p` كبديل/مكمل للتحكم في العشوائية — وبيقول إن أغلب المطورين بيستخدموا `temperature` وأقل ما يغيّروا `top_p`. وكمان حد التوكنز في الرد.

**٧. حلقة محادثة + تاريخ + system role (1:13:45 → 1:26:20).** البرنامج بيتحول من «سؤال واحد وينتهي» لحلقة مستمرة، وبعدها التاريخ: قائمة بتكبر مع كل رسالة، والموديل بيقراها كلها في كل طلب. الـ `system` role هو اللي بيحدد شخصية الموديل وقواعده.

**٨. التوكنز (1:32:52 → 2:10:45).** التوكن مش كلمة، والتقسيم بيختلف حسب الموديل. بيتكلم عن مكانين للعدّ: قبل الطلب (تقدير) وبعد الرد (من `usage` في الاستجابة). والفرق بين `prompt_tokens` و`completion_tokens`، وليه لازم تعدّهم منفصلين. بعدها **tiktoken** لموديلات OpenAI، والسؤال المنطقي: لو الموديل مش من OpenAI؟ الإجابة إنك تستخدم الـ tokenizer بتاع الموديل نفسه، مش tokenizer OpenAI.

**٩. التكلفة (1:57:45).** خطوة مهمة ومهملة في معظم الشروحات: تحسب التكلفة = (توكنز الدخل × سعر الدخل) + (توكنز الرد × سعر الرد)، وكل مليون توكن بيتحسب لوحده. **بس الأسعار في الكورس وهمية** — بيقولها بنفسه: «made up pricing»، بيفترض ٥ سنت لكل مليون توكن. يعني الكود سليم، لكن الأرقام اللي هيطلعها مش أسعار حقيقية.

**١٠. Streaming (2:19:49).** بدل ما تستنى الرد كامل، بتستقبل أجزاء وتطبعها زي ما هي جاية. ده اللي بيفرق إحساس المستخدم بين «واقف» و«بيجاوب».

**١١. إدارة الـ context window (2:30:31).** الـ context window حد صلب من الموديل، مش حاجة إنت بتحددها. لما التاريخ يكبر، قدامك حلّين: **نافذة متحركة** (تشيل أقدم الرسايل وتسيب الأحدث) أو **تلخيص** (تحول القديم لملخص). الكورس بيعرض الاتنين وبيقول عيب كل واحد: النافذة بتضيع معلومات، والتلخيص بيكلف استدعاءات إضافية وبيضيع تفاصيل.

### الكوكب ٢: التصنيف (2:55:53 → 3:32:48)

**١. تحليل المشاعر بموديل لغوي (2:55:53).** نص داخل، تصنيف (إيجابي / سلبي / محايد) خارج. الفكرة إنك مش محتاج تدرّب موديل: prompt واضح + مخرجات محددة.

**٢. Prompt engineering (3:03:39).** المبادئ اللي بيقولها عملية: حدد المهمة، حدد شكل المخرج، إدّي مثال، حدد الحالات الغامضة.

**٣. NLI وBERT (3:10:23 → 3:18:52).** هنا الفكرة الأهم في الكوكب: **مش كل مهمة محتاجة موديل ضخم**. تحليل المشاعر مهمة محددة وواضحة، فموديل BERT صغير متخصص فيها أرخص وأسرع وأدق من موديل عام. BERT نفسه (Google، 2018) مبني على فهم النص في سياقه من الاتجاهين، والمهمة اللي بيستخدمها الكورس هي **Natural Language Inference**: عندك premise وhypothesis، والموديل يقول entailment / contradiction / neutral.

**٤. التشغيل بـ pipeline (3:25:10).** صفحة الموديل على Hugging Face بتديك خيارين: `pipeline` (سطر واحد) أو `Auto` classes (تحكم أدق). الكورس بيبدأ بالـ pipeline لأنه أسرع في الفهم.

### الكوكب ٣: الـ Embeddings والبحث الدلالي (3:32:48 → 3:58:35)

**١. يعني إيه embedding (3:32:48).** النص بيتحول لڤيكتور أرقام، والمعنى بيبقى مسافة: الكلام اللي قريب في المعنى بيبقى قريب في الفضاء ده. ده أساس كل حاجة جاية بعد كده.

**٢. الموديل (3:40:43).** `all-MiniLM-L6-v2` — موديل صغير للأغراض العامة، سريع، ومعقول في الدقة. الكورس بيشرح اسمه حتة حتة عشان تعرف تختار موديل تاني بعدين.

**٣. sentence-transformers (3:42:40).** المكتبة اللي بتشغّل الموديل محليًا بأمر واحد.

**٤. البحث الدلالي (3:47:02).** عندك مجموعة جمل، وعندك سؤال: حوّل الكل لڤيكتورز، احسب التشابه (cosine similarity هي المقياس المشروح)، رجّع أقرب واحد. الفرق عن البحث بالكلمة المفتاحية إنه بيلاقي المعنى حتى لو الألفاظ مختلفة.

### الكوكب ٤: RAG (3:58:35 → 5:26:02)

أهم كوكب عملي في الكورس، وبيتبني كامل من الصفر.

**١. الفكرة (3:58:35).** الموديل عنده معرفة عامة وحد زمني (cut-off)، ومش عارف حاجة عن دوكمنتس الشركة. RAG = هات الجزء المفيد من الدوكمنتس، حطه في الـ prompt، واطلب من الموديل يجاوب منه.

**٢. ليه محتاج retriever (4:08:10).** السؤال البديهي: ليه مش تبعت الـ PDF كله؟ الإجابة: التكلفة، والحد الأقصى للسياق، وإن الموديل بيضيع في النص الطويل. الرتريفر بيختار الجزء اللي يستاهل يتحط في الـ prompt.

**٣. قاعدة المعرفة (4:16:27).** PDF عن أعراض الأمراض، **٢٥ صفحة**، بيتقري ويتحول لـ **٢٥ document object** (واحد لكل صفحة).

**٤. التقطيع (4:27:46).** التقطيع هو أهم قرار في RAG. الكورس بيستخدم **chunk size = 110 وchunk overlap = 10** (يعني كل قطعة حوالي ١١٠ توكن والقطعة اللي بعدها بتبدأ قبل آخر ١٠ توكن)، والنتيجة **١٨٣ قطعة**. وبعدها بيشرح ليه التقطيع بالتوكنز أدق من التقطيع بالحروف، وإن التقطيع بيأثر على جودة كل حاجة بعديه.

**٥. تحويل القطع لڤيكتورز (4:38:30).** نفس موديل الـ embeddings على كل قطعة.

**٦. Chroma (4:46:09).** قاعدة ڤيكتور محلية بتخزن الڤيكتورز والنص الأصلي والـ metadata (اسم الملف ورقم الصفحة) وبتدور فيهم.

**٧. مشكلة التكرار وحل الـ IDs (4:59:29).** لو شغّلت نفس السكربت مرتين هتتخزن نفس القطع مرتين. الحل: ID ثابت لكل قطعة، فالإضافة بتبقى تحديث مش تكرار.

**٨. الاسترجاع (5:04:21).** سؤال → ڤيكتور → أقرب N قطع → معاها المسافة والـ metadata. وهنا بيتكلم عن التقييم: بيقول إن أول نتيجة هي الأهم، وإن فيه مقاييس رسمية زي **MRR** و**HitRate**، بس هو بيعمل فحص يدوي ومش بيطبقهم.

**٩. التوليد (5:13:34).** القطع بتتحط جوه الـ system prompt، والسؤال بيتبعت كرسالة user، والرد بيتبني من السياق. **ملاحظة مهمة:** الكورس بيستخدم `temperature = 0.7` في الخطوة دي تحديدًا.

### الكوكب ٥: الوكيل (5:26:02 → 6:18:43)

**١. يعني إيه agent (5:26:02).** الموديل لوحده بيطلّع نص. الوكيل = موديل + أدوات + حلقة: الموديل بيطلب أداة، البرنامج بينفذها، النتيجة بترجع للموديل، وهكذا لحد ما يخلص. الفرق الجوهري إن الموديل بقى **بيقرر ينفذ** مش بس بيرد.

**٢. LangChain (5:35:59).** نفس مفهوم الرسايل (role/content) بس بأنواع (SystemMessage / HumanMessage / AIMessage) وwrapper للمزوّد (`ChatGroq`).

**٣. create_agent (5:48:24).** دالة بتاخد الموديل والأدوات وتطلع وكيل جاهز بالحلقة بتاعته. الكورس بيشرح الفرق بين LangChain (طبقة الموديل والأدوات والبرومبت) وLangGraph (طبقة التنسيق والحالة).

**٤. تلات طرق لبناء وكيل (6:00:28).** ترتيبها من الأعمق للأعلى:
- **bind tools مباشرة:** تحوّل الدالة لأداة بـ decorator، وتربطها بالموديل. الموديل بيطلب، لكن **إنت** اللي بتنفذ الحلقة.
- **create_agent:** هي اللي بتدير الحلقة لوحدها.
- **LangGraph:** ترسم الخطوات بنفسك (وهو اللي جاي في الكوكب ٩).

**٥. وكيل بحث ويب (6:04:37).** أداة بحث (Tavily) بتتحط في الأدوات، والوكيل بيقرر لو محتاج يبحث.

**٦. MCP (6:11:20).** المشكلة: نفس الأدوات محتاجة تتكتب من أول وجديد في كل مشروع وكل لغة. الحل: بروتوكول موحّد (Model Context Protocol، من Anthropic في ٢٠٢٤) بيعرض الأدوات ومصادر البيانات بشكل موحّد، فأي تطبيق بيفهم البروتوكول يقدر يستخدم نفس السيرفر.

### الكوكب ٦: القوالب والمخرجات المنظمة (6:18:43 → 6:55:55)

**١. Prompt templates.** `PromptTemplate` للنص العادي، `ChatPromptTemplate` لرسايل بأدوار، و`MessagesPlaceholder` عشان تدخل تاريخ المحادثة في النص بين الـ system والرسالة الأخيرة.

**٢. Structured output (6:39:55 → 6:50:36).** بدل نص حر، تعرّف شكل المخرج بـ **Pydantic** (حقول وأنواع)، فالموديل يرجّع كائن تتحقق منه. ده اللي بيحوّل الرد من «كلام» لـ «داتا تنفع تدخل داتابيز أو API».

### الكوكب ٧: الذاكرة (6:55:55 → 7:22:32)

**١. Checkpointer (6:55:55).** الذاكرة مش جزء من الموديل؛ هي حاجة بتتخزن براه وبترجع تتحقن في الطلب الجاي.

**٢. InMemorySaver (7:00:27).** تخزين في الرام. بيشتغل، وبيموت مع البرنامج.

**٣. أكتر من محادثة (7:06:28).** الفكرة اللي بتخلي الذاكرة مفيدة فعلاً: `thread_id` — كل محادثة ليها خيط مستقل، فمش كل الناس بتشوف تاريخ بعض.

**٤. PostgresSaver (7:10:24 → 7:18:18).** نفس الفكرة بس في قاعدة بيانات، فبتفضل بعد ما البرنامج يقفل. وبيوضح إزاي تقرا الرسايل من الداتابيز بنفسك، مش تسيب المكتبة تديرها لوحدها.

### الكوكب ٨: الـ Middleware (7:22:32 → 7:35:03)

**١. يعني إيه middleware.** طبقة بتمشي على كل استدعاء للموديل وبتعدّل السلوك من غير ما تلمس كود الوكيل: تلخيص، حدود، تسجيل، تعديل رسايل.

**٢. Summarization middleware (7:30:25).** نسخة جاهزة من فكرة «لخّص التاريخ القديم» اللي اتكلموا عنها في الكوكب ١، بس متطبقة كمكوّن مستقل.

### الكوكب ٩: LangGraph (7:35:03 → 8:16:00)

**١. يعني إيه graph (7:35:03).** البرنامج بقى رسم: nodes (خطوات) وedges (الانتقال بينها) وحالة (state) ماشية في الرسم. الفايدة إنك بتشوف المسار قدامك، وتقدر تحط شروط.

**٢. Conditional edges (7:48:15).** قرار جوه الرسم: لو الشرط كذا روح للنود دي، غير كده روح للتانية. ده اللي بيخلي الوكيل «يقرر» بشكل مقروء.

**٣. مشروع كتابة مقال (7:55:42).** التطبيق العملي: نود بتكتب مسودة، نود بتراجع وتدّي درجة، وشرط بيقرر: نرجع نعدّل ولا نخلص. وحاجتين بيوضحهم وهما مهمين:
- **شرط توقف** (score > 9 أو عدد محاولات) وإلا الرسم ممكن يلف للأبد.
- **موديلين مختلفين** للكتابة والمراجعة أحسن من موديل واحد، لأن الموديل بيميل إنه يقبل كتابته.

### الكوكب ١٠: الوكلاء المتعددين (8:16:00 → النهاية)

**١. الفكرة (8:16:00).** وكيل واحد بأدوات كتير بيبقى مشوش. الحل: وكيل رئيسي + وكلاء متخصصين، كل واحد بأدواته وتعليماته.

**٢. نمط الـ supervisor (8:21:31).** تطبيق مصغر: وكيل «فواكه» بأداة فواكه، ووكيل «خضار» بأداة خضار، ووكيل رئيسي الـ system prompt بتاعه بيقول «حوّل كل سؤال للخبير المناسب». السؤال اللي بيسأله في الآخر: «الطماطم فاكهة؟» — والرد بييجي من أداة الفواكه، يعني التوزيع اشتغل.

---

## خريطة الفصول

الفصول دي من وصف الفيديو نفسه، والتوقيتات زي ما هي منشورة (اضغط على السطر اللي عايزه وارجع للفيديو).

<details>
<summary>٦٥ فصل بالتوقيت</summary>

| # | التوقيت | الفصل |
|---|---|---|
| ١ | 00:00:00 | Course Introduction |
| ٢ | 00:04:27 | Setting Up the Development Environment |
| ٣ | 00:13:35 | Building the Chat Function |
| ٤ | 00:18:10 | What is an LLM |
| ٥ | 00:26:51 | What is Hugging Face? |
| ٦ | 00:36:14 | Using the Groq Provider |
| ٧ | 00:41:43 | Using a Wrapper to Interact with LLMs |
| ٨ | 00:49:42 | Sending Requests to the LLM |
| ٩ | 01:04:31 | LLM Parameters |
| ١٠ | 01:13:45 | Adding a Conversation Loop |
| ١١ | 01:18:26 | Conversation History |
| ١٢ | 01:23:02 | Implementing Conversation History |
| ١٣ | 01:26:20 | System Role |
| ١٤ | 01:32:52 | What Are Tokens? |
| ١٥ | 01:41:26 | Counting Total Tokens |
| ١٦ | 01:48:01 | Making the Program Object-Oriented |
| ١٧ | 01:57:45 | Calculating Cost |
| ١٨ | 02:03:56 | Tiktoken |
| ١٩ | 02:10:45 | Using Any Model's Tokenizer |
| ٢٠ | 02:19:49 | Streaming |
| ٢١ | 02:30:31 | Context Window Management: The Sliding Window Strategy |
| ٢٢ | 02:44:06 | Summarizing Conversation History |
| ٢٣ | 02:55:53 | Sentiment Analysis |
| ٢٤ | 03:03:39 | Prompt Engineering |
| ٢٥ | 03:10:23 | Natural Language Inference (NLI) |
| ٢٦ | 03:18:52 | BERT Model |
| ٢٧ | 03:25:10 | Using Pipeline to Run a Model |
| ٢٨ | 03:32:48 | What Are Embeddings? |
| ٢٩ | 03:40:43 | All-MiniLM-L6-v2 |
| ٣٠ | 03:42:40 | Using Sentence Transformers Models |
| ٣١ | 03:47:02 | Semantic Search |
| ٣٢ | 03:58:35 | Retrieval-Augmented Generation (RAG) |
| ٣٣ | 04:08:10 | The Retrieval Component |
| ٣٤ | 04:16:27 | Preparing the Knowledge Base |
| ٣٥ | 04:27:46 | Data Chunking |
| ٣٦ | 04:38:30 | Converting Chunks into Embeddings |
| ٣٧ | 04:46:09 | Using the Chroma Vector Database |
| ٣٨ | 04:59:29 | Generating IDs for Chunks |
| ٣٩ | 05:04:21 | Retrieving Chunks from the Vector Database |
| ٤٠ | 05:13:34 | Generation |
| ٤١ | 05:26:02 | What Is an AI Agent? |
| ٤٢ | 05:35:59 | Using the LangChain Wrapper |
| ٤٣ | 05:42:04 | Adding a Conversation Loop |
| ٤٤ | 05:48:24 | Building an Agent with create_agent Function |
| ٤٥ | 06:00:28 | Three Approaches to Building an Agent |
| ٤٦ | 06:04:37 | Building a Web Search Agent |
| ٤٧ | 06:11:20 | The MCP Protocol |
| ٤٨ | 06:18:43 | Dynamic Prompts |
| ٤٩ | 06:21:52 | The PromptTemplate Class |
| ٥٠ | 06:26:28 | The ChatPromptTemplate Class |
| ٥١ | 06:35:15 | The MessagesPlaceholder Class |
| ٥٢ | 06:39:55 | Generating Structured Output |
| ٥٣ | 06:50:36 | Extracting Information with Structured Output |
| ٥٤ | 06:55:55 | Checkpointers |
| ٥٥ | 07:00:27 | Using InMemorySaver |
| ٥٦ | 07:06:28 | Switching Between Conversations |
| ٥٧ | 07:10:24 | Using PostgresSaver |
| ٥٨ | 07:18:18 | Reading Messages from the Database |
| ٥٩ | 07:22:32 | What Are Middlewares? |
| ٦٠ | 07:30:25 | Summarization Middleware |
| ٦١ | 07:35:03 | What Is LangGraph? |
| ٦٢ | 07:48:15 | Conditional Edges |
| ٦٣ | 07:55:42 | Automated Article Writing and Revision System |
| ٦٤ | 08:16:00 | Multi-Agent Systems |
| ٦٥ | 08:21:31 | The Supervisor Approach |

</details>

---

## الأدوات اللي الكورس بيستخدمها

| الطبقة | الأداة | فين في الكورس |
|---|---|---|
| المزوّد | Groq (موديل gpt-oss 20B) | 00:36 |
| SDK | مكتبة OpenAI موجّهة لـ Groq | 00:41 |
| التوكنز | tiktoken + tokenizer الموديل | 02:03 |
| موديلات محلية | Hugging Face Transformers (BERT) + pipeline | 03:18 |
| Embeddings | sentence-transformers · all-MiniLM-L6-v2 | 03:40 |
| قاعدة ڤيكتور | Chroma | 04:46 |
| وكيل + قوالب | LangChain (`create_agent`، PromptTemplate، Pydantic) | 05:48 |
| بحث ويب | Tavily | 06:04 |
| بروتوكول أدوات | MCP | 06:11 |
| ذاكرة | LangGraph checkpointers (InMemory / Postgres) | 06:55 |
| تنسيق | LangGraph (nodes / edges / state) | 07:35 |
| إعداد البيئة | pipenv + python-dotenv | 00:04 |

---

## أرقام وإعدادات تخص اللي هيقلّد الكود

- **موديل الكورس:** gpt-oss 20B على Groq.
- **الـ PDF:** ٢٥ صفحة → ٢٥ document → **١٨٣ قطعة** بعد التقطيع.
- **التقطيع:** chunk size ١١٠ توكن، overlap ١٠ توكن.
- **التوليد في RAG:** `temperature = 0.7`.
- **التكلفة:** الأسعار **وهمية** (٥ سنت لكل مليون) — الكود صح والأرقام لأ.
- **المقال:** درجة قبول أكبر من ٩ + شرط توقف، وموديل واحد للكتابة والمراجعة (وبيقول إن الأحسن موديلين).

---

## نقدي — اللي أنا شايفه (رأيي مش كلام الفيديو)

**١. حساب التكلفة بأرقام وهمية.** الدرس اللي بيتكلم عن التكلفة (1:57) بيستخدم ٥ سنت لكل مليون توكن ويقولها صريح إنها «made up». المشكلة إن الدرس ده هو الوحيد اللي بيتكلم عن الفلوس، وأي حد هياخد الكود هيفتكر إنه بيحسب تكلفة حقيقية. المفروض يتقال بوضوح: هات السعر من صفحة المزوّد، وحطه في متغير في `.env`.

**٢. `temperature = 0.7` في RAG.** الغرض من RAG إن الإجابة تيجي من الدوكمنتس، وده بالضبط المكان اللي التنويع فيه ضرر. العُرف في أنظمة الاسترجاع إن الحرارة تبقى قريبة من الصفر (٠ لـ ٠.٢)، والكورس نفسه بيتكلم عن الـ hallucination في 04:02. الرقم ده مش غلط في حد ذاته، بس بيبعت إشارة عكسية للمبتدئ.

**٣. الـ prompt مبيشترطش رفض الإجابة.** اللي ظاهر في الشرح إن السياق بيتحقن في الـ system prompt والسؤال بيتبعت بعده. اللي مش موجود في الشرح قاعدة صريحة من نوع «لو الإجابة مش في السياق، قول إنك مش لاقيها». من غير القاعدة دي، الموديل بيكمّل من معرفته العامة، وساعتها الـ RAG بيبقى ديكور.

**٤. ١١٠ توكن للقطعة صغير.** ده تقطيع بحجم سطرين تلاتة. النتيجة إن القطعة بتبقى ناقصة السياق اللي حواليها، والاسترجاع بيرجع جمل مقطوعة. الرقم ده اختيار تعليمي (بيخلي الطباعة والفحص سهلين)، بس في مشروع حقيقي التقطيع المعتاد أطول من كده بكتير، وبيتظبط بالتجربة مش برقم ثابت.

**٥. التشابه: كوساين في الشرح، ومن غير تحديد في التخزين.** الكورس بيشرح `cosine_similarity` وهو بيعمل البحث الدلالي، لكن لما بيخزن في Chroma مش بيقول تحدد مسافة الكولكشن. Chroma افتراضيًا بيقيس L2، وده مش نفس ترتيب الكوساين إلا لو الڤيكتورز متطبعّة (normalized). ممكن تكون النتيجة قريبة عمليًا، بس القارئ مش هياخد باله إن ده قرار لازم ياخده بنفسه.

**٦. مفيش تقييم ولا اختبارات ولا مراقبة.** الكورس بيقول إن ده مهم (في 04:06 و04:08) وبعدها بيقول إنه هيكتفي بالفحص اليدوي. مفيش مجموعة حالات، مفيش قياس لدقة الاسترجاع، مفيش tracing. في كورس ٨ ساعات ونص، ده أهم فرق بين «شغال على جهازي» و«ينفع أسلّمه».

**٧. مفيش حماية ولا كلام عن الـ prompt injection.** وكيل بيستخدم Tavily وأدوات بيقرا نص من برّه، ومفيش ولا فصل عن إن النص اللي راجع من أداة ممكن يحتوي تعليمات. ريبو الملاحظات ده عنده محور كامل للحماية ([فيديو ٩](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) و[فيديو ١٦](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md))، فالكورس ده ناقصه الجزء ده تمامًا.

**٨. مزوّد واحد وموديل واحد في كل الكود.** مفهوم، لأن الكورس عايز طبقة مجانية للجميع. بس النتيجة إن كود «تبديل المزوّد» مش موجود، مع إن ده أول حاجة بتتقفل في مشروع حقيقي. [فيديو ٢](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) عندنا بيعتبر طبقة الموديل مكوّن مستقل — الكورس ده بيربطها في كل ملف.

**٩. «You are now an AI engineer» مبالغة.** الجملة دي في آخر دقيقة. اللي اتعمل فعلاً أساس قوي ومترابط، لكنه أساس: من غير تقييم، ولا نشر، ولا تعامل مع حدود المعدل وإعادة المحاولة، ولا أمان، ولا تكلفة حقيقية على نطاق.

**١٠. نسخة المكتبات جديدة، والكود القديم على النت مش هيطابق.** `create_agent` والـ middleware دي واجهات LangChain الجديدة. أي حد هيقلّد أمثلة قديمة من المدونات هيلاقي أسماء مختلفة ويرجع للفيديو. ده مش عيب في الكورس، بس لازم يتقال.

---

## اللي الكورس ما غطّاهوش (خد بالك منه وإنت بتتعلم)

- **التقييم:** مجموعة حالات + مقياس نجاح لكل رد. ذُكر نظريًا (MRR / HitRate) وما اتطبقش.
- **المراقبة:** tracing لكل خطوة، توكنز وتكلفة لكل محادثة.
- **الأمان:** حدود على الأدوات، موافقة بشرية قبل أي أكشن، والحماية من تعليمات جوه نص خارجي.
- **البرودكشن:** retries، حدود المعدل، مزوّد بديل، ونشر.
- **RAG المتقدم:** إعادة الترتيب (re-ranking)، البحث الهجين، والتعامل مع PDF مسح ضوئي (اللي محتاج OCR).
- **الستريمنج مع الأدوات:** الستريمنج اتشرح في الشات بوت، مش في الوكيل.

---

## تبدأ إزاي لو عندك وقت محدود

| الوقت | ابدأ من | سيب إيه |
|---|---|---|
| ساعتين | 00:00 → 01:32 (بيئة + أول شات + باراميترز + توكنز) | الباقي |
| ٤ ساعات | + الكوكب ٣ و٤ (embeddings وRAG كامل) | الوكلاء |
| الكورس كله | بالترتيب، والكوكب ١ مش سكيب | — |

ولو إنت جاي من ريبو الملاحظات ده: الكورس ده بيغطي نفس أرضية [المحور الأول والتاني](../../topics/01-مفاهيم-اساسية.md) وبيزود عليها RAG وLangGraph بالتفصيل. الحماية والبرودكشن موجودين عندنا مش عنده.

---

## أهم حاجة تاخدها من الفيديو

**الترتيب اللي بيمشي عليه الكورس هو الدرس الحقيقي:** موديل عريان → توكنز وتكلفة → تصنيف → embeddings → استرجاع → وكيل → مخرجات منظمة → ذاكرة → تنسيق → وكلاء متعددين. كل خطوة بتحل مشكلة الخطوة اللي قبلها، ومفيش حاجة بتتشرح قبل ما يبقى ليها سبب. لو حفظت الترتيب ده، تقدر تتعلم أي أداة جديدة في المكان الصح منه.

---

## مترابط مع

- **[كورس ٢ — AI Agents من الصفر](../course-02-sarah-ghanem-ai-agents-from-scratch/README.md):** الأساس النظري (سبع مكونات، guardrails، جاهزية البرودكشن) اللي الكورس ده مش بيغطيه — اقراه قبله أو بعده على طول.
- **[كورس ٦ — AI Engineering (Tech With Mala)](../course-06-ai-engineering-full-course/README.md):** نفس الأرضية بترتيب أنضف وتفصيل أكتر في التقطيع وCrewAI وHugging Face.
- **[كورس ٤ — Agentic AI (Asadullah AI)](../course-04-asadullah-agentic-ai-12h/README.md):** تعميق LangGraph والذاكرة والموافقة البشرية اللي هنا اتعرضت بسرعة.
- **[خريطة المعرفة](../../knowledge-map/README.md):** مواضع مواضيع الكورس ده الـ١١ في الخريطة، وكل مفهوم ظهر فين تاني وأنهي نسخة أكمل — في [كتالوج المفاهيم](../../knowledge-map/concepts.md).

---

*المصدر: التفريغ الكامل لفيديو «AI Engineering Full Course | 8+ Hours | LLMs, RAG, LangChain, LangGraph, AI Agents» من قناة neonlearn — https://youtu.be/WIW5hN-hApQ. التوقيتات من قائمة الفصول في وصف الفيديو. الشرح والصياغة والنقد من إعداد أحمد عبدالله.*

<!-- link-topics:start -->

---

## ربط مواضيع الملف ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

الملف ده فيه ١١ موضوع (أقسام في نفس الملف)، وده ربط كل واحد فيهم باللي قبله واللي بيفتحه ونفس مفاهيمه في كورسات تانية:

### الكوكب ٠: البداية وبيئة العمل — 00:00 – 13:35

- **نفس المفاهيم في كورسات تانية:** **بيئة العمل والمفاتيح:** [تجهيز بيئة التطوير بـPython](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) (كورس ٢) · [تثبيت المكتبات المطلوبة](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/04-تثبيت-المكتبات.md) (كورس ٢) · [مفتاح OpenAI API وتخزينه بأمان](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) (كورس ٢) · **Python للـAI:** [Python للـAI](../course-07-simplilearn-agentic-ai/topics/15-python-لل-ai.md) (كورس ٧) · [تجهيز بيئة التطوير بـPython](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) (كورس ٢) · [بناء أول وكيل بـPython وOpenAI](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) (كورس ٢)

### الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج) — 13:35 – 2:55:53

- **قبله — راجع/اقرا الأول:** [من AI للـGenerative AI](../course-06-ai-engineering-full-course/topics/01-من-ai-لل-generative-ai.md) (كورس ٦) · [تجهيز بيئة التطوير بـPython](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) (كورس ٢) · [JSON](../course-03-mayank-agentic-ai-2027/topics/08-json.md) (كورس ٣) · [السلاسل (Chains)](../course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) (كورس ٦) · [الوكلاء في LangChain: create_agent](../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:** **التوكنة ونافذة السياق:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [جوه الـTransformer: التوكنة والإمبيدنج والـAttention](../course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) (كورس ٦) · [الـDecoder: التوليد كلمة كلمة](../course-06-ai-engineering-full-course/topics/03-ال-decoder-والتوليد.md) (كورس ٦) · [LangChain وRAG](../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · **الـLLM كتوقّع للكلمة وحدوده:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [الأساسيات: مكونات الوكيل](../course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) (كورس ١٠) · **ذاكرة LangChain:** [الذاكرة في LangChain](../course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) (كورس ٦) · [LangChain: القوالب والسلاسل والذاكرة](../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧) · **الستريمنج ومعالجة الأخطاء:** [الستريمنج والـSubgraph](../course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) (كورس ٤) · [جاهز للبرودكشن: الاسترجاع من الأخطاء](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) (كورس ٢) · [الستريمنج والذاكرة والأخطاء](../course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) (كورس ٤) · **APIs وأكواد الحالة والتكلفة:** [APIs: تشبيه المطعم](../course-03-mayank-agentic-ai-2027/topics/09-apis-تشبيه-المطعم.md) (كورس ٣) · [مفتاح OpenAI API وتخزينه بأمان](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) (كورس ٢) · [مفاتيح API وأكواد الحالة والتكلفة](../course-03-mayank-agentic-ai-2027/topics/10-مفاتيح-API-وأكواد-الحالة-والتكلفة.md) (كورس ٣) · [curl وPostman ومشروع الأخبار](../course-03-mayank-agentic-ai-2027/topics/11-curl-وpostman-ومشروع-الأخبار.md) (كورس ٣)

### الكوكب ٢: التصنيف (تحليل المشاعر، هندسة البرومبت، NLI، BERT، pipeline) — 2:55:53 – 3:32:48

- **قبله — راجع/اقرا الأول:** [Python للـAI](../course-07-simplilearn-agentic-ai/topics/15-python-لل-ai.md) (كورس ٧) · [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧)
- **نفس المفاهيم في كورسات تانية:** **معالجة اللغة الطبيعية:** [معالجة اللغة الطبيعية](../course-07-simplilearn-agentic-ai/topics/20-معالجة-اللغة-الطبيعية.md) (كورس ٧) · **هندسة البرومبت:** [هندسة الـPrompt: خمس تقنيات](../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [التحكم في التصرف بالـinstructions](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) (كورس ٢) · [هندسة البرومبت وهندسة السياق](../course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) (كورس ٧) · [الذكاء التوليدي وهندسة البرومبت (موسّعة)](../course-07-simplilearn-agentic-ai/topics/21-الذكاء-التوليدي-وهندسة-البرومبت.md) (كورس ٧) · و١ تانيين في [كتالوج المفاهيم](../../knowledge-map/concepts.md)

### الكوكب ٣: الـEmbeddings والبحث الدلالي — 3:32:48 – 3:58:35

- **قبله — راجع/اقرا الأول:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧)
- **نفس المفاهيم في كورسات تانية:** **التضمينات:** [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [جوه الـTransformer: التوكنة والإمبيدنج والـAttention](../course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) (كورس ٦) · [التضمينات وقواعد المتجهات](../course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) (كورس ٧) · [LangChain وRAG وLlamaIndex (موسّعة)](../course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) (كورس ٧)

### الكوكب ٤: RAG (الاسترجاع، التقطيع، Chroma، التوليد) — 3:58:35 – 5:26:02

- **قبله — راجع/اقرا الأول:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [هندسة الـPrompt: خمس تقنيات](../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [السلاسل (Chains)](../course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) (كورس ٦) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:** **ليه RAG:** [LangChain وRAG](../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [إضافة قاعدة معرفة للوكيل](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [الأدوات في LangChain وإيه هو RAG](../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤) · [RAG وLlamaIndex](../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧) · **التقطيع (chunking):** [قواعد المتجهات وطرق التقطيع](../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [RAG وLlamaIndex](../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧) · **قواعد المتجهات:** [قواعد المتجهات وطرق التقطيع](../course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) (كورس ٦) · [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [التضمينات وقواعد المتجهات](../course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) (كورس ٧) · [LangChain وRAG وLlamaIndex (موسّعة)](../course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) (كورس ٧) · **خط RAG الكامل:** [تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور](../course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) (كورس ٤) · [إضافة قاعدة معرفة للوكيل](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · [RAG](../course-03-mayank-agentic-ai-2027/topics/14-rag.md) (كورس ٣) · [سلسلة RAG وretriever وLCEL](../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤) · و٣ تانيين في [كتالوج المفاهيم](../../knowledge-map/concepts.md)

### الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP) — 5:26:02 – 6:18:43

- **قبله — راجع/اقرا الأول:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [LangChain وRAG](../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [السلاسل (Chains)](../course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) (كورس ٦)
- **نفس المفاهيم في كورسات تانية:** **تشريح الوكيل:** [مقدمة الكورس وما هو Agentic AI](../course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) (كورس ٤) · [يعني إيه AI Agent؟](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) (كورس ٢) · [٧ مكونات أساسية لتصميم AI Agent](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) (كورس ٢) · [وكيل مبيعات على n8n من الصفر](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) (كورس ٢) · و٩ تانيين في [كتالوج المفاهيم](../../knowledge-map/concepts.md) · **create_agent والـharness:** [الوكلاء في LangChain: create_agent](../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤) · [بناء أول وكيل بـPython وOpenAI](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) (كورس ٢) · [من API call لوكيل](../course-03-mayank-agentic-ai-2027/topics/12-من-api-call-لوكيل.md) (كورس ٣) · [Skills وأول وكيل](../course-03-mayank-agentic-ai-2027/topics/15-skills-وأول-وكيل.md) (كورس ٣) · **الأدوات (tools):** [الأدوات في LangChain وإيه هو RAG](../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤) · [إضافة أدوات للوكيل](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) (كورس ٢) · [أدوات في n8n (أسعار، بيانات، APIs)](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) (كورس ٢) · [خريطة الأدوات وكلود](../course-03-mayank-agentic-ai-2027/topics/04-خريطة-الأدوات-وكلود.md) (كورس ٣) · و٥ تانيين في [كتالوج المفاهيم](../../knowledge-map/concepts.md) · **MCP:** [MCP](../course-04-asadullah-agentic-ai-12h/topics/13-mcp.md) (كورس ٤) · [MCP](../course-03-mayank-agentic-ai-2027/topics/13-mcp.md) (كورس ٣) · [الأطر وMCP والأنظمة متعددة الوكلاء](../course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) (كورس ٧)

### الكوكب ٦: القوالب والمخرجات المنظمة — 6:18:43 – 6:55:55

- **قبله — راجع/اقرا الأول:** [هندسة الـPrompt: خمس تقنيات](../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦)
- **نفس المفاهيم في كورسات تانية:** **قوالب البرومبت:** [هندسة الـPrompt: خمس تقنيات](../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [سلسلة RAG وretriever وLCEL](../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤) · [LangChain: القوالب والسلاسل والذاكرة](../course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) (كورس ٧)

### الكوكب ٧: الذاكرة (checkpointers وPostgresSaver) — 6:55:55 – 7:22:32

- **قبله — راجع/اقرا الأول:** [الذاكرة في LangChain](../course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) (كورس ٦) · [الوكلاء في LangChain: create_agent](../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤) · [أول graph: الحالة والتوجيه الشرطي](../course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:** **الذاكرة في أنظمة الوكلاء:** [الذاكرة في LangGraph: checkpointer وstore](../course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) (كورس ٤) · [الذاكرة والوكيل النهائي](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) (كورس ٢) · [الستريمنج والذاكرة والأخطاء](../course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) (كورس ٤) · [الذاكرة قصيرة وطويلة المدى (Postgres/Supabase)](../course-04-asadullah-agentic-ai-12h/topics/11-الذاكرة-قصيرة-وطويلة-المدى.md) (كورس ٤) · و٤ تانيين في [كتالوج المفاهيم](../../knowledge-map/concepts.md) · **الـCheckpointing وtime travel:** [الذاكرة في LangGraph: checkpointer وstore](../course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) (كورس ٤) · [interrupt وresume](../course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) (كورس ٤) · [Time Travel وفحص الحالة](../course-04-asadullah-agentic-ai-12h/topics/20-time-travel-وفحص-الحالة.md) (كورس ٤)

### الكوكب ٨: الـMiddleware — 7:22:32 – 7:35:03

- **قبله — راجع/اقرا الأول:** [الوكلاء في LangChain: create_agent](../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:** **الـMiddleware:** [الـMiddleware](../course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) (كورس ٤)

### الكوكب ٩: LangGraph (الحالة والتوجيه الشرطي) — 7:35:03 – 8:16:00

- **قبله — راجع/اقرا الأول:** [الوكلاء في LangChain: create_agent](../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:** **ليه graph + state:** [LangGraph: إيه هو وليه](../course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) (كورس ٤) · [أول graph: الحالة والتوجيه الشرطي](../course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) (كورس ٤) · [خدمة الوكيل ومعمارية LangGraph](../course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) (كورس ٩) · **الحالة والـreducers والتوجيه الشرطي:** [أول graph: الحالة والتوجيه الشرطي](../course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) (كورس ٤) · [تنفيذ الـGraph والراوتر والموديلات](../course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) (كورس ٩)

### الكوكب ١٠: الوكلاء المتعددين والمشرف — 8:16:00 – النهاية

- **قبله — راجع/اقرا الأول:** [أول graph: الحالة والتوجيه الشرطي](../course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) (كورس ٤) · [ReAct وPlanner-Executor](../course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:** **Supervisor (تعدد وكلاء):** [نظام دعم عملاء متعدد الوكلاء بمشرف](../course-04-asadullah-agentic-ai-12h/topics/25-نظام-متعدد-الوكلاء-بمشرف.md) (كورس ٤) · [وكلاء متعددين وتواصلهم](../course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) (كورس ٢) · [أنظمة متعددة الوكلاء](../course-03-mayank-agentic-ai-2027/topics/16-أنظمة-متعددة-الوكلاء.md) (كورس ٣) · [الأطر وMCP والأنظمة متعددة الوكلاء](../course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) (كورس ٧) · و٢ تانيين في [كتالوج المفاهيم](../../knowledge-map/concepts.md)

<!-- link-topics:end -->

</div>
