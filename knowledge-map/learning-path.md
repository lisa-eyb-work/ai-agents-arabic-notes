<div dir="rtl" align="right">

# مسار التعلّم — ترتيب واحد للستة كورسات
**إيه ده:** ترتيب مقترح مبني على المتطلبات في `map.json`، مش على ترتيب الكورسات ولا على الأبجدية. كل مرحلة بتفترض إن اللي قبلها اتعمل.

**إزاي تقراه:** عمود «اقرأ من» هو النسخة الأكمل للمفهوم. عمود «بديل» هو نفس الفكرة في كورس تاني — استخدمه لو الكورس الأول مش متاح أو عايز زاوية تانية.

**مصدر الملف:** مولّد من `map.json` بـ`build.py`.

## المسار في جدول واحد

| المرحلة | الاسم | الهدف | المفاهيم |
|---|---|---|---|
| **٠** | الأساسيات اللي كل حاجة بتفترضها | تفهم الموديل بيتعامل مع إيه، وتقدر تقرا كود بايثون. | K01 · K06 · K03 · K04 |
| **١** | جوه الموديل واختياره | تعرف ليه الموديل بيهلوس، وإزاي تختار واحد لمشروعك. | K02 · K05 |
| **٢** | الحوار مع الموديل: برومبت وسياق | تطلع نتيجة مضبوطة من نفس الموديل، وتفهم الفرق بين سؤال ونظام. | K13 · K14 · K15 |
| **٣** | LangChain: أدوات البناء الأساسية | توصّل الخطوات وتدير القوالب والذاكرة. | K24 · K25 · K26 |
| **٤** | الوكيل إيه | تفكيك الوكيل لمكوناته وتشوف أول أداة بتخلّيه يعمل حاجة. | K43 · K27 |
| **٥** | RAG: تعليم الموديل معرفتك | تبني خط استرجاع كامل من مستنداتك وتجاوب بمصادر. | K16 · K17 · K18 · K19 · K20 |
| **٦** | الاسترجاع المتقدم وLlamaIndex | تحسّن جودة اللي بيترجع، وتستخدم إطار متخصص في الفهرسة. | K21 · K22 |
| **٧** | حلقة الوكيل والتحكم والأمان | تشغّل الحلقة، وتحط حدود قبل الفعل، وتخلي الوكيل يفتكر. | K12 · K28 · K29 · K30 · K31 · K32 · K33 · K34 |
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
| 1 | **K01** خريطة AI/ML/DL/GenAI | [C06-01](../courses/course-06-ai-engineering-full-course/topics/01-من-ai-لل-generative-ai.md) | [C07-01](../courses/course-07-simplilearn-agentic-ai/topics/01-المقدمة-وأساسيات-ai.md) · [C07-14](../courses/course-07-simplilearn-agentic-ai/topics/14-أساسيات-هندسة-الai.md) | — |
| 2 | **K06** Python للـAI | [C07-15](../courses/course-07-simplilearn-agentic-ai/topics/15-python-لل-ai.md) | — | — |
| 3 | **K03** التوكنة ونافذة السياق | [C07-02](../courses/course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) | [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) · [C06-03](../courses/course-06-ai-engineering-full-course/topics/03-ال-decoder-والتوليد.md) · [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | K01 |
| 4 | **K04** الـLLM كتوقّع للكلمة وحدوده | [C07-02](../courses/course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) | [C10-09](../courses/course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) | K03 |

## المرحلة ١ — جوه الموديل واختياره

**الهدف:** تعرف ليه الموديل بيهلوس، وإزاي تختار واحد لمشروعك.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K02** الـTransformer والـAttention | [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) | [C06-03](../courses/course-06-ai-engineering-full-course/topics/03-ال-decoder-والتوليد.md) · [C07-19](../courses/course-07-simplilearn-agentic-ai/topics/19-التعلّم-العميق-و-pytorch.md) | K01 |
| 2 | **K05** الـFoundation Models واختيار الموديل | [C06-04](../courses/course-06-ai-engineering-full-course/topics/04-ال-foundation-models-واختيار-الموديل.md) | [C04-02](../courses/course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) | K01 |

## المرحلة ٢ — الحوار مع الموديل: برومبت وسياق

**الهدف:** تطلع نتيجة مضبوطة من نفس الموديل، وتفهم الفرق بين سؤال ونظام.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K13** هندسة البرومبت | [C06-07](../courses/course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) | [C07-03](../courses/course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) · [C07-21](../courses/course-07-simplilearn-agentic-ai/topics/21-الذكاء-التوليدي-وهندسة-البرومبت.md) · [C10-09](../courses/course-10-selling-ai-agents/topics/09-الأساسيات-مكونات-الوكيل.md) | K04 |
| 2 | **K14** هندسة السياق | [C07-03](../courses/course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) | [C04-08](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) · [C04-12](../courses/course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md) | K13 |
| 3 | **K15** قوالب البرومبت | [C06-07](../courses/course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) | [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) · [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | K13 |

## المرحلة ٣ — LangChain: أدوات البناء الأساسية

**الهدف:** توصّل الخطوات وتدير القوالب والذاكرة.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K24** LangChain: إيه وليه | [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | [C04-02](../courses/course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) · [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | K05 |
| 2 | **K25** السلاسل وLCEL | [C06-09](../courses/course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) | [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) · [C06-10](../courses/course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) · [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | K24 · K15 |
| 3 | **K26** ذاكرة LangChain | [C06-08](../courses/course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) | [C07-04](../courses/course-07-simplilearn-agentic-ai/topics/04-langchain-والسلاسل.md) | K25 · K03 |

## المرحلة ٤ — الوكيل إيه

**الهدف:** تفكيك الوكيل لمكوناته وتشوف أول أداة بتخلّيه يعمل حاجة.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K43** تشريح الوكيل | [C04-01](../courses/course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) | [C06-12](../courses/course-06-ai-engineering-full-course/topics/12-أدوات-الوكلاء-apify-و-math-و-sql.md) · [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) · [C08-05](../courses/course-08-eval-self-improvement/topics/05-المشروع-وكيل-استرجاع.md) | K04 |
| 2 | **K27** الأدوات (tools) | [C04-03](../courses/course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) | [C06-10](../courses/course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) · [C06-12](../courses/course-06-ai-engineering-full-course/topics/12-أدوات-الوكلاء-apify-و-math-و-sql.md) · [C08-07](../courses/course-08-eval-self-improvement/topics/07-الأدوات-والوكيل-والذاكرة.md) | K24 · K04 |

## المرحلة ٥ — RAG: تعليم الموديل معرفتك

**الهدف:** تبني خط استرجاع كامل من مستنداتك وتجاوب بمصادر.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K16** ليه RAG | [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | [C04-03](../courses/course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) · [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | K03 · K04 |
| 2 | **K17** التضمينات | [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | [C06-02](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) · [C07-05](../courses/course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) · [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | K03 |
| 3 | **K18** التقطيع (chunking) | [C06-06](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) | [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) · [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | K16 |
| 4 | **K19** قواعد المتجهات | [C06-06](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) | [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) · [C07-05](../courses/course-07-simplilearn-agentic-ai/topics/05-التضمينات-وقواعد-المتجهات.md) · [C07-23](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md) | K17 |
| 5 | **K20** خط RAG الكامل | [C04-04](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | [C04-05](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) · [C06-05](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) · [C06-10](../courses/course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) | K16 · K17 · K18 · K19 · K15 · K25 |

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
| 2 | **K28** create_agent والـharness | [C04-06](../courses/course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) | — | K25 · K27 |
| 3 | **K29** الـMiddleware | [C04-08](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) | — | K28 |
| 4 | **K30** الـGuardrails | [C04-10](../courses/course-04-asadullah-agentic-ai-12h/topics/10-الـguardrails.md) | [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) · [C07-11](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) · [C07-13](../courses/course-07-simplilearn-agentic-ai/topics/13-أسئلة-المقابلات.md) | K28 · K12 |
| 5 | **K31** Human-in-the-loop | [C04-19](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) | [C04-09](../courses/course-04-asadullah-agentic-ai-12h/topics/09-human-in-the-loop.md) · [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | K28 |
| 6 | **K32** الذاكرة في أنظمة الوكلاء | [C04-18](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) | [C04-07](../courses/course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) · [C04-11](../courses/course-04-asadullah-agentic-ai-12h/topics/11-الذاكرة-قصيرة-وطويلة-المدى.md) · [C07-07](../courses/course-07-simplilearn-agentic-ai/topics/07-الوكيل-بذاكرة-وبيئة-العمل.md) | K26 · K28 |
| 7 | **K33** الـRuntime وهندسة السياق في الوكيل | [C04-12](../courses/course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md) | — | K28 · K14 |
| 8 | **K34** الستريمنج ومعالجة الأخطاء | [C04-21](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) | [C04-07](../courses/course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) | K28 |

## المرحلة ٨ — LangGraph: التحكم الكامل

**الهدف:** تبني تدفق بحالة وفروع واستئناف، وتفهم اللي بيحصل جوه الـgraph.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K35** ليه graph + state | [C04-14](../courses/course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) | [C04-15](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) · [C09-06](../courses/course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) | K28 |
| 2 | **K36** الحالة والـreducers والتوجيه الشرطي | [C04-15](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) | [C09-07](../courses/course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md) | K35 |
| 3 | **K37** Tool calling وToolNode | [C04-16](../courses/course-04-asadullah-agentic-ai-12h/topics/16-tool-calling-و-toolnode.md) | — | K36 · K27 |
| 4 | **K38** التنفيذ المتوازي | [C04-17](../courses/course-04-asadullah-agentic-ai-12h/topics/17-التنفيذ-المتوازي.md) | [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | K36 |
| 5 | **K39** الـCheckpointing وtime travel | [C04-18](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) | [C04-19](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) · [C04-20](../courses/course-04-asadullah-agentic-ai-12h/topics/20-time-travel-وفحص-الحالة.md) | K36 · K32 |
| 6 | **K40** الـSubgraph | [C04-21](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) | — | K36 |
| 7 | **K41** الـSend API وmap-reduce | [C04-22](../courses/course-04-asadullah-agentic-ai-12h/topics/22-send-api-والتوجيه-الديناميكي.md) | — | K36 · K38 |

## المرحلة ٩ — أنماط الوكلاء وتعددهم

**الهدف:** تختار النمط المناسب (ReAct، تخطيط، مشرف، فريق) وتوصّل أدوات بمعيار.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K44** ReAct | [C04-24](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) | — | K37 |
| 2 | **K45** Planner-Executor | [C04-24](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) | [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | K44 |
| 3 | **K46** Supervisor (تعدد وكلاء) | [C04-25](../courses/course-04-asadullah-agentic-ai-12h/topics/25-نظام-متعدد-الوكلاء-بمشرف.md) | [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) · [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) · [C10-13](../courses/course-10-selling-ai-agents/topics/13-مساعد-تنفيذي-على-telegram.md) | K36 · K44 |
| 4 | **K47** Reflection وEvaluator-Optimizer | [C04-26](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) | [C07-13](../courses/course-07-simplilearn-agentic-ai/topics/13-أسئلة-المقابلات.md) · [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) | K44 |
| 5 | **K48** Handoffs | [C04-26](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) | — | K46 |
| 6 | **K49** CrewAI | [C06-11](../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md) | [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) · [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | K43 |
| 7 | **K50** مقارنة الأطر | [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) | [C06-11](../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md) | K49 · K35 |
| 8 | **K51** MCP | [C04-13](../courses/course-04-asadullah-agentic-ai-12h/topics/13-mcp.md) | [C07-10](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) | K27 |
| 9 | **K23** Agentic RAG | [C04-23](../courses/course-04-asadullah-agentic-ai-12h/topics/23-agentic-rag.md) | [C07-06](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) | K20 · K27 · K28 |
| 10 | **K52** وكلاء Amazon Bedrock | [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) | — | K43 · K27 |
| 11 | **K53** تحديات الأتمتة والمتصفح | [C07-09](../courses/course-07-simplilearn-agentic-ai/topics/09-تحديات-الأتمتة-والأدوات.md) | [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) | K43 |

## المرحلة ١٠ — التقييم والمراقبة

**الهدف:** تقيس الوكيل وتشوف كل خطوة، وتعرف امتى الجواب غلط.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K54** RSI والتقييم كسقف | [C08-01](../courses/course-08-eval-self-improvement/topics/01-rsi-والتلات-أسئلة.md) | [C08-02](../courses/course-08-eval-self-improvement/topics/02-الأربع-حاجات-اللي-بتتغير.md) · [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) · [C08-04](../courses/course-08-eval-self-improvement/topics/04-فين-بتدفع-والمعايير.md) | K43 |
| 2 | **K55** مقاييس التقييم (DeepEval) | [C08-09](../courses/course-08-eval-self-improvement/topics/09-المقاييس-السبعة.md) | [C07-11](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) · [C08-05](../courses/course-08-eval-self-improvement/topics/05-المشروع-وكيل-استرجاع.md) · [C08-06](../courses/course-08-eval-self-improvement/topics/06-الإعداد-وهيكل-المشروع.md) | K54 · K37 |
| 3 | **K56** المراقبة والتتبع | [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | [C07-08](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) · [C08-03](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) | K28 |
| 4 | **K57** التنفيذ الآمن في البرودكشن | [C04-27](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | — | K30 · K31 · K56 |

## المرحلة ١١ — من السكربت للمنتج

**الهدف:** تحوّل الوكيل لخدمة منشورة بواجهة ومصادقة وأتمتة.

| # | المفهوم | اقرأ من | بديل | المتطلب |
|---|---|---|---|---|
| 1 | **K58** من السكربت للنشر | [C07-22](../courses/course-07-simplilearn-agentic-ai/topics/22-llm-apis-و-fastapi.md) | [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) · [C07-25](../courses/course-07-simplilearn-agentic-ai/topics/25-الأخلاق-والنشر-والمسار-الوظيفي.md) | K06 |
| 2 | **K59** الميكروسيرفس والـGateway | [C09-02](../courses/course-09-multi-agent-platform-mern/topics/02-الهيكل-والميكروسيرفس-والgateway.md) | [C09-01](../courses/course-09-multi-agent-platform-mern/topics/01-نظرة-على-المشروع.md) | K58 |
| 3 | **K60** المصادقة والسيشن | [C09-03](../courses/course-09-multi-agent-platform-mern/topics/03-تسجيل-الدخول-والسيشن.md) | [C09-04](../courses/course-09-multi-agent-platform-mern/topics/04-redis-والسيشن-والحماية.md) | K59 |
| 4 | **K61** الشات والواجهة | [C09-05](../courses/course-09-multi-agent-platform-mern/topics/05-خدمة-الشات.md) | [C09-08](../courses/course-09-multi-agent-platform-mern/topics/08-الواجهة-والسايدبار.md) · [C09-09](../courses/course-09-multi-agent-platform-mern/topics/09-الرسائل-والإدخال-وذاكرة-redis.md) · [C09-10](../courses/course-09-multi-agent-platform-mern/topics/10-العنوان-ووكيل-البحث-والعرض.md) | K59 |
| 5 | **K62** n8n وZapier والربط بين الأدوات | [C07-12](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) | [C10-06](../courses/course-10-selling-ai-agents/topics/06-البناء-التقني-الكامل.md) · [C10-12](../courses/course-10-selling-ai-agents/topics/12-speed-to-lead.md) · [C10-13](../courses/course-10-selling-ai-agents/topics/13-مساعد-تنفيذي-على-telegram.md) | K43 |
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
| 4 | **K10** معالجة اللغة الطبيعية | [C07-20](../courses/course-07-simplilearn-agentic-ai/topics/20-معالجة-اللغة-الطبيعية.md) | — | K06 |
| 5 | **K11** الوسائط المتعددة | [C07-24](../courses/course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) | [C06-13](../courses/course-06-ai-engineering-full-course/topics/13-hugging-face.md) | K10 |

---

**اللي مش في المسار:** الكورس ١ و٢ و٣ (neonlearn، سارة غانم، Mayank) بره نطاق الخريطة — الخريطة دي للستة كورسات اللي جت من الـ١١ فيديو. 

</div>
