<div dir="rtl" align="right">

# مسار باني الوكلاء (Agent Builder) — من أول سكربت لوكيل إنتاجي متقيّم ومنشور

من إعداد أحمد عبدالله

## لمين المسار ده؟

- بيكتب بايثون براحة وعايز يبني أنظمة وكلاء حقيقية مش ديموهات.
- عايز يغطي العمق: LangChain وRAG وLangGraph وتعدد وكلاء وتقييم ونشر.
- هدفه شغل أو منتج، مش مجرد فهم عام.

**المدة (تقدير مقترح مني):** ١٢ أسبوع، من ٨ لـ١٠ ساعات أسبوعيًا. ده أتقل مسار في الأربعة؛ لو وقتك أقل مدّه على ١٨–٢٤ أسبوع بنفس الترتيب.

**متطلبات قبل البدء:** أساسيات بايثون وJSON وAPIs. لو مش واثق فيها، خلّص أول ٤ أسابيع من [مسار المبتدئ](beginner.md) الأول. المسار ده ماشي على ترتيب [خريطة المعرفة](../knowledge-map/learning-path.md) نفسه (المراحل ٠–١١)، و[مسارات التعلّم السريعة](../LEARNING-PATH.md) و[الخرائط الذهنية](../assets/mindmaps/README.md) مرجعك البصري طول الطريق. والمثال الحي اللي تقيس عليه شغلك: [الإيجنت الحي — وكيل خدمة عملاء](https://eyb-agent-console.pages.dev)، خصوصًا في أسابيع الـRAG والحماية والنشر.

## الجدول الأسبوعي

| الأسبوع | مراحل خريطة المعرفة | اقرأ من | طبّق | المخرج اللي يثبت إنك خلصت |
|---|---|---|---|---|
| ١ | ٠ (الأساسيات) + ١ (جوه الموديل) | [Python للـAI](../courses/course-07-simplilearn-agentic-ai/topics/15-python-لل-ai.md) · [جوه الـTransformer](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md) · [الـFoundation Models واختيار الموديل](../courses/course-06-ai-engineering-full-course/topics/04-ال-foundation-models-واختيار-الموديل.md) · [موديلات مفتوحة vs مغلقة وOllama](../courses/course-03-mayank-agentic-ai-2027/topics/17-open-vs-closed-وollama.md) | اختار موديل لمشروع هتكمل بيه المسار كله ووثّق ليه (تكلفة/سرعة/جودة/خصوصية)، وشغّله من كودك | مستند قرار اختيار موديل + سكربت بيكلم الموديل المختار |
| ٢ | ٢ (برومبت وسياق) + ٣ (LangChain) | [هندسة البرومبت والسياق](../courses/course-07-simplilearn-agentic-ai/topics/03-هندسة-البرومبت-والسياق.md) · [البدء مع LangChain](../courses/course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) · [السلاسل Chains](../courses/course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) · [ذاكرة LangChain](../courses/course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) | ابنِ سلسلة LCEL بقالب برومبت وذاكرة محادثة ومخرجات منظمة (JSON متتحقق منه) | سلسلة شغالة بترجع مخرجات منظمة، واختبار بيتحقق من الحقول |
| ٣ | ٤ (الوكيل إيه) + ٧ (حلقة الوكيل) | [مقدمة وما هو Agentic AI](../courses/course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) · [الأدوات وما هو RAG](../courses/course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) · [الوكلاء في LangChain](../courses/course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) · [قالب مخطط الأداة](../templates/tool-schema.json) | حوّل سلسلة الأسبوع اللي فات لوكيل بأداتين أو تلاتة حقيقيين (بحث/حساب/قاعدة بيانات) | وكيل بيختار الأداة الصح لوحده في ١٠ طلبات اختبار موثقة |
| ٤ | ٥ (RAG) | [LangChain وRAG](../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) · [قواعد المتجهات والتقطيع](../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) · [تنفيذ RAG](../courses/course-04-asadullah-agentic-ai-12h/topics/04-تنفيذ-rag.md) | ابنِ خط RAG كامل على مستندات حقيقية: تقطيع وتضمين وفهرسة واسترجاع وإجابة بمصادر | وكيل بيجاوب من مستنداتك وبيذكر المصدر، وبيعترف لما الإجابة مش موجودة |
| ٥ | ٦ (استرجاع متقدم) + ٩ (Agentic RAG) | [سلسلة RAG وLCEL](../courses/course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) · [RAG وLlamaIndex](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) · [Agentic RAG](../courses/course-04-asadullah-agentic-ai-12h/topics/23-agentic-rag.md) | حسّن الاسترجاع (إعادة ترتيب/فلترة/تقطيع أحسن) وقارن قبل وبعد على نفس أسئلة الاختبار | جدول مقارنة قبل/بعد بأرقام، مش انطباع |
| ٦ | ٧ (تحكم وأمان وذاكرة) | [الـMiddleware](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md) · [الـGuardrails](../courses/course-04-asadullah-agentic-ai-12h/topics/10-الـguardrails.md) · [Human-in-the-loop](../courses/course-04-asadullah-agentic-ai-12h/topics/09-human-in-the-loop.md) · [الذاكرة قصيرة وطويلة المدى](../courses/course-04-asadullah-agentic-ai-12h/topics/11-الذاكرة-قصيرة-وطويلة-المدى.md) · [محور الحماية والتحكم](../topics/04-الحماية-والتحكم.md) | ضيف guardrails وموافقة بشرية قبل أي فعل حساس وذاكرة طويلة المدى، وجرّب كسرها | اختبارات كسر موثقة والوكيل بيوقف عند الأفعال الحساسة وبيطلب موافقة |
| ٧ | ٨ (LangGraph) | [LangGraph مقدمة](../courses/course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) · [أول Graph والحالة والتوجيه](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) · [Tool Calling وToolNode](../courses/course-04-asadullah-agentic-ai-12h/topics/16-tool-calling-و-toolnode.md) | أعد بناء وكيلك كـgraph بحالة وفروع شرطية بدل حلقة جاهزة | graph شغال ومرسوم/موثق عقدُه وفروعه |
| ٨ | ٨ (LangGraph متقدم) | [التنفيذ المتوازي](../courses/course-04-asadullah-agentic-ai-12h/topics/17-التنفيذ-المتوازي.md) · [الذاكرة في LangGraph](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) · [Interrupt وResume](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) · [الستريمنج والـSubgraph](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md) | ضيف checkpointing واستئناف بعد انقطاع وستريمنج للمخرجات | وكيل بيستأنف من مكان ما وقف بعد إعادة تشغيل، وده متجرّب وموثق |
| ٩ | ٩ (أنماط وتعدد وكلاء + MCP) | [ReAct وPlanner-Executor](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) · [نظام متعدد الوكلاء بمشرف](../courses/course-04-asadullah-agentic-ai-12h/topics/25-نظام-متعدد-الوكلاء-بمشرف.md) · [Reflection وHandoffs](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md) · [MCP](../courses/course-04-asadullah-agentic-ai-12h/topics/13-mcp.md) · [محور وكلاء متعددين](../topics/03-وكلاء-متعددين.md) | ابنِ نظام مشرف + وكيلين متخصصين على الأقل، ووصّل أداة خارجية عبر MCP | نظام متعدد شغال بيوزع المهام، وتسجيل لمهمة كاملة من أولها لآخرها |
| ١٠ | ١٠ (تقييم ومراقبة) | [RSI والتلات أسئلة](../courses/course-08-eval-self-improvement/topics/01-rsi-والتلات-أسئلة.md) · [حالات الفشل والتقييم](../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) · [المقاييس السبعة](../courses/course-08-eval-self-improvement/topics/09-المقاييس-السبعة.md) · [التنفيذ الآمن والمراقبة](../courses/course-04-asadullah-agentic-ai-12h/topics/27-التنفيذ-الآمن-والمراقبة.md) | ابنِ مجموعة اختبار ومقاييس تقييم لوكيلك، وشغّلها وسجّل خط الأساس | تقرير تقييم بأرقام وخط أساس تقدر تقارن بيه أي تحسين بعدين |
| ١١ | ١١ (من السكربت للمنتج) | [LLM APIs وFastAPI](../courses/course-07-simplilearn-agentic-ai/topics/22-llm-apis-و-fastapi.md) · [الهيكل والميكروسيرفس والـGateway](../courses/course-09-multi-agent-platform-mern/topics/02-الهيكل-والميكروسيرفس-والgateway.md) · [خدمة الوكيل وLangGraph](../courses/course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) | انشر وكيلك كخدمة API بواجهة بسيطة ومصادقة وحدود استخدام، وقارن تجربته بـ[الإيجنت الحي](https://eyb-agent-console.pages.dev) | رابط حي لوكيلك شغال من بره جهازك، وموثق إزاي يتشغّل ويتنشر |
| ١٢ | ١٠ + ١١ (تثبيت) و١٣ اختياري | [تجميع المقاييس والقرارات](../courses/course-08-eval-self-improvement/topics/10-تجميع-المقاييس-والقرارات.md) · [جاهزية البرودكشن](../courses/course-03-mayank-agentic-ai-2027/topics/18-جاهزية-البرودكشن.md) · ولو عايز عمق تقليدي: [تعلّم الآلة](../courses/course-07-simplilearn-agentic-ai/topics/18-تعلّم-الآلة.md) | دورة تحسين كاملة: قيّم، صلّح أكبر فشل، أعد التقييم، ووثّق الفرق. واكتب README لمشروعك | نسخة محسّنة بأرقام قبل/بعد + README يخلي أي حد يشغّل المشروع |

## Checklist التقدم

- [ ] الأسبوع ١: قرار اختيار الموديل موثق والموديل شغال من كودي
- [ ] الأسبوع ٢: سلسلة LCEL بمخرجات منظمة وذاكرة
- [ ] الأسبوع ٣: وكيل بأدوات حقيقية بيختار صح
- [ ] الأسبوع ٤: خط RAG كامل بإجابات بمصادر
- [ ] الأسبوع ٥: تحسين استرجاع مقاس بأرقام قبل/بعد
- [ ] الأسبوع ٦: guardrails وموافقة بشرية وذاكرة طويلة متجرّبين
- [ ] الأسبوع ٧: الوكيل معاد بناؤه كـLangGraph
- [ ] الأسبوع ٨: checkpointing واستئناف وستريمنج شغالين
- [ ] الأسبوع ٩: نظام متعدد الوكلاء بمشرف + أداة MCP
- [ ] الأسبوع ١٠: تقرير تقييم وخط أساس بأرقام
- [ ] الأسبوع ١١: الوكيل منشور كخدمة برابط حي
- [ ] الأسبوع ١٢: دورة تحسين مقاسة وREADME كامل

علّم على تقدمك العام في [قائمة التقدم الموحدة](progress-checklist.md). الخرائط الذهنية للمفاهيم المحورية (RAG، الأدوات، الذاكرة، Supervisor) في [assets/mindmaps](../assets/mindmaps/README.md).

**بعد ما تخلص:** عندك منتج يتباع — روح [البيع](selling.md). ولو عايز تتوسع في منصات كاملة، كورس ٩ في [خريطة المعرفة](../knowledge-map/learning-path.md) مرحلة ١١ هو خطوتك الجاية.

</div>
