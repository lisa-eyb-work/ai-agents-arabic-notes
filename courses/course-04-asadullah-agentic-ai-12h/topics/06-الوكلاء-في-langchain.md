<div dir="rtl" align="right">

# ٠٦ — الوكلاء في LangChain: create_agent

- **الفصل في الفيديو:** Agents in LangChain — يبدأ عند **02:39:31** (~٣٠ دقيقة)
- **الفيديو الأصلي:** https://youtu.be/pKgWFAaS28U

## تعريف الوكيل عند المتحدث

الوكيل = **موديل + أدوات في حلقة (loop)** لحد ما شرط معين يتحقق. الحلقة بالشكل ده:

1. الموديل بيطلب استدعاء أداة (**tool call**).
2. **تطبيقك** هو اللي بينفّذ الأداة.
3. النتيجة بترجع للموديل.
4. الموديل يقرر: يستدعي أداة تانية، ولا يكتب الإجابة النهائية.

وجملة بيشدّد عليها: **«tool call مش هو tool execution»**. الـ tool call معناه إن الموديل **طلب** تنفيذ أداة؛ التنفيذ بيحصل في كودك، والنتيجة هي اللي بترجع للموديل.

## مفهوم الـ Harness

كل اللي حوالين الحلقة دي — الـ prompt، والأدوات، وأي middleware تتحط — اسمه **harness**، وهو اللي بيشكّل سلوك الموديل. ومهمة الـ harness إنه يدّي الموديل **السياق الصح في الوقت الصح** للمهمة المطلوبة.

## `create_agent` — بناء وكيل في سطور

`from langchain.agents import create_agent`، وبعدها:

```
agent = create_agent(model=llm, tools=[add, multiply], system_prompt="You are a helpful math assistant...")
```

- الموديل: `ChatGroq` بموديل زي **gpt-oss-120b** (أو أي مزوّد تاني بنفس الشكل).
- الأدوات: قائمة دوال بايثون معمولها `@tool` من `langchain.tools`، والـ docstring هو وصف الأداة اللي الموديل بيقراه.
- `system_prompt`: بيقول عنه إنه بيخلي السلوك **أكتر ثباتًا**، بس **مش بيضمن** إن الموديل يلتزم بكل تعليمة — ممكن يخالفها.

## شكل الحالة (state)

الوكيل بياخد ويحدّث **state** عبارة عن dictionary فيه حقل واحد افتراضيًا: `messages` (قائمة رسائل). والاستدعاء:

```
agent.invoke({"messages": [{"role": "user", "content": "add 150 and 220 then multiply the result by 2"}]})
```

والرد بيرجّع الـ state بعد التحديث. وفي المثال ده الوكيل عمل **استدعاءين**: جمع ١٥٠ و٢٢٠، بعدها ضرب الناتج في ٢ — من غير ما تكتب إنت أي منطق للتسلسل، هو اللي قرر الترتيب وقت التشغيل.

## نقطة مهمة على التوزيع

الموديل بيقرر **أنهي أداة** يتنادى و**بأي ترتيب** وقت التشغيل، بمجرد ما الأدوات تتسجّل. إنت بتحدد الأدوات والـ prompt، والقرار وقت التنفيذ بيبقى للموديل.

---

*الشرح من إعداد أحمد عبدالله، من تفريغ آلي للفيديو اتصحح يدويًا. الفيديو وصاحبه: Asadullah AI — https://youtu.be/pKgWFAaS28U*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [السلاسل (Chains)](../../course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) (كورس ٦) · [الأدوات في LangChain وإيه هو RAG](03-الأدوات-وما-هو-rag.md) (كورس ٤)
- **بعده — الموضوع ده بيفتح:** [GenAI وAgentic وRAG: المصطلحات والفرق](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) (كورس ٢) · [الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 13:35 – 2:55:53) · [الـMiddleware](08-الـmiddleware.md) (كورس ٤) · [الـRuntime وهندسة السياق](12-الـruntime-وهندسة-السياق.md) (كورس ٤) · [مفاهيم الـagentic AI ووكلاء Bedrock](../../course-07-simplilearn-agentic-ai/topics/08-مفاهيم-ال-agentic-ai-و-bedrock.md) (كورس ٧) · [الأدوات والوكيل والذاكرة](../../course-08-eval-self-improvement/topics/07-الأدوات-والوكيل-والذاكرة.md) (كورس ٨) · [RAG وLlamaIndex](../../course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md) (كورس ٧) · [التقييم والمسؤولية والخصوصية](../../course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md) (كورس ٧) · [الكوكب ٨: الـMiddleware](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 7:22:32 – 7:35:03) · [Guardrails: حماية مدخلات الوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) (كورس ٢) · [Guardrails في n8n](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) (كورس ٢) · [الـGuardrails](10-الـguardrails.md) (كورس ٤) · [التنفيذ الآمن والمراقبة بـLangSmith](27-التنفيذ-الآمن-والمراقبة.md) (كورس ٤) · [أسئلة المقابلات والمسار الوظيفي](../../course-07-simplilearn-agentic-ai/topics/13-أسئلة-المقابلات.md) (كورس ٧) · [أول وكيل: Voiceflow](../../course-10-selling-ai-agents/topics/10-أول-وكيل-voiceflow.md) (كورس ١٠) · [Human in the Loop في LangChain](09-human-in-the-loop.md) (كورس ٤) · [interrupt وresume](19-interrupt-و-resume.md) (كورس ٤) · [الكوكب ٧: الذاكرة (checkpointers وPostgresSaver)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:55:55 – 7:22:32) · [الذاكرة والوكيل النهائي](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) (كورس ٢) · [الستريمنج والذاكرة والأخطاء](07-الستريمنج-والذاكرة-والأخطاء.md) (كورس ٤) · [الذاكرة قصيرة وطويلة المدى (Postgres/Supabase)](11-الذاكرة-قصيرة-وطويلة-المدى.md) (كورس ٤) · [الذاكرة في LangGraph: checkpointer وstore](18-الذاكرة-في-langgraph.md) (كورس ٤) · [وكيل بذاكرة وتجهيز بيئة العمل](../../course-07-simplilearn-agentic-ai/topics/07-الوكيل-بذاكرة-وبيئة-العمل.md) (كورس ٧) · [الأربع حاجات اللي بتتغيّر](../../course-08-eval-self-improvement/topics/02-الأربع-حاجات-اللي-بتتغير.md) (كورس ٨) · [الرسائل والإدخال وذاكرة Redis](../../course-09-multi-agent-platform-mern/topics/09-الرسائل-والإدخال-وذاكرة-redis.md) (كورس ٩) · [جاهز للبرودكشن: الاسترجاع من الأخطاء](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) (كورس ٢) · [الستريمنج والـSubgraph](21-الستريمنج-والـsubgraph.md) (كورس ٤) · [الكوكب ٩: LangGraph (الحالة والتوجيه الشرطي)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 7:35:03 – 8:16:00) · [LangGraph: إيه هو وليه](14-langgraph-مقدمة.md) (كورس ٤) · [أول graph: الحالة والتوجيه الشرطي](15-أول-graph-والحالة-والتوجيه.md) (كورس ٤) · [خدمة الوكيل ومعمارية LangGraph](../../course-09-multi-agent-platform-mern/topics/06-خدمة-الوكيل-و-langgraph.md) (كورس ٩) · [حالات الفشل والتقييم كسقف](../../course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) (كورس ٨) · [Agentic RAG](23-agentic-rag.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **create_agent والـharness:** [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [بناء أول وكيل بـPython وOpenAI](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) (كورس ٢) · [من API call لوكيل](../../course-03-mayank-agentic-ai-2027/topics/12-من-api-call-لوكيل.md) (كورس ٣) · [Skills وأول وكيل](../../course-03-mayank-agentic-ai-2027/topics/15-skills-وأول-وكيل.md) (كورس ٣)

<!-- link-topics:end -->

</div>
