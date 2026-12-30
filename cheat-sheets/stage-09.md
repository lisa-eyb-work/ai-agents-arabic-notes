<div dir="rtl" align="right" style="background:#ffffff;color:#111111">

# مرحلة ٩ — أنماط الوكلاء وتعددهم

*من إعداد أحمد عبدالله*

**الهدف:** تختار النمط المناسب (ReAct، تخطيط، مشرف، فريق) وتوصّل أدوات بمعيار.

## أهم المفاهيم

| المفهوم | يعني إيه |
|---|---|
| [K44 — ReAct](../knowledge-map/concepts.md#k44--react) | الموديل بيفكر (reason) وبينفّذ (act) بالتبادل لحد ما يوصل للجواب. |
| [K45 — Planner-Executor](../knowledge-map/concepts.md#k45--planner-executor) | وكيل بيحط خطة الأول، ووكيل (أو نفس الوكيل) بينفّذ خطواتها بالترتيب. |
| [K46 — Supervisor (تعدد وكلاء)](../knowledge-map/concepts.md#k46--supervisor-تعدد-وكلاء) | مشرف بيوزّع المهام على وكلاء متخصصين، ويقرر يكمل بأنهي وكيل لحد ما المهمة تخلص. |
| [K47 — Reflection وEvaluator-Optimizer](../knowledge-map/concepts.md#k47--reflection-وevaluator-optimizer) | المخرج بيتقيّم ويترجع يتصلّح في دورة، بدل ما يتسلّم من أول مرة. |
| [K48 — Handoffs](../knowledge-map/concepts.md#k48--handoffs) | تسليم المهمة من وكيل لوكيل تاني مع السياق اللي محتاجه. |
| [K49 — CrewAI](../knowledge-map/concepts.md#k49--crewai) | فريق وكلاء بأدوار وأهداف، ومهام بمخرجات متوقعة، وprocess تسلسلي أو هراركي بمدير. |
| [K50 — مقارنة الأطر](../knowledge-map/concepts.md#k50--مقارنة-الأطر) | مفيش إطار أفضل: LangChain للتعلّم، AutoGen لتعدد الوكلاء، CrewAI لسير عمل الأعمال. |
| [K51 — MCP](../knowledge-map/concepts.md#k51--mcp) | معيار واحد لتوصيل الوكيل بأدوات ومصادر خارجية بدل تكامل منفصل لكل واحد. |
| [K23 — Agentic RAG](../knowledge-map/concepts.md#k23--agentic-rag) | الوكيل هو اللي يقرر يسترجع ولا لأ وبيستخدم أدوات، بدل خط استرجاع ثابت كل مرة. |
| [K52 — وكلاء Amazon Bedrock](../knowledge-map/concepts.md#k52--وكلاء-amazon-bedrock) | بناء وكيل مُدار على السحابة: instructions، action groups، knowledge base، وalias منشور. |
| [K53 — تحديات الأتمتة والمتصفح](../knowledge-map/concepts.md#k53--تحديات-الأتمتة-والمتصفح) | الوكيل في العالم الحقيقي بيتعثر في حاجتين: يفضل فاكر هدفه، والويب بيتغير تحته. |

## قواعد عملية

- اختار النمط على قد المهمة: ReAct للاستكشاف، Planner-Executor لخطة واضحة، Supervisor لتخصصات متعددة.
- Handoff لما الوكيل التاني هيملك المحادثة؛ agents-as-tools لما النتيجة بترجع للرئيسي.
- Reflection بيقيّم المخرج ويصلّحه في دورة بدل التسليم من أول مرة.
- MCP معيار واحد لتوصيل الأدوات بدل تكامل منفصل لكل أداة.
- مفيش إطار أفضل مطلقًا: LangChain للتعلّم، CrewAI لفريق أدوار، ومشرف يدوي لتحكم كامل.

## أخطاء شائعة

- وكلاء كتير من غير حاجة، وكل وكيل نداءات وتكلفة ووقت.
- تسليم بين وكيلين رايح جاي من غير قاعدة حسم مين صاحب القرار.
- ترك شرط الإنهاء لتقدير الموديل من غير سقف خطوات.

## القراءة الأكمل

- [ReAct وPlanner-Executor](../courses/course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md)
- [نظام دعم عملاء متعدد الوكلاء بمشرف](../courses/course-04-asadullah-agentic-ai-12h/topics/25-نظام-متعدد-الوكلاء-بمشرف.md)
- [Reflection وHandoffs](../courses/course-04-asadullah-agentic-ai-12h/topics/26-reflection-و-handoffs.md)
- [CrewAI: فريق وكلاء](../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md)
- [الأطر وMCP والأنظمة متعددة الوكلاء](../courses/course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md)
- [MCP](../courses/course-04-asadullah-agentic-ai-12h/topics/13-mcp.md)
- [Agentic RAG](../courses/course-04-asadullah-agentic-ai-12h/topics/23-agentic-rag.md)
- [مفاهيم الـagentic AI ووكلاء Bedrock](../courses/course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md)
- [تحديات الأتمتة وأدوات المتصفح](../courses/course-07-simplilearn-agentic-ai/topics/09-تحديات-الأتمتة-والأدوات.md)
- [كتالوج المفاهيم](../knowledge-map/concepts.md) · [مسار التعلم](../knowledge-map/learning-path.md) · [كل المراحل](README.md)

---

*من إعداد أحمد عبدالله*

</div>
