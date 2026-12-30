<div dir="rtl" align="right">

# ٢٤ — وكيل ReAct ووكيل Planner-Executor

- **الفصل في الفيديو:** Build ReAct Agent + Build Planner-Executor Agent (Research Agent) — يبدأ عند **09:15:45** (~٣٣ دقيقة)
- **الفيديو الأصلي:** https://youtu.be/pKgWFAaS28U

## أولًا: وكيل ReAct (Reasoning + Acting)

### دورة العمل

1. المستخدم يبعت رسالة.
2. الوكيل **يفكر** (reasoning): محتاج أداة ولا لأ؟
3. لو محتاج → **يستدعي الأداة** (action).
4. **يلاحظ** نتيجة الأداة (observation).
5. يكرر التفكير والتنفيذ لحد ما يقدر يطلع **إجابة نهائية**.

مثال: «إيه حالة أوردري ١٠١؟» → ينادي أداة حالة الأوردر → يشوف «تم الشحن» → يرد «أوردرك اتبعت».

### التنفيذ في LangGraph

- `@tool` لأداة حالة الأوردر (dictionary تجريبي للأوردرات).
- `llm.bind_tools([...])` عشان الموديل يقدر يطلب أدوات.
- `ToolNode` من `langgraph.prebuilt` لتنفيذ الطلبات.
- `tools_condition` كـ edge شرطية: فيه tool call → رايح للـ ToolNode؛ خلص → END.
- state من نوع `MessagesState` (قائمة الرسائل بتراكم).

## ثانيًا: وكيل Planner-Executor

### الفكرة

بدل ما الوكيل يجاوب خطوة بخطوة، **الـ LLM يعمل خطة الأول**: يقسّم طلب المستخدم لمهام صغيرة مستقلة، وبعدها **المنفّذين** ينفّذوا المهام **بالتوازي**، وفي الآخر موديل بيجمع النتايج في رد واحد.

مثال اللي عمله: «اشرح دور الـ AI في الصحة والتعليم والمال» → الخطة بتطلع ٣ مهام (تحليل تطبيقات AI في الصحة، في التعليم، في المال)، والـ executor node بيتنفّذ **٣ نسخ بالتوازي** بـ **Send**، وبعدها **report generator** بيجمعهم.

### تفاصيل التنفيذ

- **state** فيه: `user_request`، `plan` (قائمة المهام)، `results` (نتايج المنفّذين)، `final_report`.
- **reducer** بيستخدم `operator.add` في حقل `results` — لأن كل executor بيرجّع نتيجته لوحده، والـ reducer **بيضيف** للقائمة بدل ما يستبدلها.
- **planner** بيتعمل بـ **Pydantic model** (`class Plan(BaseModel)` فيه `steps: list[str]`) وبـ structured output عشان الـ LLM يرجّع خطة بشكل مضمون.
- **worker state** منفصل: كل worker بياخد `user_request` و**مهمته** بس (`task`)، عشان يشتغل مستقل.
- **التوزيع**: دالة routing بتبني قائمة `Send("executor", {...})` لكل مهمة في الخطة — فالعدد بيتحدد وقت التشغيل.

## الفرق بين الاتنين

| | ReAct | Planner-Executor |
|---|---|---|
| القرار | خطوة بخطوة حسب نتيجة كل أداة | خطة كاملة الأول، بعدها تنفيذ |
| التوازي | مش أساسي (تسلسلي غالبًا) | أساسي (workers بالتوازي) |
| مناسب لـ | أسئلة تحتاج أدوات متتابعة | مهام قابلة للتقسيم لأجزاء مستقلة |

---

*الشرح من إعداد أحمد عبدالله، من تفريغ آلي للفيديو اتصحح يدويًا. الفيديو وصاحبه: Asadullah AI — https://youtu.be/pKgWFAaS28U*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [Tool Calling وToolNode](16-tool-calling-و-toolnode.md) (كورس ٤)
- **بعده — الموضوع ده بيفتح:** [أسئلة المقابلات والمسار الوظيفي](../../course-07-simplilearn-agentic-ai/topics/13-أسئلة-المقابلات.md) (كورس ٧) · [الوسائط المتعددة والوكلاء وتعددهم](../../course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) (كورس ٧) · [الكوكب ١٠: الوكلاء المتعددين والمشرف](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 8:16:00 – النهاية) · [وكلاء متعددين وتواصلهم](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) (كورس ٢) · [أنظمة متعددة الوكلاء](../../course-03-mayank-agentic-ai-2027/topics/16-أنظمة-متعددة-الوكلاء.md) (كورس ٣) · [نظام دعم عملاء متعدد الوكلاء بمشرف](25-نظام-متعدد-الوكلاء-بمشرف.md) (كورس ٤) · [الأطر وMCP والأنظمة متعددة الوكلاء](../../course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) (كورس ٧) · [مساعد تنفيذي على Telegram](../../course-10-selling-ai-agents/topics/13-مساعد-تنفيذي-على-telegram.md) (كورس ١٠) · [Reflection وHandoffs](26-reflection-و-handoffs.md) (كورس ٤) · [حالات الفشل والتقييم كسقف](../../course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) (كورس ٨)
- **نفس المفاهيم في كورسات تانية:**
  - **Planner-Executor:** [الوسائط المتعددة والوكلاء وتعددهم](../../course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) (كورس ٧)

<!-- link-topics:end -->

</div>
