<div dir="rtl" align="right">

# كتالوج المفاهيم — ٧٢ مفهومًا في تسعة كورسات
**إيه ده:** كل مفهوم اتشرح في الكورسات التسعة، وكل مكان ظهر فيه، وأنهي نسخة أعمق.

**إزاي تقراه:** لو بتدور على موضوع، اقرا صفه في الفهرس اللي تحت. لو بتخطط تتعلم، امشي على `learning-path.md` — ده مرتّب بالمتطلبات مش بالأبجدية.

**مصدر الملف:** مولّد من `map.json` بالسكريبت `build.py`. أي تصحيح يتعمل في البيانات هناك ويتولّد من جديد.


## فهرس المجالات

| المجال | المفاهيم |
|---|---|
| **أساسيات** | K01 · K02 · K03 · K04 · K05 · K06 · K07 · K08 · K09 · K10 · K11 · K12 · K68 · K69 · K70 · K71 |
| **برومبت وسياق** | K13 · K14 · K15 · K67 |
| **استرجاع** | K16 · K17 · K18 · K19 · K20 · K21 · K22 · K23 |
| **LangChain** | K24 · K25 · K26 · K27 · K28 · K29 · K72 |
| **تحكم وأمان** | K30 · K31 · K32 · K33 · K34 |
| **LangGraph** | K35 · K36 · K37 · K38 · K39 · K40 · K41 · K42 |
| **أنماط الوكلاء** | K43 · K44 · K45 · K46 · K47 · K48 · K49 · K50 · K51 · K52 · K53 |
| **تقييم ومراقبة** | K54 · K55 · K56 · K57 |
| **هندسة ومنتج** | K58 · K59 · K60 · K61 · K62 · K63 |
| **بيع** | K64 · K65 · K66 |

---

## أساسيات

### K01 — خريطة AI/ML/DL/GenAI

**AI vs ML vs DL vs GenAI** · `K01`

**التعريف:** الترتيب اللي بيمنع اللخبطة: AI أوسع حاجة، جواه ML، جواه DL، وجواه GenAI.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C02-18](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) | فيديو ١٨ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-01](../courses/course-03-mayank-agentic-ai-2027/topics/01-مقدمة-الكورس.md) | 00:00:00 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C03-02](../courses/course-03-mayank-agentic-ai-2027/topics/02-الأتمتة-وAI-automation-وagents.md) | 00:04:32 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C06-01](../courses/course-06-ai-engineering-full-course/topics/01-من-ai-لل-generative-ai.md) | 00:00 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-01](../courses/course-07-simplilearn-agentic-ai/topics/01-المقدمة-وأساسيات-ai.md) | 00:00 – 02:00 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-14](../courses/course-07-simplilearn-agentic-ai/topics/14-أساسيات-هندسة-الai.md) | 00:00 – 01:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-01](../courses/course-06-ai-engineering-full-course/topics/01-من-ai-لل-generative-ai.md) — من AI للـGenerative AI (الموضع 00:00)

**الفرق بين التغطيات:** كورس ٦-٠١ أعمق شرحًا (تعريف كل طبقة وأمثلة). كورس ٧ بيدخل من زاوية القيمة ('يحوّل شغل فوضوي لشغل منظم') في ٠١ وكرّرها في ١٤، وكورس ٧-١٨ و٧-١٩ بيكمّلوا الطبقات اللي تحت (ML وDL).

**قبلها:** مفيش

**بتفتح:** K02 الـTransformer والـAttention · K03 التوكنة ونافذة السياق · K05 الـFoundation Models واختيار الموديل

**المرحلة:** ٠

### K02 — الـTransformer والـAttention

**Transformer & attention** · `K02`

**التعريف:** الـtransformer بيحوّل الجملة لتوكنز، يدّي كل توكن embedding، يضيف مكانه، ويحسب علاقة كل كلمة بكل كلمة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) | 17:00 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C06-03](../courses/course-06-ai-engineering-full-course/topics/03-ال-decoder-والتوليد.md) | 44:00 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C07-19](../courses/course-07-simplilearn-agentic-ai/topics/19-التعلّم-العميق-و-pytorch.md) | 12:00 – 15:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) — جوه الـTransformer: التوكنة والإمبيدنج والـAttention (الموضع 17:00)

**الفرق بين التغطيات:** كورس ٦ هو الوحيد اللي فكّك الـtransformer بالكامل في موضوعين (٠٢ و٠٣: tokenization، positional encoding، attention، encoder/decoder، masking). كورس ٧-١٩ بيشرح الشبكة العصبية والتدريب بس، مش الـtransformer نفسه.

**قبلها:** K01 خريطة AI/ML/DL/GenAI

**بتفتح:** K09 التعلّم العميق وPyTorch

**المرحلة:** ١

### K03 — التوكنة ونافذة السياق

**Tokens & context window** · `K03`

**التعريف:** الموديل بيشوف توكنز مش كلام، وليه حد أقصى — وده أصل الحاجة للتقطيع وللذاكرة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) | 13:35 – 2:55:53 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) | 17:00 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C06-03](../courses/course-06-ai-engineering-full-course/topics/03-ال-decoder-والتوليد.md) | 44:00 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | 1:56 – 3:19 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C07-02](../courses/course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) | 02:00 – 02:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-02](../courses/course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) — الـLLM: توقّع الكلمة والتوكنز ونافذة السياق (الموضع 02:00 – 02:40)

**الفرق بين التغطيات:** كورس ٧-٠٢ أوضح شرح للفكرة في صفحة واحدة. كورس ٦-٠٢ فيه تفصيل التوكنة والإمبيدنج ميكانيكيًا، وكورس ٦-٠٥ بيربطها عمليًا بالـcontext window. التلاتة بيكمّلوا بعض.

**قبلها:** K01 خريطة AI/ML/DL/GenAI

**بتفتح:** K04 الـLLM كتوقّع للكلمة وحدوده · K16 ليه RAG · K17 التضمينات · K26 ذاكرة LangChain · K72 الشات بوت من الصفر

**المرحلة:** ٠

### K04 — الـLLM كتوقّع للكلمة وحدوده

**Next-token prediction & limits** · `K04`

**التعريف:** الموديل بيتوقّع الكلمة اللي بعدها؛ الهلوسة والذاكرة والحدود كلها بتتفرّع من الحقيقة دي.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) | 13:35 – 2:55:53 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C07-02](../courses/course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) | 02:00 – 02:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |
| [C10-09](../courses/course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) | 00:00 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C07-02](../courses/course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) — الـLLM: توقّع الكلمة والتوكنز ونافذة السياق (الموضع 02:00 – 02:40)

**الفرق بين التغطيات:** كورس ٧-٠٢ الأساس النظري؛ كورس ٧-٠٨ بيحوّله لمشكلة حكم ('controlled autonomy' والهلوسة كخطر)؛ كورس ١٠-٠٩ بيشرحه للمبتدئ بتشبيه 'المخ'. مفيش تعارض.

**قبلها:** K03 التوكنة ونافذة السياق

**بتفتح:** K13 هندسة البرومبت · K16 ليه RAG · K27 الأدوات (tools) · K43 تشريح الوكيل · K72 الشات بوت من الصفر

**المرحلة:** ٠

### K05 — الـFoundation Models واختيار الموديل

**Foundation models & model choice** · `K05`

**التعريف:** موديل ضخم متدرّب على بيانات عامة تبنى عليه بدل ما تبني من الصفر، وليه معايير اختيار.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-02](../courses/course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) | 00:30:30 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C06-04](../courses/course-06-ai-engineering-full-course/topics/04-ال-foundation-models-واختيار-الموديل.md) | 69:00 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |

**النسخة الأكمل:** [C06-04](../courses/course-06-ai-engineering-full-course/topics/04-ال-foundation-models-واختيار-الموديل.md) — الـFoundation Models واختيار الموديل (الموضع 69:00)

**الفرق بين التغطيات:** كورس ٦-٠٤ أوسع (أنواع، أرقام، معايير، أخلاق). كورس ٤-٠٢ بيدخل نفس الموضوع بزاوية 'إزاي تختار الموديل قبل أي كود' وبيعدّد مزوّدين وحدود مجانية — أعملي وأقصر.

**قبلها:** K01 خريطة AI/ML/DL/GenAI

**بتفتح:** K24 LangChain: إيه وليه · K71 موديلات مفتوحة vs مغلقة

**المرحلة:** ١

### K06 — Python للـAI

**Python for AI** · `K06`

**التعريف:** أنواع البيانات والدوال والعودية والعمليات — الأساس اللي كل كود AI بعده بيفترضه.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-01](../courses/course-01-neonlearn-ai-engineering/README.md) | 00:00 – 13:35 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-03](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) | فيديو ٣ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-06](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) | فيديو ٦ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C07-15](../courses/course-07-simplilearn-agentic-ai/topics/15-python-لل-ai.md) | 01:00 – 05:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-15](../courses/course-07-simplilearn-agentic-ai/topics/15-python-لل-ai.md) — Python للـAI (الموضع 01:00 – 05:00 (فيديو ٢))

**الفرق بين التغطيات:** موضوع واحد بس في المجموعة كلها (كورس ٧-١٥، ٤ ساعات). كورسات ٤ و٦ و٩ كلها بتفترضه من غير ما تشرحه.

**قبلها:** مفيش

**بتفتح:** K07 رياضيات وإحصاء وتحليل بيانات · K10 معالجة اللغة الطبيعية · K58 من السكربت للنشر

**المرحلة:** ٠

### K07 — رياضيات وإحصاء وتحليل بيانات

**Math, stats & pandas** · `K07`

**التعريف:** متجهات ومصفوفات للعمليات، احتمالات واختبار فرضيات، وPandas لتحليل البيانات.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C07-16](../courses/course-07-simplilearn-agentic-ai/topics/16-رياضيات-وإحصاء.md) | 05:00 – 07:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |
| [C07-17](../courses/course-07-simplilearn-agentic-ai/topics/17-pandas-وتحليل-البيانات.md) | 07:00 – 09:30 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C07-16](../courses/course-07-simplilearn-agentic-ai/topics/16-رياضيات-وإحصاء.md) — الرياضيات والإحصاء (الموضع 05:00 – 07:00 (فيديو ٢))

**الفرق بين التغطيات:** موضوعين في كورس ٧ (١٦ رياضيات/إحصاء، ١٧ Pandas). مفيش كورس تاني في المجموعة بيغطيهم، وأي شغل ML/DL بيفترضهم.

**قبلها:** K06 Python للـAI

**بتفتح:** K08 تعلّم الآلة التقليدي وتقييمه · K09 التعلّم العميق وPyTorch

**المرحلة:** ١٣

### K08 — تعلّم الآلة التقليدي وتقييمه

**Classical ML & evaluation** · `K08`

**التعريف:** الفرق بين الإشراف وعدمه، وإزاي تعرف إن موديلك شغال بمصفوفة الالتباس مش بالإحساس.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C07-18](../courses/course-07-simplilearn-agentic-ai/topics/18-تعلّم-الآلة.md) | 09:30 – 12:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-18](../courses/course-07-simplilearn-agentic-ai/topics/18-تعلّم-الآلة.md) — تعلّم الآلة: المفاهيم والتقييم (الموضع 09:30 – 12:00 (فيديو ٢))

**الفرق بين التغطيات:** موجود في كورس ٧-١٨ بس. مهم كأصل فكرة 'التقييم' اللي بترجع في كورس ٨ بشكل مختلف (تقييم وكلاء مش موديلات).

**قبلها:** K07 رياضيات وإحصاء وتحليل بيانات

**بتفتح:** مفيش

**المرحلة:** ١٣

### K09 — التعلّم العميق وPyTorch

**Deep learning & PyTorch** · `K09`

**التعريف:** شبكة عصبية بتتدرب بحلقة واضحة: forward → loss → backprop → تحديث الأوزان.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C07-19](../courses/course-07-simplilearn-agentic-ai/topics/19-التعلّم-العميق-و-pytorch.md) | 12:00 – 15:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-19](../courses/course-07-simplilearn-agentic-ai/topics/19-التعلّم-العميق-و-pytorch.md) — التعلّم العميق وPyTorch (الموضع 12:00 – 15:00 (فيديو ٢))

**الفرق بين التغطيات:** كورس ٧-١٩ بس. حلقة التدريب دي بتفسّر ليه الموديلات بتتحسّن، وده اللي كورس ٨-٠٢ بيسميه 'الموديل' كقناة تحسين ذاتي.

**قبلها:** K02 الـTransformer والـAttention · K07 رياضيات وإحصاء وتحليل بيانات

**بتفتح:** مفيش

**المرحلة:** ١٣

### K10 — معالجة اللغة الطبيعية

**NLP** · `K10`

**التعريف:** قبل أي موديل: نضّف النص، وبعدها استخدم خطوط جاهزة بدل ما تبني من الصفر.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-03](../courses/course-01-neonlearn-ai-engineering/README.md) | 2:55:53 – 3:32:48 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C07-20](../courses/course-07-simplilearn-agentic-ai/topics/20-معالجة-اللغة-الطبيعية.md) | 15:00 – 17:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-20](../courses/course-07-simplilearn-agentic-ai/topics/20-معالجة-اللغة-الطبيعية.md) — معالجة اللغة الطبيعية (الموضع 15:00 – 17:00 (فيديو ٢))

**الفرق بين التغطيات:** كورس ٧-٢٠ بس، ومستواه مقدمة (تنظيف نص + موديلات جاهزة). كورس ٦-٠٢/٠٣ بيغطي الجزء النظري الأعمق (tokenization/attention) من غير ما يسميه NLP.

**قبلها:** K06 Python للـAI

**بتفتح:** K11 الوسائط المتعددة

**المرحلة:** ١٣

### K11 — الوسائط المتعددة

**Multimodal (image, audio)** · `K11`

**التعريف:** الموديل بقى يشوف ويسمع: وصف صور، إجابة أسئلة عن صور، وتوليد/تحليل صوت.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C06-13](../courses/course-06-ai-engineering-full-course/topics/13-hugging-face.md) | 10:58 – 11:43 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | 30:00 – 35:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) — الوسائط المتعددة والوكلاء وتعددهم (الموضع 30:00 – 35:00 (فيديو ٢))

**الفرق بين التغطيات:** كورس ٧-٢٤ أوسع مفهوميًا (صور وصوت وتوليد)، كورس ٦-١٣ الأنفع عمليًا (مهام Hugging Face بـpipeline)، وكورس ٧-٢٣ بيضيف chat completion للصور.

**قبلها:** K10 معالجة اللغة الطبيعية

**بتفتح:** مفيش

**المرحلة:** ١٣

### K12 — الأخلاق والمسؤولية والخصوصية

**Ethics, responsibility, privacy** · `K12`

**التعريف:** مبادئ واضحة + تنفيذ صارم: وصول على أساس الحاجة، موافقة مستنيرة، وامتثال.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | 09:40 – 12:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-11](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) | 16:20 – 18:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |
| [C07-25](../courses/course-07-simplilearn-agentic-ai/topics/25-الأخلاق-والنشر-والمسار-الوظيفي.md) | 35:00 – 42:52 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C07-11](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) — التقييم والمسؤولية والخصوصية (الموضع 16:20 – 18:20)

**الفرق بين التغطيات:** كورس ٧-١١ أوسع (GDPR/PIPL، NIST، حالات)، كورس ٧-٢٥ بيحوّلها لقواعد نشر ومراجعة، وكورس ٧-٠٨ بيربطها بالاستقلالية ('مين بيراقب ومين بيوافق'). نفس الخط مش تكرار.

**قبلها:** مفيش

**بتفتح:** K30 الـGuardrails

**المرحلة:** ٧

### K68 — بيئة العمل والمفاتيح

**Dev setup & API keys** · `K68`

**التعريف:** بايثون ومكتباته، وبيئة افتراضية، ومفتاح API محفوظ في .env مش في الكود.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-01](../courses/course-01-neonlearn-ai-engineering/README.md) | 00:00 – 13:35 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-03](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) | فيديو ٣ | AI Agents من الصفر — سارة غانم | **النسخة الأكمل** |
| [C02-04](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/04-تثبيت-المكتبات.md) | فيديو ٤ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-05](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) | فيديو ٥ | AI Agents من الصفر — سارة غانم | تغطية إضافية |

**النسخة الأكمل:** [C02-03](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) — تجهيز بيئة التطوير بـPython (الموضع فيديو ٣)

**الفرق بين التغطيات:** كورس ٢-٠٣/٠٤/٠٥ هو التغطية الكاملة (بيئة Python، المكتبات، مفتاح OpenAI وتخزينه). كورس ١-٠١ بيعمل نفس الحاجة في ١٣ دقيقة، وكورس ٧-٠٧ بيشرح ويندوز وPATH بالتفصيل — أنفع لو المشكلة في الجهاز مش في الكود.

**قبلها:** مفيش

**بتفتح:** K70 APIs وأكواد الحالة والتكلفة

**المرحلة:** ٠

### K69 — JSON

**JSON** · `K69`

**التعريف:** الشكل اللي البيانات بتمشي بيه بين الأدوات والـAPIs: مفاتيح وقيم متداخلة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C03-08](../courses/course-03-mayank-agentic-ai-2027/topics/08-json.md) | 03:18:32 | Agentic AI 2027 — Mayank Aggarwal | **النسخة الأكمل** |

**النسخة الأكمل:** [C03-08](../courses/course-03-mayank-agentic-ai-2027/topics/08-json.md) — JSON (الموضع 03:18:32)

**الفرق بين التغطيات:** موضوع واحد في المجموعة كلها (كورس ٣-٠٨). مهم إنه موجود: كل الكورسات التانية بتستخدم JSON في الأدوات والـAPIs من غير ما تشرحه.

**قبلها:** مفيش

**بتفتح:** K70 APIs وأكواد الحالة والتكلفة

**المرحلة:** ٠

### K70 — APIs وأكواد الحالة والتكلفة

**APIs, status codes, cost** · `K70`

**التعريف:** الطلب والرد بين الأنظمة: مفتاح، endpoint، كود حالة، وتكلفة كل نداء.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) | 13:35 – 2:55:53 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-05](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) | فيديو ٥ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-09](../courses/course-03-mayank-agentic-ai-2027/topics/09-apis-تشبيه-المطعم.md) | ~03:51 | Agentic AI 2027 — Mayank Aggarwal | **النسخة الأكمل** |
| [C03-10](../courses/course-03-mayank-agentic-ai-2027/topics/10-مفاتيح-API-وأكواد-الحالة-والتكلفة.md) | 04:24:37 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C03-11](../courses/course-03-mayank-agentic-ai-2027/topics/11-curl-وpostman-ومشروع-الأخبار.md) | 05:07:10 + 05:18:05 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |

**النسخة الأكمل:** [C03-09](../courses/course-03-mayank-agentic-ai-2027/topics/09-apis-تشبيه-المطعم.md) — APIs: تشبيه المطعم (الموضع ~03:51)

**الفرق بين التغطيات:** كورس ٣-٠٩/١٠/١١ أوسع (تشبيه المطعم، المفاتيح، أكواد الحالة، التكلفة، curl وPostman). كورس ٢-٠٥ بيغطي المفتاح بس، وكورس ١-٠٢ بيستخدم API المزوّد عمليًا من غير ما يشرح الـHTTP.

**قبلها:** K68 بيئة العمل والمفاتيح · K69 JSON

**بتفتح:** مفيش

**المرحلة:** ٣

### K71 — موديلات مفتوحة vs مغلقة

**Open vs closed models (Ollama)** · `K71`

**التعريف:** موديل تجاري عبر API مقابل موديل مفتوح تشغّله عندك — والفرق في التكلفة والخصوصية والتحكم.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C03-17](../courses/course-03-mayank-agentic-ai-2027/topics/17-open-vs-closed-وollama.md) | 10:12:39 + 10:31:07 | Agentic AI 2027 — Mayank Aggarwal | **النسخة الأكمل** |

**النسخة الأكمل:** [C03-17](../courses/course-03-mayank-agentic-ai-2027/topics/17-open-vs-closed-وollama.md) — Open vs Closed وOllama (الموضع 10:12:39 + 10:31:07)

**الفرق بين التغطيات:** موضوع واحد (كورس ٣-١٧). كورس ٦-٠٤ بيقارن موديلات تجاريًا، وكورس ٤-٠٢ بيسمّي Hugging Face وGroq كخيارات، لكن مفيش شرح تاني لـopen vs closed ولا لتشغيل موديل محلي.

**قبلها:** K05 الـFoundation Models واختيار الموديل

**بتفتح:** مفيش

**المرحلة:** ١

## برومبت وسياق

### K13 — هندسة البرومبت

**Prompt engineering** · `K13`

**التعريف:** نفس الموديل بيدي نتايج مختلفة حسب طريقة السؤال: دور ومهمة وسياق وأمثلة وقيود على الشكل.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-03](../courses/course-01-neonlearn-ai-engineering/README.md) | 2:55:53 – 3:32:48 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-12](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) | فيديو ١٢ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C06-07](../courses/course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) | 4:20 – 5:18 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-03](../courses/course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) | 02:40 – 03:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-21](../courses/course-07-simplilearn-agentic-ai/topics/21-الذكاء-التوليدي-وهندسة-البرومبت.md) | 17:00 – 22:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C10-09](../courses/course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) | 00:00 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C06-07](../courses/course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) — هندسة الـPrompt: خمس تقنيات (الموضع 4:20 – 5:18)

**الفرق بين التغطيات:** كورس ٦-٠٧ الوحيد اللي بيدي ٥ تقنيات بكودها (basic، role-task-context، few-shot، CoT، constrained output). كورس ٧-٠٣ أعمق في 'ليه' والأخطاء الشائعة، ٧-٢١ نسخة موسّعة سطحيًا، و١٠-٠٩ بيقولها كقاعدة ('لو الوكيل مش بيعمل الصح، السبب تعليماتك').

**قبلها:** K04 الـLLM كتوقّع للكلمة وحدوده

**بتفتح:** K14 هندسة السياق · K15 قوالب البرومبت · K63 منصات بناء الوكلاء

**المرحلة:** ٢

### K14 — هندسة السياق

**Context engineering** · `K14`

**التعريف:** الفرق مش في صياغة السؤال، الفرق في كل حاجة حواليه: بيانات وقواعد وأدوات وذاكرة وأمثلة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-08](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) | 03:10:58 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C04-12](../courses/course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md) | 04:37:55 + 04:49:58 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C07-03](../courses/course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) | 02:40 – 03:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-03](../courses/course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) — هندسة البرومبت وهندسة السياق (الموضع 02:40 – 03:40)

**الفرق بين التغطيات:** كورس ٧-٠٣ فيه أنضف تفريق بين هندسة البرومبت وهندسة السياق (جدول + تشبيه الساندويتش). كورس ٤-١٢ هو التطبيق في الوكيل (ليه الوكلاء بتفشل بسبب السياق)، وكورس ٤-٠٨ بيوري الـmiddleware كأداة لإدارة السياق بالتلخيص.

**قبلها:** K13 هندسة البرومبت

**بتفتح:** K33 الـRuntime وهندسة السياق في الوكيل

**المرحلة:** ٢

### K15 — قوالب البرومبت

**PromptTemplate** · `K15`

**التعريف:** قالب بمتغيرات يتملى وقت التشغيل، بدل ما تلزق النص كل مرة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-07](../courses/course-01-neonlearn-ai-engineering/README.md) | 6:18:43 – 6:55:55 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) | 02:05 – 02:39:31 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C06-07](../courses/course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) | 4:20 – 5:18 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | 03:40 – 04:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-07](../courses/course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) — هندسة الـPrompt: خمس تقنيات (الموضع 4:20 – 5:18)

**الفرق بين التغطيات:** كورس ٦-٠٧ (PromptTemplate + LLMChain في كل ديمو)، كورس ٧-٠٤ (قوالب كجزء من LangChain)، كورس ٤-٠٥ (قالب RAG بمتغيرين + تحذير من الاختراع). نفس الفكرة بمثال مختلف كل مرة.

**قبلها:** K13 هندسة البرومبت

**بتفتح:** K20 خط RAG الكامل · K25 السلاسل وLCEL · K67 المخرجات المنظمة

**المرحلة:** ٢

### K67 — المخرجات المنظمة

**Structured output** · `K67`

**التعريف:** تخلي الموديل يرجّع بيانات بشكل محدد (سكيما) بدل نص حر، فتتعامل معاها كود.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-07](../courses/course-01-neonlearn-ai-engineering/README.md) | 6:18:43 – 6:55:55 | AI Engineering كامل — neonlearn | **النسخة الأكمل** |

**النسخة الأكمل:** [C01-07](../courses/course-01-neonlearn-ai-engineering/README.md) — الكوكب ٦: القوالب والمخرجات المنظمة (الموضع 6:18:43 – 6:55:55)

**الفرق بين التغطيات:** كورس ١-٠٧ هو الشرح (PromptTemplate وChatPromptTemplate وMessagesPlaceholder، وبعدها استخراج معلومات بـstructured output). كورس ٨-٠٦ بيستخدم Pydantic في مشروعه (objects.py) من غير ما يشرح الفكرة.

**قبلها:** K15 قوالب البرومبت

**بتفتح:** مفيش

**المرحلة:** ٧

## استرجاع

### K16 — ليه RAG

**Why RAG** · `K16`

**التعريف:** الموديل عارف الإنترنت مش شركتك؛ RAG بيوفّرله المعلومة الملائمة وقت السؤال بدل إعادة تدريب.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-05](../courses/course-01-neonlearn-ai-engineering/README.md) | 3:58:35 – 5:26:02 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-13](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) | فيديو ١٣ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C04-03](../courses/course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) | 01:15:57 + 01:27:57 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | 1:56 – 3:19 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | 06:20 – 08:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) — LangChain وRAG (الموضع 1:56 – 3:19)

**الفرق بين التغطيات:** كورس ٦-٠٥ أوسع (٥ طرق تخلي الموديل يعرف بياناتك ومقارنة تكلفتها، وRAG وسطهم). كورس ٤-٠٣ بيبدأ من مشكلة الـLLM ويخلص للتعريف، وكورس ٧-٠٦ بيدي أسرع تشبيه ('امتحان كتاب مفتوح').

**قبلها:** K03 التوكنة ونافذة السياق · K04 الـLLM كتوقّع للكلمة وحدوده

**بتفتح:** K18 التقطيع (chunking) · K20 خط RAG الكامل

**المرحلة:** ٥

### K17 — التضمينات

**Embeddings** · `K17`

**التعريف:** تحويل المعنى لأرقام؛ لما المعنى يتقارب الأرقام تتقارب، فيبقى البحث دلالي مش بالكلمات.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-04](../courses/course-01-neonlearn-ai-engineering/README.md) | 3:32:48 – 3:58:35 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | 01:40:07 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) | 17:00 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C07-05](../courses/course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) | 04:40 – 06:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | 25:00 – 30:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) — تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور (الموضع 01:40:07)

**الفرق بين التغطيات:** كورس ٤-٠٤ الأدق (موديل HuggingFace محدد، ٣٨٤ بُعد، وقاعدة 'نفس موديل الـembeddings في الفهرسة والاستعلام'). كورس ٧-٠٥ أنضف مفهوميًا، ٧-٢٣ بيوري الفرق عمليًا، و٦-٠٢ بيشرحها جوه الـtransformer.

**قبلها:** K03 التوكنة ونافذة السياق

**بتفتح:** K19 قواعد المتجهات · K20 خط RAG الكامل

**المرحلة:** ٥

### K18 — التقطيع (chunking)

**Chunking** · `K18`

**التعريف:** تقسيم المستند لأجزاء صغيرة مترابطة، والـoverlap بيحفظ السياق على الحدود.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-05](../courses/course-01-neonlearn-ai-engineering/README.md) | 3:58:35 – 5:26:02 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | 01:40:07 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C06-06](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) | 3:19 – 4:20 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | 06:20 – 08:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-06](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) — قواعد المتجهات وطرق التقطيع (الموضع 3:19 – 4:20)

**الفرق بين التغطيات:** كورس ٦-٠٦ الأوسع (٦ طرق تقطيع + ٤ ديمو + semantic chunking + Docling). كورس ٤-٠٤ الأدق في الأرقام العملية (RecursiveCharacterTextSplitter، overlap، ٤٠٠–٨٠٠ حرف كبداية). كورس ٧-٠٦ بيدي القاعدة بس ('الكبير بيضيّع الدقة والصغير بيضيّع السياق').

**قبلها:** K16 ليه RAG

**بتفتح:** K20 خط RAG الكامل

**المرحلة:** ٥

### K19 — قواعد المتجهات

**Vector databases** · `K19`

**التعريف:** مخزن للـembeddings بيدور بالتشابه الدلالي بدل مطابقة القيم.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-05](../courses/course-01-neonlearn-ai-engineering/README.md) | 3:58:35 – 5:26:02 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | 01:40:07 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C06-06](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) | 3:19 – 4:20 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-05](../courses/course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) | 04:40 – 06:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | 25:00 – 30:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-06](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) — قواعد المتجهات وطرق التقطيع (الموضع 3:19 – 4:20)

**الفرق بين التغطيات:** كورس ٦-٠٦ بيقارن ٥ قواعد بعيوبها ومتى تختار كل واحدة. كورس ٤-٠٤ بيقارن ٤ ويركّز على استخدام Chroma عمليًا (collection، persist_directory). كورس ٧-٠٥ و٧-٢٣ مقدمة قصيرة.

**قبلها:** K17 التضمينات

**بتفتح:** K20 خط RAG الكامل

**المرحلة:** ٥

### K20 — خط RAG الكامل

**RAG pipeline** · `K20`

**التعريف:** تحميل → تقطيع → تضمين → تخزين → استرجاع top-k → قالب فيه السياق → إجابة بمصادر.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-05](../courses/course-01-neonlearn-ai-engineering/README.md) | 3:58:35 – 5:26:02 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-13](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) | فيديو ١٣ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-14](../courses/course-03-mayank-agentic-ai-2027/topics/14-rag.md) | 07:57:07 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | 01:40:07 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) | 02:05 – 02:39:31 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | 1:56 – 3:19 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C06-10](../courses/course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) | 7:39 – 8:23 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | 25:00 – 30:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) — تنفيذ RAG: تحميل وتقسيم وembeddings وفيكتور ستور (الموضع 01:40:07)

**الفرق بين التغطيات:** أطول تنفيذ كامل في كورس ٤ (٠٤+٠٥): كل خطوة بكودها وقاعدة 'نفس موديل التضمين' وطباعة المصادر. كورس ٦-٠٥ نفس الخط بـRetrievalQA وبيقيس النتيجة (٧ chunks، k=2). كورس ٧-٢٣ نسخة أضيق. كورس ٦-١٠ بيضيف سلاسل router وSQL على نفس الخط.

**قبلها:** K16 ليه RAG · K17 التضمينات · K18 التقطيع (chunking) · K19 قواعد المتجهات · K15 قوالب البرومبت · K25 السلاسل وLCEL

**بتفتح:** K21 الاسترجاع المتقدم · K22 LlamaIndex · K23 Agentic RAG

**المرحلة:** ٥

### K21 — الاسترجاع المتقدم

**Advanced retrieval (MMR, decomposition)** · `K21`

**التعريف:** تحسين اللي بيترجع: تنويع النتائج (MMR)، تفكيك السؤال المركّب، وإعادة الترتيب.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) | 02:05 – 02:39:31 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | 06:20 – 08:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | 25:00 – 30:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) — LangChain وRAG وLlamaIndex (موسّعة) (الموضع 25:00 – 30:00 (فيديو ٢))

**الفرق بين التغطيات:** متفرّق: MMR بالكود في كورس ٧-٢٣ بس، تفكيك الأسئلة في كورس ٧-٠٦، وكورس ٤-٠٥ بيسمّي الفجوة صريح (re-ranking، query optimization، evaluation) ويقول إنه مش مغطّاها. مفيش كورس بيغطي الموضوع كامل.

**قبلها:** K20 خط RAG الكامل

**بتفتح:** مفيش

**المرحلة:** ٦

### K22 — LlamaIndex

**LlamaIndex** · `K22`

**التعريف:** إطار متخصص في الفهرسة والاسترجاع: فهارس تتحول لـquery engines وأدوات للوكيل.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | 06:20 – 08:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |
| [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | 25:00 – 30:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) — RAG وLlamaIndex (الموضع 06:20 – 08:20)

**الفرق بين التغطيات:** كورس ٧-٠٦ أوسع (فهارس summary/vector، query engines، تحويلها لأدوات). كورس ٧-٢٣ بيضيف FunctionTool. كورس ٤-٠٢ بيذكر LlamaIndex في المقارنة بس.

**قبلها:** K20 خط RAG الكامل

**بتفتح:** مفيش

**المرحلة:** ٦

### K23 — Agentic RAG

**Agentic RAG** · `K23`

**التعريف:** الوكيل هو اللي يقرر يسترجع ولا لأ وبيستخدم أدوات، بدل خط استرجاع ثابت كل مرة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C02-18](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) | فيديو ١٨ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C04-23](../courses/course-04-asadullah-agentic-ai-12h/topics/23-agentic-rag.md) | 08:57:08 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | 06:20 – 08:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C04-23](../courses/course-04-asadullah-agentic-ai-12h/topics/23-agentic-rag.md) — Agentic RAG (الموضع 08:57:08)

**الفرق بين التغطيات:** كورس ٤-٢٣ هو التنفيذ الوحيد (ChromaDB + قرار الاسترجاع عند الوكيل). كورس ٧-٠٦ بيدي التعريف بس ويسميه خطوة فوق RAG.

**قبلها:** K20 خط RAG الكامل · K27 الأدوات (tools) · K28 create_agent والـharness

**بتفتح:** مفيش

**المرحلة:** ٩

## LangChain

### K24 — LangChain: إيه وليه

**LangChain overview** · `K24`

**التعريف:** طبقة توحّد التعامل مع الموديلات والأدوات والذاكرة، فتغيّر الموديل من غير ما تعيد كتابة التطبيق.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-02](../courses/course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) | 00:30:30 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | 1:56 – 3:19 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | 03:40 – 04:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) — LangChain وRAG (الموضع 1:56 – 3:19)

**الفرق بين التغطيات:** كورس ٦-٠٥ أوضح 'ليه' (توحيد واجهة الموديلات + منتجات LangChain). كورس ٤-٠٢ أعمق معماريًا (٣ طبقات والفرق عن LangGraph وLlamaIndex). كورس ٧-٠٤ مقدمة قصيرة.

**قبلها:** K05 الـFoundation Models واختيار الموديل

**بتفتح:** K25 السلاسل وLCEL · K27 الأدوات (tools)

**المرحلة:** ٣

### K25 — السلاسل وLCEL

**Chains & LCEL** · `K25`

**التعريف:** توصيل خطوتين أو أكتر بحيث مخرج خطوة يبقى مدخل اللي بعدها، بـ| في LCEL.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) | 02:05 – 02:39:31 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C06-09](../courses/course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) | 6:21 – 7:39 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C06-10](../courses/course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) | 7:39 – 8:23 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | 03:40 – 04:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-09](../courses/course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) — السلاسل (Chains) (الموضع 6:21 – 7:39)

**الفرق بين التغطيات:** كورس ٦-٠٩ الأوسع (٣ أنواع سلاسل + RunnablePassthrough + أمثلة). كورس ٤-٠٥ بيدي LCEL عمليًا (prompt | llm | StrOutputParser) مع غلطة حقيقية ودرسها. كورس ٧-٠٤ و٦-١٠ أمثلة إضافية.

**قبلها:** K24 LangChain: إيه وليه · K15 قوالب البرومبت

**بتفتح:** K20 خط RAG الكامل · K26 ذاكرة LangChain · K28 create_agent والـharness

**المرحلة:** ٣

### K26 — ذاكرة LangChain

**LangChain memory (buffer/window/summary)** · `K26`

**التعريف:** تلات استراتيجيات للتذكر: احفظ كل حاجة، احفظ آخر K، أو احفظ ملخص — وكل واحدة ليها عيب.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) | 13:35 – 2:55:53 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C06-08](../courses/course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) | 5:33 – 6:21 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | 03:40 – 04:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-08](../courses/course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) — الذاكرة في LangChain (الموضع 5:33 – 6:21)

**الفرق بين التغطيات:** كورس ٦-٠٨ الوحيد اللي بيقارن التلاتة بأرقام (K=1، max_token_limit=100) وبعيوب كل واحدة. كورس ٧-٠٤ بيذكرها كجزء من LangChain من غير مقارنة.

**قبلها:** K25 السلاسل وLCEL · K03 التوكنة ونافذة السياق

**بتفتح:** K32 الذاكرة في أنظمة الوكلاء

**المرحلة:** ٣

### K27 — الأدوات (tools)

**Tools & tool calling** · `K27`

**التعريف:** الأداة دالة بواجهة معروفة للموديل؛ الموديل بيطلب تنفيذها وتطبيقك هو اللي بينفّذ.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-06](../courses/course-01-neonlearn-ai-engineering/README.md) | 5:26:02 – 6:18:43 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-07](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) | فيديو ٧ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-14](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) | فيديو ١٤ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-04](../courses/course-03-mayank-agentic-ai-2027/topics/04-خريطة-الأدوات-وكلود.md) | 01:10:31 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C03-07](../courses/course-03-mayank-agentic-ai-2027/topics/07-صندوق-عدة-كلود.md) | 02:54:44 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C04-03](../courses/course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) | 01:15:57 + 01:27:57 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C06-10](../courses/course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) | 7:39 – 8:23 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C06-12](../courses/course-06-ai-engineering-full-course/topics/12-أدوات-الوكلاء-apify-و-math-و-sql.md) | 10:04 – 10:58 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C08-07](../courses/course-08-eval-self-improvement/topics/07-الأدوات-والوكيل-والذاكرة.md) | 00:24 – 01:09 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C09-10](../courses/course-09-multi-agent-platform-mern/topics/10-العنوان-ووكيل-البحث-والعرض.md) | 8:48 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |

**النسخة الأكمل:** [C04-03](../courses/course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) — الأدوات في LangChain وإيه هو RAG (الموضع 01:15:57 + 01:27:57)

**الفرق بين التغطيات:** كورس ٤-٠٣ أدق تعريف وربط (tool call ≠ tool execution). كورس ٦-١٢ بيدي ٣ أدوات حقيقية (Apify/Math/SQL) ويقيس أثرها على نوع الإجابات. كورس ١٠-٠٩ بيربطها بالـAPIs للمبتدئ، وكورس ٧-٠٨ بيوري action groups في Bedrock.

**قبلها:** K24 LangChain: إيه وليه · K04 الـLLM كتوقّع للكلمة وحدوده

**بتفتح:** K23 Agentic RAG · K28 create_agent والـharness · K37 Tool calling وToolNode · K51 MCP · K52 وكلاء Amazon Bedrock

**المرحلة:** ٤

### K28 — create_agent والـharness

**Agent harness** · `K28`

**التعريف:** غلاف بيدير الحلقة: موديل + أدوات + حالة، مع توزيع الرسائل وتنفيذ الأدوات.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-06](../courses/course-01-neonlearn-ai-engineering/README.md) | 5:26:02 – 6:18:43 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-06](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) | فيديو ٦ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-12](../courses/course-03-mayank-agentic-ai-2027/topics/12-من-api-call-لوكيل.md) | 06:07:05 + 06:39:07 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C03-15](../courses/course-03-mayank-agentic-ai-2027/topics/15-skills-وأول-وكيل.md) | 09:10:06 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C04-06](../courses/course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) | 02:39:31 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-06](../courses/course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) — الوكلاء في LangChain: create_agent (الموضع 02:39:31)

**الفرق بين التغطيات:** موضوع واحد بس (كورس ٤-٠٦): الـharness، create_agent في سطور، شكل الحالة، ونقطة التوزيع.

**قبلها:** K25 السلاسل وLCEL · K27 الأدوات (tools)

**بتفتح:** K23 Agentic RAG · K29 الـMiddleware · K30 الـGuardrails · K31 Human-in-the-loop · K32 الذاكرة في أنظمة الوكلاء · K33 الـRuntime وهندسة السياق في الوكيل · K34 الستريمنج ومعالجة الأخطاء · K35 ليه graph + state · K56 المراقبة والتتبع

**المرحلة:** ٧

### K29 — الـMiddleware

**Middleware** · `K29`

**التعريف:** طبقة بتتحقن حوالين الوكيل أو الموديل أو الـtool call لتغيير السلوك من غير لمس الكود الأساسي.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-09](../courses/course-01-neonlearn-ai-engineering/README.md) | 7:22:32 – 7:35:03 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C04-08](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) | 03:10:58 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-08](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) — الـMiddleware (الموضع 03:10:58)

**الفرق بين التغطيات:** موضوع واحد (كورس ٤-٠٨): المشكلة اللي بيحلها، الـmiddlewares الجاهزة، وتطبيق summarization middleware.

**قبلها:** K28 create_agent والـharness

**بتفتح:** مفيش

**المرحلة:** ٧

### K72 — الشات بوت من الصفر

**Chat from scratch (loop, history, cost)** · `K72`

**التعريف:** حلقة محادثة بتحفظ التاريخ وتبعته مع كل سؤال، مع عدّ توكنز وتكلفة وستريمنج.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) | 13:35 – 2:55:53 | AI Engineering كامل — neonlearn | **النسخة الأكمل** |

**النسخة الأكمل:** [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) — الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج) (الموضع 13:35 – 2:55:53)

**الفرق بين التغطيات:** كورس ١-٠٢ هو التفصيل (حلقة، تاريخ، system role، عدّ توكنز، تكلفة، ستريمنج، sliding window، تلخيص). كورس ٦-٠٨ بيغطي استراتيجيات الذاكرة بعد كده، وكورس ٤-٠٧ بيعمل نفس الحاجة جوه إطار LangChain.

**قبلها:** K03 التوكنة ونافذة السياق · K04 الـLLM كتوقّع للكلمة وحدوده

**بتفتح:** مفيش

**المرحلة:** ٤

## تحكم وأمان

### K30 — الـGuardrails

**Guardrails** · `K30`

**التعريف:** تلات نقاط حماية (مدخل، فعل، مخرج) بنوعين: قواعد حتمية وموديل بيقيّم المعنى.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C02-09](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) | فيديو ٩ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-16](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) | فيديو ١٦ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C04-10](../courses/course-04-asadullah-agentic-ai-12h/topics/10-الـguardrails.md) | 03:33:44 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | 11:02:23 + 11:22:46 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C07-11](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) | 16:20 – 18:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-13](../courses/course-07-simplilearn-agentic-ai/topics/13-أسئلة-المقابلات.md) | 21:00 – 21:52 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C10-10](../courses/course-10-selling-ai-agents/topics/10-أول-وكيل-voiceflow.md) | 30:00 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C04-10](../courses/course-04-asadullah-agentic-ai-12h/topics/10-الـguardrails.md) — الـGuardrails (الموضع 03:33:44)

**الفرق بين التغطيات:** كورس ٤-١٠ هو المرجع (حتمي مقابل مبني على موديل، PIIDetectionMiddleware بأربع استراتيجيات، ومقارنة تطبيقية). كورس ١٠-١٠ بيوري نفس الفكرة على Voiceflow، وكورس ٧-١١/١٣ بيعاملوها كسياسة وأسئلة مقابلات، وكورس ٤-٢٧ بيربطها بالتنفيذ الآمن.

**قبلها:** K28 create_agent والـharness · K12 الأخلاق والمسؤولية والخصوصية

**بتفتح:** K57 التنفيذ الآمن في البرودكشن · K63 منصات بناء الوكلاء

**المرحلة:** ٧

### K31 — Human-in-the-loop

**Human in the loop** · `K31`

**التعريف:** الوكيل بيقف عند نقطة حرجة ويستنى موافقة بشرية قبل ما ينفّذ فعل حسّاس.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-09](../courses/course-04-asadullah-agentic-ai-12h/topics/09-human-in-the-loop.md) | 03:25:50 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C04-19](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) | 07:21:37 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | 09:40 – 12:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C04-19](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) — interrupt وresume (الموضع 07:21:37)

**الفرق بين التغطيات:** نسختين في كورس ٤: ٠٩ على مستوى LangChain (تلات خيارات عند التوقف) و١٩ على مستوى LangGraph (interrupt/resume — الأدق تقنيًا). كورس ٧-٠٨ بيسأل السؤال التنظيمي (مين يوافق) من غير تنفيذ.

**قبلها:** K28 create_agent والـharness

**بتفتح:** K57 التنفيذ الآمن في البرودكشن

**المرحلة:** ٧

### K32 — الذاكرة في أنظمة الوكلاء

**Agent memory (thread vs user)** · `K32`

**التعريف:** ذاكرة قصيرة مربوطة بالـthread (المحادثة) وطويلة مربوطة بالمستخدم، ومحتاجة مخزن دائم مش الرام.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-08](../courses/course-01-neonlearn-ai-engineering/README.md) | 6:55:55 – 7:22:32 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-10](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) | فيديو ١٠ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C04-07](../courses/course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) | 03:00 – 03:10:58 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C04-11](../courses/course-04-asadullah-agentic-ai-12h/topics/11-الذاكرة-قصيرة-وطويلة-المدى.md) | 04:08:08 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C04-18](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) | 06:36:58 + 06:55:06 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-07](../courses/course-07-simplilearn-agentic-ai/topics/07-الوكيل-بذاكرة-وبيئة-العمل.md) | 08:20 – 09:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C08-02](../courses/course-08-eval-self-improvement/topics/02-الأربع-حاجات-اللي-بتتغير.md) | 01:46 – 08:55 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-07](../courses/course-08-eval-self-improvement/topics/07-الأدوات-والوكيل-والذاكرة.md) | 00:24 – 01:09 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C09-09](../courses/course-09-multi-agent-platform-mern/topics/09-الرسائل-والإدخال-وذاكرة-redis.md) | 6:53 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |

**النسخة الأكمل:** [C04-18](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) — الذاكرة في LangGraph: checkpointer وstore (الموضع 06:36:58 + 06:55:06)

**الفرق بين التغطيات:** أوسع معالجة في كورس ٤-١٨ (checkpointer + store، thread_id مقابل user_id، ونودز remember/classify). كورس ٤-١١ نفس الفكرة بمخزن إنتاجي (Postgres/Supabase). كورس ٦-٠٨ استراتيجيات LangChain. كورس ٧-٠٧ حل تعليمي بملف JSON. كورس ٩-٠٩ حل إنتاجي مبسّط (Redis، آخر ٢٠ رسالة). كورس ٨-٠٢ بيعدّد الذاكرة كقناة تحسين ذاتي.

**قبلها:** K26 ذاكرة LangChain · K28 create_agent والـharness

**بتفتح:** K39 الـCheckpointing وtime travel

**المرحلة:** ٧

### K33 — الـRuntime وهندسة السياق في الوكيل

**Runtime & context in agents** · `K33`

**التعريف:** بيانات لازم تكون متاحة وقت التنفيذ (مستخدم، صلاحيات، سياق) وإدارة اللي بيدخل نافذة السياق.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-12](../courses/course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md) | 04:37:55 + 04:49:58 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-12](../courses/course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md) — الـRuntime وهندسة السياق (الموضع 04:37:55 + 04:49:58)

**الفرق بين التغطيات:** موضوع واحد (كورس ٤-١٢).

**قبلها:** K28 create_agent والـharness · K14 هندسة السياق

**بتفتح:** مفيش

**المرحلة:** ٧

### K34 — الستريمنج ومعالجة الأخطاء

**Streaming & error handling** · `K34`

**التعريف:** بث الأحداث للمستخدم أول بأول، ومعالجة فشل الأدوات والموديل من غير ما الحلقة تقع.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) | 13:35 – 2:55:53 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-17](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) | فيديو ١٧ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C04-07](../courses/course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) | 03:00 – 03:10:58 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C04-21](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) | 07:57:23 + 08:11:53 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-21](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) — الستريمنج والـSubgraph (الموضع 07:57:23 + 08:11:53)

**الفرق بين التغطيات:** كورس ٤-٠٧ أول ظهور (stream events + أخطاء)، وكورس ٤-٢١ الأوسع (الأوضاع الأربعة للستريمنج في LangGraph).

**قبلها:** K28 create_agent والـharness

**بتفتح:** مفيش

**المرحلة:** ٧

## LangGraph

### K35 — ليه graph + state

**LangGraph: why graphs** · `K35`

**التعريف:** لما التدفق بيبقى فيه فروع ودورات وحالة مشتركة، الـgraph بيبقى أوضح من سلسلة خطية.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-10](../courses/course-01-neonlearn-ai-engineering/README.md) | 7:35:03 – 8:16:00 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C04-14](../courses/course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) | 05:24:28 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C04-15](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) | 05:25:28 + 05:48:46 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C09-06](../courses/course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) | 3:52 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |

**النسخة الأكمل:** [C04-14](../courses/course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) — LangGraph: إيه هو وليه (الموضع 05:24:28)

**الفرق بين التغطيات:** كورس ٤-١٤/١٥ الأساس النظري والعملي (graph + state مشترك، والفرق عن شات بوت). كورس ٩-٠٦ بيوريه في منتج حقيقي (راوتر + ٦ وكلاء) بس من غير شرح للمفاهيم.

**قبلها:** K28 create_agent والـharness

**بتفتح:** K36 الحالة والـreducers والتوجيه الشرطي · K42 LangGraph في خدمة إنتاجية · K50 مقارنة الأطر

**المرحلة:** ٨

### K36 — الحالة والـreducers والتوجيه الشرطي

**State, reducers, conditional edges** · `K36`

**التعريف:** state بيمشي بين الـnodes، والـreducer بيحدد الدمج، والـconditional edge بيوجّه حسب القيمة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-10](../courses/course-01-neonlearn-ai-engineering/README.md) | 7:35:03 – 8:16:00 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C04-15](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) | 05:25:28 + 05:48:46 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C09-07](../courses/course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) | 4:14 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |

**النسخة الأكمل:** [C04-15](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) — أول graph: الحالة والتوجيه الشرطي (الموضع 05:25:28 + 05:48:46)

**الفرق بين التغطيات:** كورس ٤-١٥ الأوسع (nodes/edges/conditional edges/reducer). كورس ٩-٠٧ بيوري نفس الميكانيكا في كود إنتاجي (addNode + addConditionalEdges + router بيرجّع اسم الوكيل) — أنفع كتطبيق بعد النظرية.

**قبلها:** K35 ليه graph + state

**بتفتح:** K37 Tool calling وToolNode · K38 التنفيذ المتوازي · K39 الـCheckpointing وtime travel · K40 الـSubgraph · K41 الـSend API وmap-reduce · K42 LangGraph في خدمة إنتاجية · K46 Supervisor (تعدد وكلاء)

**المرحلة:** ٨

### K37 — Tool calling وToolNode

**ToolNode** · `K37`

**التعريف:** ربط الأدوات بالموديل بـbind_tools وتنفيذها في node مخصصة، مع مسار رجوع للنتيجة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-16](../courses/course-04-asadullah-agentic-ai-12h/topics/16-tool-calling-و-toolnode.md) | 06:11:52 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-16](../courses/course-04-asadullah-agentic-ai-12h/topics/16-tool-calling-و-toolnode.md) — Tool Calling وToolNode (الموضع 06:11:52)

**الفرق بين التغطيات:** موضوع واحد (كورس ٤-١٦): bind_tools، ToolNode، المسار الكامل، والأدوات اللي بتتحكم في المسار.

**قبلها:** K36 الحالة والـreducers والتوجيه الشرطي · K27 الأدوات (tools)

**بتفتح:** K44 ReAct · K55 مقاييس التقييم (DeepEval)

**المرحلة:** ٨

### K38 — التنفيذ المتوازي

**Parallel execution** · `K38`

**التعريف:** أكتر من فرع بيشتغل في نفس الوقت على نفس الحالة، والنتايج بتتجمّع.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-17](../courses/course-04-asadullah-agentic-ai-12h/topics/17-التنفيذ-المتوازي.md) | 06:32:28 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | 30:00 – 35:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C04-17](../courses/course-04-asadullah-agentic-ai-12h/topics/17-التنفيذ-المتوازي.md) — التنفيذ المتوازي (الموضع 06:32:28)

**الفرق بين التغطيات:** كورس ٤-١٧ قصير ومباشر (٤ دقايق). كورس ٧-٢٤ بيذكر المهام المتوازية كفكرة وأثرها على الزمن من غير تنفيذ.

**قبلها:** K36 الحالة والـreducers والتوجيه الشرطي

**بتفتح:** K41 الـSend API وmap-reduce

**المرحلة:** ٨

### K39 — الـCheckpointing وtime travel

**Checkpointing & time travel** · `K39`

**التعريف:** حفظ الحالة عند كل خطوة عشان تقدر ترجع، تستأنف، وتفحص تاريخ التنفيذ.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-08](../courses/course-01-neonlearn-ai-engineering/README.md) | 6:55:55 – 7:22:32 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C04-18](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) | 06:36:58 + 06:55:06 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C04-19](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) | 07:21:37 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |
| [C04-20](../courses/course-04-asadullah-agentic-ai-12h/topics/20-time-travel-وفحص-الحالة.md) | 07:38:04 | Agentic AI الكامل 2027 — Asadullah AI | تغطية إضافية |

**النسخة الأكمل:** [C04-18](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) — الذاكرة في LangGraph: checkpointer وstore (الموضع 06:36:58 + 06:55:06)

**الفرق بين التغطيات:** كورس ٤-١٨ (checkpointer + thread_id)، ٤-٢٠ (get_state / get_state_history / time travel)، و٤-١٩ (interrupt بينهم). كورس ٤-١١ نفس الفكرة بمخزن Postgres.

**قبلها:** K36 الحالة والـreducers والتوجيه الشرطي · K32 الذاكرة في أنظمة الوكلاء

**بتفتح:** مفيش

**المرحلة:** ٨

### K40 — الـSubgraph

**Subgraph** · `K40`

**التعريف:** graph جوه graph: تقسيم النظام لوحدات ليها حالتها، بتتوصّل بالنظام الكبير.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-21](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) | 07:57:23 + 08:11:53 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-21](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) — الستريمنج والـSubgraph (الموضع 07:57:23 + 08:11:53)

**الفرق بين التغطيات:** موضوع واحد (كورس ٤-٢١).

**قبلها:** K36 الحالة والـreducers والتوجيه الشرطي

**بتفتح:** مفيش

**المرحلة:** ٨

### K41 — الـSend API وmap-reduce

**Send API / map-reduce** · `K41`

**التعريف:** توزيع ديناميكي: عدد العمال بيتحدد وقت التشغيل، والنتايج بتتجمّع — أساس map-reduce.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-22](../courses/course-04-asadullah-agentic-ai-12h/topics/22-send-api-والتوجيه-الديناميكي.md) | 08:35:48 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-22](../courses/course-04-asadullah-agentic-ai-12h/topics/22-send-api-والتوجيه-الديناميكي.md) — Send API والتوجيه الديناميكي (الموضع 08:35:48)

**الفرق بين التغطيات:** موضوع واحد (كورس ٤-٢٢): الفرق عن التوازي العادي، والتطبيق على وكيل بحث.

**قبلها:** K36 الحالة والـreducers والتوجيه الشرطي · K38 التنفيذ المتوازي

**بتفتح:** مفيش

**المرحلة:** ٨

### K42 — LangGraph في خدمة إنتاجية

**LangGraph in a real service** · `K42`

**التعريف:** graph جوه ميكروسيرفس: راوتر بيوزّع على وكلاء متخصصين، وموديل لكل وكيل، وحفظ في قاعدة بيانات.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C09-01](../courses/course-09-multi-agent-platform-mern/topics/01-نظرة-على-المشروع.md) | 00:00 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |
| [C09-06](../courses/course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) | 3:52 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |
| [C09-07](../courses/course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) | 4:14 | منصة وكلاء MERN — VIRTUAL CODE | **النسخة الأكمل** |

**النسخة الأكمل:** [C09-07](../courses/course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) — تنفيذ الـGraph والراوتر والموديلات (الموضع 4:14)

**الفرق بين التغطيات:** كورس ٩-٠٦/٠٧ هو الوحيد اللي بيوري ده (راوتر + ٦ وكلاء + موديل لكل وكيل + MongoDB). مش بديل عن كورس ٤ — ده التطبيق وده الشرح.

**قبلها:** K35 ليه graph + state · K36 الحالة والـreducers والتوجيه الشرطي

**بتفتح:** مفيش

**المرحلة:** ١١

## أنماط الوكلاء

### K43 — تشريح الوكيل

**Agent anatomy** · `K43`

**التعريف:** الوكيل = موديل + تعليمات + أدوات + ذاكرة (+ معرفة)، وبيشتغل في دورة هدف→قرار→فعل→تقييم.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-06](../courses/course-01-neonlearn-ai-engineering/README.md) | 5:26:02 – 6:18:43 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-01](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) | فيديو ١ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-02](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) | فيديو ٢ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-11](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) | فيديو ١١ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-02](../courses/course-03-mayank-agentic-ai-2027/topics/02-الأتمتة-وAI-automation-وagents.md) | 00:04:32 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C03-03](../courses/course-03-mayank-agentic-ai-2027/topics/03-تطبيق-عملي-تلات-طرق.md) | 00:39:33 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C04-01](../courses/course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) | 00:00:00 – 00:02:30 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C06-12](../courses/course-06-ai-engineering-full-course/topics/12-أدوات-الوكلاء-apify-و-math-و-sql.md) | 10:04 – 10:58 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | 09:40 – 12:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C08-05](../courses/course-08-eval-self-improvement/topics/05-المشروع-وكيل-استرجاع.md) | 00:00 (فيديو ٢) | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-06](../courses/course-08-eval-self-improvement/topics/06-الإعداد-وهيكل-المشروع.md) | 00:02:45 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-07](../courses/course-08-eval-self-improvement/topics/07-الأدوات-والوكيل-والذاكرة.md) | 00:24 – 01:09 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C10-09](../courses/course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) | 00:00 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-14](../courses/course-10-selling-ai-agents/topics/14-sales-copilot.md) | 2:49 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C04-01](../courses/course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) — مقدمة الكورس وما هو Agentic AI (الموضع 00:00:00 – 00:02:30)

**الفرق بين التغطيات:** تلات تقسيمات لنفس الحاجة: كورس ٤-٠١ ٦ مكونات + دورة sense→reason→act→adapt + ٤ أنماط تصميم؛ كورس ٧-٠٨ موديل+أدوات+ذاكرة+تخطيط؛ كورس ١٠-٠٩ ٥ أجزاء (مخ، تعليمات، ذاكرة، معرفة، أدوات) بأنسب لغة للمبتدئ. مفيش تعارض — نفس الوكيل بتفكيك مختلف.

**قبلها:** K04 الـLLM كتوقّع للكلمة وحدوده

**بتفتح:** K49 CrewAI · K52 وكلاء Amazon Bedrock · K53 تحديات الأتمتة والمتصفح · K54 RSI والتقييم كسقف · K62 n8n وZapier والربط بين الأدوات · K63 منصات بناء الوكلاء · K64 العرض والتسعير على القيمة

**المرحلة:** ٤

### K44 — ReAct

**ReAct agent** · `K44`

**التعريف:** الموديل بيفكر (reason) وبينفّذ (act) بالتبادل لحد ما يوصل للجواب.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-24](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) | 09:15:45 + 09:22:44 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-24](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) — ReAct وPlanner-Executor (الموضع 09:15:45 + 09:22:44)

**الفرق بين التغطيات:** موضوع واحد (كورس ٤-٢٤) بكود، ومقارن بـPlanner-Executor في نفس الملف.

**قبلها:** K37 Tool calling وToolNode

**بتفتح:** K45 Planner-Executor · K46 Supervisor (تعدد وكلاء) · K47 Reflection وEvaluator-Optimizer

**المرحلة:** ٩

### K45 — Planner-Executor

**Planner-Executor** · `K45`

**التعريف:** وكيل بيحط خطة الأول، ووكيل (أو نفس الوكيل) بينفّذ خطواتها بالترتيب.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-24](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) | 09:15:45 + 09:22:44 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | 30:00 – 35:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C04-24](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) — ReAct وPlanner-Executor (الموضع 09:15:45 + 09:22:44)

**الفرق بين التغطيات:** كورس ٤-٢٤ هو التنفيذ (وكيل بحث). كورس ٧-٢٤ بيذكر 'وكيل تخطيط' كمبدأ في فريق الوكلاء من غير كود.

**قبلها:** K44 ReAct

**بتفتح:** مفيش

**المرحلة:** ٩

### K46 — Supervisor (تعدد وكلاء)

**Supervisor multi-agent** · `K46`

**التعريف:** مشرف بيوزّع المهام على وكلاء متخصصين، ويقرر يكمل بأنهي وكيل لحد ما المهمة تخلص.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-11](../courses/course-01-neonlearn-ai-engineering/README.md) | 8:16:00 – النهاية | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C02-08](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) | فيديو ٨ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-16](../courses/course-03-mayank-agentic-ai-2027/topics/16-أنظمة-متعددة-الوكلاء.md) | 09:28:12 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C04-25](../courses/course-04-asadullah-agentic-ai-12h/topics/25-نظام-متعدد-الوكلاء-بمشرف.md) | 09:48:50 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) | 13:40 – 16:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | 30:00 – 35:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C10-13](../courses/course-10-selling-ai-agents/topics/13-مساعد-تنفيذي-على-telegram.md) | 2:04 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C04-25](../courses/course-04-asadullah-agentic-ai-12h/topics/25-نظام-متعدد-الوكلاء-بمشرف.md) — نظام دعم عملاء متعدد الوكلاء بمشرف (الموضع 09:48:50)

**الفرق بين التغطيات:** كورس ٤-٢٥ هو التنفيذ الكامل (supervisor + ٣ وكلاء + HITL للاسترجاع + جدول مقارنة مع classifier routing). كورس ٧-١٠ نظري (دعم عملاء وتطوير برمجيات)، وكورس ١٠-١٣ بيبني نفس الفكرة على Telegram (main + sub-agents).

**قبلها:** K36 الحالة والـreducers والتوجيه الشرطي · K44 ReAct

**بتفتح:** K48 Handoffs

**المرحلة:** ٩

### K47 — Reflection وEvaluator-Optimizer

**Reflection & evaluator-optimizer** · `K47`

**التعريف:** المخرج بيتقيّم ويترجع يتصلّح في دورة، بدل ما يتسلّم من أول مرة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-26](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) | 10:24:37 + 10:52:11 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-13](../courses/course-07-simplilearn-agentic-ai/topics/13-أسئلة-المقابلات.md) | 21:00 – 21:52 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) | 08:55 – 11:38 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |

**النسخة الأكمل:** [C04-26](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) — Reflection وHandoffs (الموضع 10:24:37 + 10:52:11)

**الفرق بين التغطيات:** كورس ٤-٢٦ هو التنفيذ (reflection + evaluator-optimizer). كورس ٨-٠٣ بيدي الأساس اللي بيبرّره (ليه التقييم سقف للتحسين الذاتي)، وكورس ٧-١٣ بيذكره كسؤال مقابلة.

**قبلها:** K44 ReAct

**بتفتح:** مفيش

**المرحلة:** ٩

### K48 — Handoffs

**Agent handoffs** · `K48`

**التعريف:** تسليم المهمة من وكيل لوكيل تاني مع السياق اللي محتاجه.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-26](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) | 10:24:37 + 10:52:11 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-26](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) — Reflection وHandoffs (الموضع 10:24:37 + 10:52:11)

**الفرق بين التغطيات:** موضوع واحد (كورس ٤-٢٦) — تسليم المهمة بين الوكلاء.

**قبلها:** K46 Supervisor (تعدد وكلاء)

**بتفتح:** مفيش

**المرحلة:** ٩

### K49 — CrewAI

**CrewAI** · `K49`

**التعريف:** فريق وكلاء بأدوار وأهداف، ومهام بمخرجات متوقعة، وprocess تسلسلي أو هراركي بمدير.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C06-11](../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md) | 8:23 – 10:04 | هندسة الـAI من الصفر — Tech With Mala | **النسخة الأكمل** |
| [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) | 13:40 – 16:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | 30:00 – 35:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C06-11](../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md) — CrewAI: فريق وكلاء (الموضع 8:23 – 10:04)

**الفرق بين التغطيات:** كورس ٦-١١ أوسع بفارق (٣ ديمو كاملة، process تسلسلي وهراركي، أدوات مخصصة). كورس ٧-١٠ مثال ٣ وكلاء مختصر، وكورس ٧-٢٤ بيذكره كمثال فريق.

**قبلها:** K43 تشريح الوكيل

**بتفتح:** K50 مقارنة الأطر

**المرحلة:** ٩

### K50 — مقارنة الأطر

**Framework comparison** · `K50`

**التعريف:** مفيش إطار أفضل: LangChain للتعلّم، AutoGen لتعدد الوكلاء، CrewAI لسير عمل الأعمال.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C06-11](../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md) | 8:23 – 10:04 | هندسة الـAI من الصفر — Tech With Mala | تغطية إضافية |
| [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) | 13:40 – 16:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) — الأطر وMCP والأنظمة متعددة الوكلاء (الموضع 13:40 – 16:20)

**الفرق بين التغطيات:** كورس ٧-١٠ هو الوحيد اللي بيعمل مقارنة صريحة (LangChain/AutoGen/CrewAI/AutoGPT). كورس ٦-١١ بيذكر نفس التلاتة كخيارات من غير مقارنة.

**قبلها:** K49 CrewAI · K35 ليه graph + state

**بتفتح:** مفيش

**المرحلة:** ٩

### K51 — MCP

**Model Context Protocol** · `K51`

**التعريف:** معيار واحد لتوصيل الوكيل بأدوات ومصادر خارجية بدل تكامل منفصل لكل واحد.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C01-06](../courses/course-01-neonlearn-ai-engineering/README.md) | 5:26:02 – 6:18:43 | AI Engineering كامل — neonlearn | تغطية إضافية |
| [C03-13](../courses/course-03-mayank-agentic-ai-2027/topics/13-mcp.md) | 07:02:07 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C04-13](../courses/course-04-asadullah-agentic-ai-12h/topics/13-mcp.md) | 05:04:45 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) | 13:40 – 16:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C04-13](../courses/course-04-asadullah-agentic-ai-12h/topics/13-mcp.md) — MCP (الموضع 05:04:45)

**الفرق بين التغطيات:** كورس ٤-١٣ هو العملي (adapter، list_tools، تلات transports، ومثال سيرفر توثيق). كورس ٧-١٠ نظري وتشبيهات، وكورس ٧-٠٩ بيوريه كأداة بتطلب صلاحية صريحة.

**قبلها:** K27 الأدوات (tools)

**بتفتح:** مفيش

**المرحلة:** ٩

### K52 — وكلاء Amazon Bedrock

**Bedrock agents** · `K52`

**التعريف:** بناء وكيل مُدار على السحابة: instructions، action groups، knowledge base، وalias منشور.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | 09:40 – 12:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |

**النسخة الأكمل:** [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) — مفاهيم الـagentic AI ووكلاء Bedrock (الموضع 09:40 – 12:20)

**الفرق بين التغطيات:** موضوع واحد (كورس ٧-٠٨): مفيش كورس تاني في المجموعة بيغطي منصة سحابية مُدارة للوكلاء.

**قبلها:** K43 تشريح الوكيل · K27 الأدوات (tools)

**بتفتح:** مفيش

**المرحلة:** ٩

### K53 — تحديات الأتمتة والمتصفح

**Automation & browser challenges** · `K53`

**التعريف:** الوكيل في العالم الحقيقي بيتعثر في حاجتين: يفضل فاكر هدفه، والويب بيتغير تحته.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C07-09](../courses/course-07-simplilearn-agentic-ai/topics/09-تحديات-الأتمتة-والأدوات.md) | 12:20 – 13:40 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |
| [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) | 18:20 – 21:00 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C07-09](../courses/course-07-simplilearn-agentic-ai/topics/09-تحديات-الأتمتة-والأدوات.md) — تحديات الأتمتة وأدوات المتصفح (الموضع 12:20 – 13:40)

**الفرق بين التغطيات:** كورس ٧-٠٩ (فقدان الهدف + تغيّر الويب). كورس ٧-١٢ بيوري أتمتة n8n/Zapier اللي بتتفادى جزء من المشكلة بخطوات ثابتة.

**قبلها:** K43 تشريح الوكيل

**بتفتح:** مفيش

**المرحلة:** ٩

## تقييم ومراقبة

### K54 — RSI والتقييم كسقف

**Recursive self-improvement & evals** · `K54`

**التعريف:** التحسين الذاتي ليه أربع قنوات (ذاكرة، مهارات، كود، موديل)، والتقييم هو السقف اللي بيمنعهم من الانفلات.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C08-01](../courses/course-08-eval-self-improvement/topics/01-rsi-والتلات-أسئلة.md) | 00:00 (فيديو ١) | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | **النسخة الأكمل** |
| [C08-02](../courses/course-08-eval-self-improvement/topics/02-الأربع-حاجات-اللي-بتتغير.md) | 01:46 – 08:55 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) | 08:55 – 11:38 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-04](../courses/course-08-eval-self-improvement/topics/04-فين-بتدفع-والمعايير.md) | 11:38 – النهاية | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-10](../courses/course-08-eval-self-improvement/topics/10-تجميع-المقاييس-والقرارات.md) | 02:24 – النهاية | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |

**النسخة الأكمل:** [C08-01](../courses/course-08-eval-self-improvement/topics/01-rsi-والتلات-أسئلة.md) — RSI والتلات أسئلة (الموضع 00:00 (فيديو ١))

**الفرق بين التغطيات:** كورس ٨ هو الوحيد (٠١–٠٤): أربع قنوات، أربع حالات فشل، تلات معايير، وأربع مجالات. مهم: ده رأي مؤسس منتج، مش ورقة بحثية — وهو بيقول كده بنفسه.

**قبلها:** K43 تشريح الوكيل

**بتفتح:** K55 مقاييس التقييم (DeepEval)

**المرحلة:** ١٠

### K55 — مقاييس التقييم (DeepEval)

**Agent evaluation metrics** · `K55`

**التعريف:** سبعة مقاييس في عائلتين: إتمام المهمة وجودة الخطة، وصحة الأدوات والمدخلات والإجابة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C02-15](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/15-اختبار-الوكيل.md) | فيديو ١٥ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C07-11](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) | 16:20 – 18:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C08-05](../courses/course-08-eval-self-improvement/topics/05-المشروع-وكيل-استرجاع.md) | 00:00 (فيديو ٢) | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-06](../courses/course-08-eval-self-improvement/topics/06-الإعداد-وهيكل-المشروع.md) | 00:02:45 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-08](../courses/course-08-eval-self-improvement/topics/08-مجموعة-الاختبار-والسيناريوهات.md) | 01:09 – 01:24 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |
| [C08-09](../courses/course-08-eval-self-improvement/topics/09-المقاييس-السبعة.md) | 01:24 – 02:36 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | **النسخة الأكمل** |
| [C08-10](../courses/course-08-eval-self-improvement/topics/10-تجميع-المقاييس-والقرارات.md) | 02:24 – النهاية | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |

**النسخة الأكمل:** [C08-09](../courses/course-08-eval-self-improvement/topics/09-المقاييس-السبعة.md) — المقاييس السبعة (الموضع 01:24 – 02:36)

**الفرق بين التغطيات:** كورس ٨-٠٩ هو المرجع (٧ مقاييس بأسمائها). كورس ٨-٠٨ بيبني البيانات (٨ سيناريوهات)، و٨-١٠ بيجمّع ويستنتج قرارات. كورس ٧-١١ بيدي مقاييس استرجاع (precision/recall) — مكمّل مش مكرر.

**قبلها:** K54 RSI والتقييم كسقف · K37 Tool calling وToolNode

**بتفتح:** مفيش

**المرحلة:** ١٠

### K56 — المراقبة والتتبع

**Monitoring & tracing** · `K56`

**التعريف:** تسجيل كل خطوة (موديل، أداة، مدخل، مخرج) عشان تعرف ليه الوكيل عمل اللي عمله.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | 11:02:23 + 11:22:46 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |
| [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | 09:40 – 12:20 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) | 08:55 – 11:38 | التقييم والتحسين الذاتي — Sean's AI Stories + AI Career Lab | تغطية إضافية |

**النسخة الأكمل:** [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) — التنفيذ الآمن والمراقبة بـLangSmith (الموضع 11:02:23 + 11:22:46)

**الفرق بين التغطيات:** كورس ٤-٢٧ أوسع (LangSmith: tracing لكل خطوة، والفرق بين المراقبة والتقييم). كورس ٧-٠٨ بيوري trace في Bedrock، وكورس ٨-٠٣ بيسأل 'إيه اللي الـharness بيعمله فعلًا'.

**قبلها:** K28 create_agent والـharness

**بتفتح:** K57 التنفيذ الآمن في البرودكشن

**المرحلة:** ١٠

### K57 — التنفيذ الآمن في البرودكشن

**Safe production execution** · `K57`

**التعريف:** الأمان بنية مش prompt: منع الفعل الحسّاس قبل ما يحصل، ومراقبة كل خطوة، وصلاحيات ضيقة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C02-17](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) | فيديو ١٧ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-18](../courses/course-03-mayank-agentic-ai-2027/topics/18-جاهزية-البرودكشن.md) | 10:59:09 + 11:54:07 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | 11:02:23 + 11:22:46 | Agentic AI الكامل 2027 — Asadullah AI | **النسخة الأكمل** |

**النسخة الأكمل:** [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) — التنفيذ الآمن والمراقبة بـLangSmith (الموضع 11:02:23 + 11:22:46)

**الفرق بين التغطيات:** كورس ٤-٢٧ هو اللي بيربط الأمان بالمراقبة. كورس ٤-١٠ بيدي الأدوات، وكورس ٩ (نقدي) بيوري غلطة أمنية حقيقية (gateway بيمرر x-user-id من غير توقيع).

**قبلها:** K30 الـGuardrails · K31 Human-in-the-loop · K56 المراقبة والتتبع

**بتفتح:** مفيش

**المرحلة:** ١٠

## هندسة ومنتج

### K58 — من السكربت للنشر

**FastAPI & deployment** · `K58`

**التعريف:** الموديل في سكربت مش منتج؛ لما تحطه ورا API وتنشره في صورة، يبقى خدمة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) | 18:20 – 21:00 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |
| [C07-22](../courses/course-07-simplilearn-agentic-ai/topics/22-llm-apis-و-fastapi.md) | 22:00 – 25:00 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |
| [C07-25](../courses/course-07-simplilearn-agentic-ai/topics/25-الأخلاق-والنشر-والمسار-الوظيفي.md) | 35:00 – 42:52 (فيديو ٢) | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | تغطية إضافية |

**النسخة الأكمل:** [C07-22](../courses/course-07-simplilearn-agentic-ai/topics/22-llm-apis-و-fastapi.md) — LLM APIs وFastAPI (الموضع 22:00 – 25:00 (فيديو ٢))

**الفرق بين التغطيات:** كورس ٧-٢٢ (FastAPI + معاملات الموديل)، كورس ٧-٢٥ (Docker + مراجعة)، كورس ٧-١٢ (FastAPI جوه مشاريع). مفيش كورس تاني بيغطي النشر.

**قبلها:** K06 Python للـAI

**بتفتح:** K59 الميكروسيرفس والـGateway

**المرحلة:** ١١

### K59 — الميكروسيرفس والـGateway

**Microservices & gateway** · `K59`

**التعريف:** خدمات منفصلة ورا بوابة واحدة بتوجّه الطلبات وتتحقق من الهوية قبل ما توصل.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C09-01](../courses/course-09-multi-agent-platform-mern/topics/01-نظرة-على-المشروع.md) | 00:00 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |
| [C09-02](../courses/course-09-multi-agent-platform-mern/topics/02-الهيكل-والميكروسيرفس-والgateway.md) | 16:29 | منصة وكلاء MERN — VIRTUAL CODE | **النسخة الأكمل** |

**النسخة الأكمل:** [C09-02](../courses/course-09-multi-agent-platform-mern/topics/02-الهيكل-والميكروسيرفس-والgateway.md) — الهيكل والميكروسيرفس والـGateway (الموضع 16:29)

**الفرق بين التغطيات:** موضوع واحد (كورس ٩-٠١/٠٢): monorepo، ست خدمات، gateway، والهيدر اللي بيمشي بينهم.

**قبلها:** K58 من السكربت للنشر

**بتفتح:** K60 المصادقة والسيشن · K61 الشات والواجهة

**المرحلة:** ١١

### K60 — المصادقة والسيشن

**Auth & sessions** · `K60`

**التعريف:** تسجيل بجوجل، تحقق من التوكن في الباك إند، وسيشن في Redis مربوطة بكوكي httpOnly.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C09-03](../courses/course-09-multi-agent-platform-mern/topics/03-تسجيل-الدخول-والسيشن.md) | 32:58 | منصة وكلاء MERN — VIRTUAL CODE | **النسخة الأكمل** |
| [C09-04](../courses/course-09-multi-agent-platform-mern/topics/04-redis-والسيشن-والحماية.md) | 1:46 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |

**النسخة الأكمل:** [C09-03](../courses/course-09-multi-agent-platform-mern/topics/03-تسجيل-الدخول-والسيشن.md) — تسجيل الدخول بجوجل والسيشن (الموضع 32:58)

**الفرق بين التغطيات:** كورس ٩-٠٣ (Google/Firebase + session cookie ٧ أيام) و٩-٠٤ (السيشن في Redis + middleware). موضوع واحد على جزئين.

**قبلها:** K59 الميكروسيرفس والـGateway

**بتفتح:** مفيش

**المرحلة:** ١١

### K61 — الشات والواجهة

**Chat UI & state** · `K61`

**التعريف:** واجهة محادثة بحالة مركزية (Redux)، رسائل من الـAPI، وعرض ماركداون وكود.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C09-05](../courses/course-09-multi-agent-platform-mern/topics/05-خدمة-الشات.md) | 2:36 | منصة وكلاء MERN — VIRTUAL CODE | **النسخة الأكمل** |
| [C09-08](../courses/course-09-multi-agent-platform-mern/topics/08-الواجهة-والسايدبار.md) | 5:16 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |
| [C09-09](../courses/course-09-multi-agent-platform-mern/topics/09-الرسائل-والإدخال-وذاكرة-redis.md) | 6:53 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |
| [C09-10](../courses/course-09-multi-agent-platform-mern/topics/10-العنوان-ووكيل-البحث-والعرض.md) | 8:48 | منصة وكلاء MERN — VIRTUAL CODE | تغطية إضافية |

**النسخة الأكمل:** [C09-05](../courses/course-09-multi-agent-platform-mern/topics/05-خدمة-الشات.md) — خدمة الشات وRedux Toolkit (الموضع 2:36)

**الفرق بين التغطيات:** كورس ٩-٠٥/٠٨/٠٩/١٠ — خدمة الشات، Redux، الرسائل، العنوان التلقائي، وعرض الماركداون. مفيش تغطية تانية للواجهة في المجموعة.

**قبلها:** K59 الميكروسيرفس والـGateway

**بتفتح:** مفيش

**المرحلة:** ١١

### K62 — n8n وZapier والربط بين الأدوات

**No-code automation** · `K62`

**التعريف:** ربط نموذج أو فورم أو أداة بغير كود: trigger → خطوات → فعل في نظام تاني.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C02-11](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) | فيديو ١١ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-12](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) | فيديو ١٢ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-13](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) | فيديو ١٣ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-14](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) | فيديو ١٤ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C02-16](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) | فيديو ١٦ | AI Agents من الصفر — سارة غانم | تغطية إضافية |
| [C03-05](../courses/course-03-mayank-agentic-ai-2027/topics/05-أساسيات-n8n.md) | 01:21:38 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C03-06](../courses/course-03-mayank-agentic-ai-2027/topics/06-الـtriggers-وأول-workflow-حقيقي.md) | 02:03:36 + 02:21:32 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C03-11](../courses/course-03-mayank-agentic-ai-2027/topics/11-curl-وpostman-ومشروع-الأخبار.md) | 05:07:10 + 05:18:05 | Agentic AI 2027 — Mayank Aggarwal | تغطية إضافية |
| [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) | 18:20 – 21:00 | Simplilearn — ٢١س٥١د + ٤٢س٤٢د | **النسخة الأكمل** |
| [C10-06](../courses/course-10-selling-ai-agents/topics/06-البناء-التقني-الكامل.md) | 3:58 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-12](../courses/course-10-selling-ai-agents/topics/12-speed-to-lead.md) | 1:33 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-13](../courses/course-10-selling-ai-agents/topics/13-مساعد-تنفيذي-على-telegram.md) | 2:04 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-14](../courses/course-10-selling-ai-agents/topics/14-sales-copilot.md) | 2:49 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) — مشاريع: RAG وn8n/Zapier وFastAPI (الموضع 18:20 – 21:00)

**الفرق بين التغطيات:** كورس ٧-١٢ (أتمتة بلا كود)، كورس ١٠-١٢ (Typeform→n8n→Retell)، كورس ١٠-١٣ (Telegram + n8n)، وكورس ١٠-٠٦ (11Labs + Make + GoHighLevel).

**قبلها:** K43 تشريح الوكيل

**بتفتح:** مفيش

**المرحلة:** ١١

### K63 — منصات بناء الوكلاء

**Agent platforms (Voiceflow/Retell/11Labs)** · `K63`

**التعريف:** بناء وكيل شات أو فويس على منصة جاهزة: prompt، معرفة، أدوات، رقم تليفون، وتجربة حقيقية.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C10-03](../courses/course-10-selling-ai-agents/topics/03-بناء-الديمو-وحضور-المكالمة.md) | 46:00 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-06](../courses/course-10-selling-ai-agents/topics/06-البناء-التقني-الكامل.md) | 3:58 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-10](../courses/course-10-selling-ai-agents/topics/10-أول-وكيل-voiceflow.md) | 30:00 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-11](../courses/course-10-selling-ai-agents/topics/11-voice-agent-لمكتب-محامين.md) | 59:00 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | **النسخة الأكمل** |
| [C10-12](../courses/course-10-selling-ai-agents/topics/12-speed-to-lead.md) | 1:33 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C10-11](../courses/course-10-selling-ai-agents/topics/11-voice-agent-لمكتب-محامين.md) — Voice Agent لمكتب محامين (Retell) (الموضع 59:00 (فيديو ٢))

**الفرق بين التغطيات:** كورس ١٠-١١ أوسع بناء voice agent (Retell: دالتين، knowledge base من PDF، رقم حقيقي، ومشاكل حقيقية). كورس ١٠-١٠ (Voiceflow chat agent)، ١٠-٠٣ (ديمو 11Labs)، ١٠-٠٦ (11Labs كامل).

**قبلها:** K43 تشريح الوكيل · K13 هندسة البرومبت · K30 الـGuardrails

**بتفتح:** مفيش

**المرحلة:** ١١

## بيع

### K64 — العرض والتسعير على القيمة

**Offer & value pricing** · `K64`

**التعريف:** تبيع نتيجة مش dashboard: عرض بمكونات واضحة، وسعر على القيمة اللي بتوفرها مش على ساعاتك.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C10-04](../courses/course-10-selling-ai-agents/topics/04-مكالمة-البيع-الحقيقية.md) | 1:42 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-07](../courses/course-10-selling-ai-agents/topics/07-الأخطاء-والنيش-والتسعير.md) | 5:57 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-15](../courses/course-10-selling-ai-agents/topics/15-بيع-الأنظمة-والتسعير.md) | 3:26 (فيديو ٢) | بيع وبناء وكلاء الـAI — ٣ قنوات | **النسخة الأكمل** |
| [C10-16](../courses/course-10-selling-ai-agents/topics/16-حسابات-البيزنس.md) | 00:00 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-17](../courses/course-10-selling-ai-agents/topics/17-بيع-مهارتك-والاحتفاظ.md) | 24:00 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-18](../courses/course-10-selling-ai-agents/topics/18-بناء-العرض-واختيار-السوق.md) | 57:00 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-19](../courses/course-10-selling-ai-agents/topics/19-التسعير-وخطة-٧-أيام.md) | 1:25 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-23](../courses/course-10-selling-ai-agents/topics/23-تجميع-الخطة.md) | 3:32 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C10-15](../courses/course-10-selling-ai-agents/topics/15-بيع-الأنظمة-والتسعير.md) — بيع الأنظمة والتسعير على القيمة (الموضع 3:26 (فيديو ٢))

**الفرق بين التغطيات:** كورس ١٠-١٥ هو الأنضف (٥ أنظمة تبيعها كنتيجة + تسعير على القيمة + مكالمة ٤ أجزاء). كورس ١٠-٠٧ و١٨ و١٩ و١٧ بيدّوا نفس المبدأ من زوايا مختلفة (نيش، ٨ مكونات العرض، خطة ٧ أيام، الاحتفاظ).

**قبلها:** K43 تشريح الوكيل

**بتفتح:** K65 جلب العملاء

**المرحلة:** ١٢

### K65 — جلب العملاء

**Client acquisition** · `K65`

**التعريف:** الوصول لناس صح برسالة صح: DM، إيميل بارد، Upwork، محتوى، وقنوات بأرقام متوقعة.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C10-01](../courses/course-10-selling-ai-agents/topics/01-المقدمة-والتوقعات-الصح.md) | 00:00 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-02](../courses/course-10-selling-ai-agents/topics/02-أول-عميل-والdm.md) | 05:00 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | **النسخة الأكمل** |
| [C10-03](../courses/course-10-selling-ai-agents/topics/03-بناء-الديمو-وحضور-المكالمة.md) | 46:00 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-04](../courses/course-10-selling-ai-agents/topics/04-مكالمة-البيع-الحقيقية.md) | 1:42 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-05](../courses/course-10-selling-ai-agents/topics/05-الcold-outreach.md) | 3:24 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-07](../courses/course-10-selling-ai-agents/topics/07-الأخطاء-والنيش-والتسعير.md) | 5:57 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-08](../courses/course-10-selling-ai-agents/topics/08-التشغيل-والتوسع.md) | 6:28 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-20](../courses/course-10-selling-ai-agents/topics/20-قنوات-جلب-العملاء.md) | 2:00 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-22](../courses/course-10-selling-ai-agents/topics/22-التوقيع-بالمحتوى.md) | 3:11 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C10-02](../courses/course-10-selling-ai-agents/topics/02-أول-عميل-والdm.md) — أول عميل والـDM (الموضع 05:00 (فيديو ١))

**الفرق بين التغطيات:** كورس ١٠-٠٢ هو الأدق (رسالة DM حقيقية وردود حقيقية). كورس ١٠-٠٥ (Upwork/إيميل بارد)، ١٠-٢٠ (٦ قنوات بأرقام)، ١٠-٢٢ (محتوى)، ١٠-٠١ (تصحيح التوقعات)، ١٠-٠٤ (مكالمة مسجّلة).

**قبلها:** K64 العرض والتسعير على القيمة

**بتفتح:** K66 التشغيل والتوسع وحسابات البيزنس

**المرحلة:** ١٢

### K66 — التشغيل والتوسع وحسابات البيزنس

**Operations & unit economics** · `K66`

**التعريف:** من أول عميل لبيزنس بيكرر نفسه: منتجة الخدمة، أرقام واضحة، وتشغيل بعد التسليم.

**فين بيتغطى:**

| الموضوع | الموضع في الفيديو | الكورس | التغطية |
|---|---|---|---|
| [C10-08](../courses/course-10-selling-ai-agents/topics/08-التشغيل-والتوسع.md) | 6:28 (فيديو ١) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-16](../courses/course-10-selling-ai-agents/topics/16-حسابات-البيزنس.md) | 00:00 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-17](../courses/course-10-selling-ai-agents/topics/17-بيع-مهارتك-والاحتفاظ.md) | 24:00 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |
| [C10-21](../courses/course-10-selling-ai-agents/topics/21-المنتجة-١٢-مرحلة.md) | 2:29 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | **النسخة الأكمل** |
| [C10-23](../courses/course-10-selling-ai-agents/topics/23-تجميع-الخطة.md) | 3:32 (فيديو ٣) | بيع وبناء وكلاء الـAI — ٣ قنوات | تغطية إضافية |

**النسخة الأكمل:** [C10-21](../courses/course-10-selling-ai-agents/topics/21-المنتجة-١٢-مرحلة.md) — المنتجة: ١٢ مرحلة (الموضع 2:29 (فيديو ٣))

**الفرق بين التغطيات:** كورس ١٠-٢١ (المنتجة ١٢ مرحلة) و١٠-١٦ (حسبة ٣×١٠ آلاف) و١٠-٢٣ (تجميع الخطة) و١٠-٠٨ (تشغيل وأرقام حقيقية).

**قبلها:** K65 جلب العملاء

**بتفتح:** مفيش

**المرحلة:** ١٢

</div>
