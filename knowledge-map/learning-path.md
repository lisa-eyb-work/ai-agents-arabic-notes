<div dir="rtl" align="right">

# مسار التعلّم — ترتيب واحد للتسعة كورسات
**إيه ده:** ترتيب مقترح مبني على المتطلبات في `map.json`، مش على ترتيب الكورسات ولا على الأبجدية. كل مرحلة بتفترض إن اللي قبلها اتعمل.

**إزاي تقراه:** عمود «اقرأ من» هو النسخة الأكمل للمفهوم. عمود «بديل» هو نفس الفكرة في كورس تاني — استخدمه لو الكورس الأول مش متاح أو عايز زاوية تانية.

**مصدر الملف:** مولّد من `map.json` بـ`build.py`.

## المسار في جدول واحد

| المرحلة | الاسم | الهدف | المفاهيم |
|---|---|---|---|
| **٠** | الأساسيات اللي كل حاجة بتفترضها | تفهم الموديل بيتعامل مع إيه، وتقدر تقرا كود بايثون. | K01 · K68 · K06 · K69 · K03 · K04 |
| **١** | جوه الموديل واختياره | تعرف ليه الموديل بيهلوس، وإزاي تختار واحد لمشروعك. | K02 · K05 · K71 |
| **٢** | الحوار مع الموديل: برومبت وسياق | تطلع نتيجة مضبوطة من نفس الموديل، وتفهم الفرق بين سؤال ونظام. | K13 · K14 · K15 |
| **٣** | LangChain: أدوات البناء الأساسية | توصّل الخطوات وتدير القوالب والذاكرة. | K24 · K25 · K26 · K70 |
| **٤** | الوكيل إيه | تفكيك الوكيل لمكوناته وتشوف أول أداة بتخلّيه يعمل حاجة. | K72 · K43 · K27 |
| **٥** | RAG: تعليم الموديل معرفتك | تبني خط استرجاع كامل من مستنداتك وتجاوب بمصادر. | K16 · K17 · K18 · K19 · K20 |
| **٦** | الاسترجاع المتقدم وLlamaIndex | تحسّن جودة اللي بيترجع، وتستخدم إطار متخصص في الفهرسة. | K21 · K22 |
| **٧** | حلقة الوكيل والتحكم والأمان | تشغّل الحلقة، وتحط حدود قبل الفعل، وتخلي الوكيل يفتكر. | K12 · K28 · K67 · K29 · K30 · K31 · K32 · K33 · K34 |
| **٨** | LangGraph: التحكم الكامل | تبني تدفق بحالة وفروع واستئناف، وتفهم اللي بيحصل جوه الـgraph. | K35 · K36 · K37 · K38 · K39 · K40 · K41 |
| **٩** | أنماط الوكلاء وتعددهم | تختار النمط المناسب (ReAct، تخطيط، مشرف، فريق) وتوصّل أدوات بمعيار. | K44 · K45 · K46 · K47 · K48 · K49 · K50 · K51 · K23 · K52 · K53 |
| **١٠** | التقييم والمراقبة | تقيس الوكيل وتشوف كل خطوة، وتعرف امتى الجواب غلط. | K54 · K55 · K56 · K57 |
| **١١** | من السكربت للمنتج | تحوّل الوكيل لخدمة منشورة بواجهة ومصادقة وأتمتة. | K58 · K59 · K60 · K61 · K62 · K63 · K42 |
| **١٢** | البيع والتشغيل | تسعّر على القيمة وتجيب عملاء وتكرر الشغل. | K64 · K65 · K66 |
| **١٣** | اختياري — عمق تقليدي | لو هتشتغل على الموديلات نفسها مش عليها بس. | K07 · K08 · K09 · K10 · K11 |

## المرحلة ٠ — الأساسيات اللي كل حاجة بتفترضها

**الهدف:** تفهم الموديل بيتعامل مع إيه، وتقدر تقرا كود بايثون.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K01** خريطة AI/ML/DL/GenAI | [C06-01](../courses/course-06-ai-engineering-full-course/topics/01-من-ai-لل-generative-ai.md) | [C02-18](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) · [C03-01](../courses/course-03-mayank-agentic-ai-2027/topics/01-مقدمة-الكورس.md) · [C03-02](../courses/course-03-mayank-agentic-ai-2027/topics/02-الأتمتة-وAI-automation-وagents.md) | — |
| 2 | **K68** بيئة العمل والمفاتيح | [C02-03](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) | [C01-01](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-04](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/04-تثبيت-المكتبات.md) · [C02-05](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) | — |
| 3 | **K06** Python للـAI | [C07-15](../courses/course-07-simplilearn-agentic-ai/topics/15-python-لل-ai.md) | [C01-01](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-03](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) · [C02-06](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) | — |
| 4 | **K69** JSON | [C03-08](../courses/course-03-mayank-agentic-ai-2027/topics/08-json.md) | — | — |
| 5 | **K03** التوكنة ونافذة السياق | [C07-02](../courses/course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) | [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) · [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) · [C06-03](../courses/course-06-ai-engineering-full-course/topics/03-ال-decoder-والتوليد.md) | K01 |
| 6 | **K04** الـLLM كتوقّع للكلمة وحدوده | [C07-02](../courses/course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) | [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) · [C10-09](../courses/course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) | K03 |

## المرحلة ١ — جوه الموديل واختياره

**الهدف:** تعرف ليه الموديل بيهلوس، وإزاي تختار واحد لمشروعك.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K02** الـTransformer والـAttention | [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) | [C06-03](../courses/course-06-ai-engineering-full-course/topics/03-ال-decoder-والتوليد.md) · [C07-19](../courses/course-07-simplilearn-agentic-ai/topics/19-التعلّم-العميق-و-pytorch.md) | K01 |
| 2 | **K05** الـFoundation Models واختيار الموديل | [C06-04](../courses/course-06-ai-engineering-full-course/topics/04-ال-foundation-models-واختيار-الموديل.md) | [C04-02](../courses/course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) | K01 |
| 3 | **K71** موديلات مفتوحة vs مغلقة | [C03-17](../courses/course-03-mayank-agentic-ai-2027/topics/17-open-vs-closed-وollama.md) | — | K05 |

## المرحلة ٢ — الحوار مع الموديل: برومبت وسياق

**الهدف:** تطلع نتيجة مضبوطة من نفس الموديل، وتفهم الفرق بين سؤال ونظام.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K13** هندسة البرومبت | [C06-07](../courses/course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) | [C01-03](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-12](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) · [C07-03](../courses/course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) | K04 |
| 2 | **K14** هندسة السياق | [C07-03](../courses/course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) | [C04-08](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) · [C04-12](../courses/course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md) | K13 |
| 3 | **K15** قوالب البرومبت | [C06-07](../courses/course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) | [C01-07](../courses/course-01-neonlearn-ai-engineering/README.md) · [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) · [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | K13 |

## المرحلة ٣ — LangChain: أدوات البناء الأساسية

**الهدف:** توصّل الخطوات وتدير القوالب والذاكرة.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K24** LangChain: إيه وليه | [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | [C04-02](../courses/course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) · [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | K05 |
| 2 | **K25** السلاسل وLCEL | [C06-09](../courses/course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) | [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) · [C06-10](../courses/course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) · [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | K24 · K15 |
| 3 | **K26** ذاكرة LangChain | [C06-08](../courses/course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) | [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) · [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | K25 · K03 |
| 4 | **K70** APIs وأكواد الحالة والتكلفة | [C03-09](../courses/course-03-mayank-agentic-ai-2027/topics/09-apis-تشبيه-المطعم.md) | [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-05](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) · [C03-10](../courses/course-03-mayank-agentic-ai-2027/topics/10-مفاتيح-API-وأكواد-الحالة-والتكلفة.md) | K68 · K69 |

## المرحلة ٤ — الوكيل إيه

**الهدف:** تفكيك الوكيل لمكوناته وتشوف أول أداة بتخلّيه يعمل حاجة.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K72** الشات بوت من الصفر | [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) | — | K03 · K04 |
| 2 | **K43** تشريح الوكيل | [C04-01](../courses/course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) | [C01-06](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-01](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) · [C02-02](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) | K04 |
| 3 | **K27** الأدوات (tools) | [C04-03](../courses/course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) | [C01-06](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-07](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) · [C02-14](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) | K24 · K04 |

## المرحلة ٥ — RAG: تعليم الموديل معرفتك

**الهدف:** تبني خط استرجاع كامل من مستنداتك وتجاوب بمصادر.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K16** ليه RAG | [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | [C01-05](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-13](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) · [C04-03](../courses/course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) | K03 · K04 |
| 2 | **K17** التضمينات | [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | [C01-04](../courses/course-01-neonlearn-ai-engineering/README.md) · [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) · [C07-05](../courses/course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) | K03 |
| 3 | **K18** التقطيع (chunking) | [C06-06](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) | [C01-05](../courses/course-01-neonlearn-ai-engineering/README.md) · [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) · [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | K16 |
| 4 | **K19** قواعد المتجهات | [C06-06](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) | [C01-05](../courses/course-01-neonlearn-ai-engineering/README.md) · [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) · [C07-05](../courses/course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) | K17 |
| 5 | **K20** خط RAG الكامل | [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | [C01-05](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-13](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) · [C03-14](../courses/course-03-mayank-agentic-ai-2027/topics/14-rag.md) | K16 · K17 · K18 · K19 · K15 · K25 |

## المرحلة ٦ — الاسترجاع المتقدم وLlamaIndex

**الهدف:** تحسّن جودة اللي بيترجع، وتستخدم إطار متخصص في الفهرسة.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K21** الاسترجاع المتقدم | [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) · [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | K20 |
| 2 | **K22** LlamaIndex | [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | K20 |

## المرحلة ٧ — حلقة الوكيل والتحكم والأمان

**الهدف:** تشغّل الحلقة، وتحط حدود قبل الفعل، وتخلي الوكيل يفتكر.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K12** الأخلاق والمسؤولية والخصوصية | [C07-11](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) | [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) · [C07-25](../courses/course-07-simplilearn-agentic-ai/topics/25-الأخلاق-والنشر-والمسار-الوظيفي.md) | — |
| 2 | **K28** create_agent والـharness | [C04-06](../courses/course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) | [C01-06](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-06](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) · [C03-12](../courses/course-03-mayank-agentic-ai-2027/topics/12-من-api-call-لوكيل.md) | K25 · K27 |
| 3 | **K67** المخرجات المنظمة | [C01-07](../courses/course-01-neonlearn-ai-engineering/README.md) | — | K15 |
| 4 | **K29** الـMiddleware | [C04-08](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) | [C01-09](../courses/course-01-neonlearn-ai-engineering/README.md) | K28 |
| 5 | **K30** الـGuardrails | [C04-10](../courses/course-04-asadullah-agentic-ai-12h/topics/10-الـguardrails.md) | [C02-09](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) · [C02-16](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) · [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | K28 · K12 |
| 6 | **K31** Human-in-the-loop | [C04-19](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) | [C04-09](../courses/course-04-asadullah-agentic-ai-12h/topics/09-human-in-the-loop.md) · [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | K28 |
| 7 | **K32** الذاكرة في أنظمة الوكلاء | [C04-18](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) | [C01-08](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-10](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) · [C04-07](../courses/course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) | K26 · K28 |
| 8 | **K33** الـRuntime وهندسة السياق في الوكيل | [C04-12](../courses/course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md) | — | K28 · K14 |
| 9 | **K34** الستريمنج ومعالجة الأخطاء | [C04-21](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) | [C01-02](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-17](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) · [C04-07](../courses/course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) | K28 |

## المرحلة ٨ — LangGraph: التحكم الكامل

**الهدف:** تبني تدفق بحالة وفروع واستئناف، وتفهم اللي بيحصل جوه الـgraph.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K35** ليه graph + state | [C04-14](../courses/course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) | [C01-10](../courses/course-01-neonlearn-ai-engineering/README.md) · [C04-15](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) · [C09-06](../courses/course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) | K28 |
| 2 | **K36** الحالة والـreducers والتوجيه الشرطي | [C04-15](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) | [C01-10](../courses/course-01-neonlearn-ai-engineering/README.md) · [C09-07](../courses/course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) | K35 |
| 3 | **K37** Tool calling وToolNode | [C04-16](../courses/course-04-asadullah-agentic-ai-12h/topics/16-tool-calling-و-toolnode.md) | — | K36 · K27 |
| 4 | **K38** التنفيذ المتوازي | [C04-17](../courses/course-04-asadullah-agentic-ai-12h/topics/17-التنفيذ-المتوازي.md) | [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | K36 |
| 5 | **K39** الـCheckpointing وtime travel | [C04-18](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) | [C01-08](../courses/course-01-neonlearn-ai-engineering/README.md) · [C04-19](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) · [C04-20](../courses/course-04-asadullah-agentic-ai-12h/topics/20-time-travel-وفحص-الحالة.md) | K36 · K32 |
| 6 | **K40** الـSubgraph | [C04-21](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) | — | K36 |
| 7 | **K41** الـSend API وmap-reduce | [C04-22](../courses/course-04-asadullah-agentic-ai-12h/topics/22-send-api-والتوجيه-الديناميكي.md) | — | K36 · K38 |

## المرحلة ٩ — أنماط الوكلاء وتعددهم

**الهدف:** تختار النمط المناسب (ReAct، تخطيط، مشرف، فريق) وتوصّل أدوات بمعيار.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K44** ReAct | [C04-24](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) | — | K37 |
| 2 | **K45** Planner-Executor | [C04-24](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) | [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | K44 |
| 3 | **K46** Supervisor (تعدد وكلاء) | [C04-25](../courses/course-04-asadullah-agentic-ai-12h/topics/25-نظام-متعدد-الوكلاء-بمشرف.md) | [C01-11](../courses/course-01-neonlearn-ai-engineering/README.md) · [C02-08](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) · [C03-16](../courses/course-03-mayank-agentic-ai-2027/topics/16-أنظمة-متعددة-الوكلاء.md) | K36 · K44 |
| 4 | **K47** Reflection وEvaluator-Optimizer | [C04-26](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) | [C07-13](../courses/course-07-simplilearn-agentic-ai/topics/13-أسئلة-المقابلات.md) · [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) | K44 |
| 5 | **K48** Handoffs | [C04-26](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) | — | K46 |
| 6 | **K49** CrewAI | [C06-11](../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md) | [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) · [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | K43 |
| 7 | **K50** مقارنة الأطر | [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) | [C06-11](../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md) | K49 · K35 |
| 8 | **K51** MCP | [C04-13](../courses/course-04-asadullah-agentic-ai-12h/topics/13-mcp.md) | [C01-06](../courses/course-01-neonlearn-ai-engineering/README.md) · [C03-13](../courses/course-03-mayank-agentic-ai-2027/topics/13-mcp.md) · [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) | K27 |
| 9 | **K23** Agentic RAG | [C04-23](../courses/course-04-asadullah-agentic-ai-12h/topics/23-agentic-rag.md) | [C02-18](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) · [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | K20 · K27 · K28 |
| 10 | **K52** وكلاء Amazon Bedrock | [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | — | K43 · K27 |
| 11 | **K53** تحديات الأتمتة والمتصفح | [C07-09](../courses/course-07-simplilearn-agentic-ai/topics/09-تحديات-الأتمتة-والأدوات.md) | [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) | K43 |

## المرحلة ١٠ — التقييم والمراقبة

**الهدف:** تقيس الوكيل وتشوف كل خطوة، وتعرف امتى الجواب غلط.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K54** RSI والتقييم كسقف | [C08-01](../courses/course-08-eval-self-improvement/topics/01-rsi-والتلات-أسئلة.md) | [C08-02](../courses/course-08-eval-self-improvement/topics/02-الأربع-حاجات-اللي-بتتغير.md) · [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) · [C08-04](../courses/course-08-eval-self-improvement/topics/04-فين-بتدفع-والمعايير.md) | K43 |
| 2 | **K55** مقاييس التقييم (DeepEval) | [C08-09](../courses/course-08-eval-self-improvement/topics/09-المقاييس-السبعة.md) | [C02-15](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/15-اختبار-الوكيل.md) · [C07-11](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) · [C08-05](../courses/course-08-eval-self-improvement/topics/05-المشروع-وكيل-استرجاع.md) | K54 · K37 |
| 3 | **K56** المراقبة والتتبع | [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) · [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) | K28 |
| 4 | **K57** التنفيذ الآمن في البرودكشن | [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | [C02-17](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) · [C03-18](../courses/course-03-mayank-agentic-ai-2027/topics/18-جاهزية-البرودكشن.md) | K30 · K31 · K56 |

## المرحلة ١١ — من السكربت للمنتج

**الهدف:** تحوّل الوكيل لخدمة منشورة بواجهة ومصادقة وأتمتة.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K58** من السكربت للنشر | [C07-22](../courses/course-07-simplilearn-agentic-ai/topics/22-llm-apis-و-fastapi.md) | [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) · [C07-25](../courses/course-07-simplilearn-agentic-ai/topics/25-الأخلاق-والنشر-والمسار-الوظيفي.md) | K06 |
| 2 | **K59** الميكروسيرفس والـGateway | [C09-02](../courses/course-09-multi-agent-platform-mern/topics/02-الهيكل-والميكروسيرفس-والgateway.md) | [C09-01](../courses/course-09-multi-agent-platform-mern/topics/01-نظرة-على-المشروع.md) | K58 |
| 3 | **K60** المصادقة والسيشن | [C09-03](../courses/course-09-multi-agent-platform-mern/topics/03-تسجيل-الدخول-والسيشن.md) | [C09-04](../courses/course-09-multi-agent-platform-mern/topics/04-redis-والسيشن-والحماية.md) | K59 |
| 4 | **K61** الشات والواجهة | [C09-05](../courses/course-09-multi-agent-platform-mern/topics/05-خدمة-الشات.md) | [C09-08](../courses/course-09-multi-agent-platform-mern/topics/08-الواجهة-والسايدبار.md) · [C09-09](../courses/course-09-multi-agent-platform-mern/topics/09-الرسائل-والإدخال-وذاكرة-redis.md) · [C09-10](../courses/course-09-multi-agent-platform-mern/topics/10-العنوان-ووكيل-البحث-والعرض.md) | K59 |
| 5 | **K62** n8n وZapier والربط بين الأدوات | [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) | [C02-11](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) · [C02-12](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) · [C02-13](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) | K43 |
| 6 | **K63** منصات بناء الوكلاء | [C10-11](../courses/course-10-selling-ai-agents/topics/11-voice-agent-لمكتب-محامين.md) | [C10-03](../courses/course-10-selling-ai-agents/topics/03-بناء-الديمو-وحضور-المكالمة.md) · [C10-06](../courses/course-10-selling-ai-agents/topics/06-البناء-التقني-الكامل.md) · [C10-10](../courses/course-10-selling-ai-agents/topics/10-أول-وكيل-voiceflow.md) | K43 · K13 · K30 |
| 7 | **K42** LangGraph في خدمة إنتاجية | [C09-07](../courses/course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) | [C09-01](../courses/course-09-multi-agent-platform-mern/topics/01-نظرة-على-المشروع.md) · [C09-06](../courses/course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) | K35 · K36 |

## المرحلة ١٢ — البيع والتشغيل

**الهدف:** تسعّر على القيمة وتجيب عملاء وتكرر الشغل.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K64** العرض والتسعير على القيمة | [C10-15](../courses/course-10-selling-ai-agents/topics/15-بيع-الأنظمة-والتسعير.md) | [C10-04](../courses/course-10-selling-ai-agents/topics/04-مكالمة-البيع-الحقيقية.md) · [C10-07](../courses/course-10-selling-ai-agents/topics/07-الأخطاء-والنيش-والتسعير.md) · [C10-16](../courses/course-10-selling-ai-agents/topics/16-حسابات-البيزنس.md) | K43 |
| 2 | **K65** جلب العملاء | [C10-02](../courses/course-10-selling-ai-agents/topics/02-أول-عميل-والdm.md) | [C10-01](../courses/course-10-selling-ai-agents/topics/01-المقدمة-والتوقعات-الصح.md) · [C10-03](../courses/course-10-selling-ai-agents/topics/03-بناء-الديمو-وحضور-المكالمة.md) · [C10-04](../courses/course-10-selling-ai-agents/topics/04-مكالمة-البيع-الحقيقية.md) | K64 |
| 3 | **K66** التشغيل والتوسع وحسابات البيزنس | [C10-21](../courses/course-10-selling-ai-agents/topics/21-المنتجة-١٢-مرحلة.md) | [C10-08](../courses/course-10-selling-ai-agents/topics/08-التشغيل-والتوسع.md) · [C10-16](../courses/course-10-selling-ai-agents/topics/16-حسابات-البيزنس.md) · [C10-17](../courses/course-10-selling-ai-agents/topics/17-بيع-مهارتك-والاحتفاظ.md) | K65 |

## المرحلة ١٣ — اختياري — عمق تقليدي

**الهدف:** لو هتشتغل على الموديلات نفسها مش عليها بس.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K07** رياضيات وإحصاء وتحليل بيانات | [C07-16](../courses/course-07-simplilearn-agentic-ai/topics/16-رياضيات-وإحصاء.md) | [C07-17](../courses/course-07-simplilearn-agentic-ai/topics/17-pandas-وتحليل-البيانات.md) | K06 |
| 2 | **K08** تعلّم الآلة التقليدي وتقييمه | [C07-18](../courses/course-07-simplilearn-agentic-ai/topics/18-تعلّم-الآلة.md) | — | K07 |
| 3 | **K09** التعلّم العميق وPyTorch | [C07-19](../courses/course-07-simplilearn-agentic-ai/topics/19-التعلّم-العميق-و-pytorch.md) | — | K02 · K07 |
| 4 | **K10** معالجة اللغة الطبيعية | [C07-20](../courses/course-07-simplilearn-agentic-ai/topics/20-معالجة-اللغة-الطبيعية.md) | [C01-03](../courses/course-01-neonlearn-ai-engineering/README.md) | K06 |
| 5 | **K11** الوسائط المتعددة | [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | [C06-13](../courses/course-06-ai-engineering-full-course/topics/13-hugging-face.md) | K10 |

---

**اللي مش في المسار:** كورس ٥ (Aayush) بس — رقمه محجوز والفيديو مالوش كابشن، فمش في الريبو ولا في الخريطة لحد ما يوصل صوته أو تفريغه. الكورسات التسعة اللي في الريبو (١، ٢، ٣، ٤، ٦، ٧، ٨، ٩، ١٠) كلها داخلة في المسار ده. 

</div>
