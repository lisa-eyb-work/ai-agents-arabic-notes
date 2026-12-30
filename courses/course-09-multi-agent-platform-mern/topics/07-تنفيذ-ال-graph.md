<div dir="rtl" align="right">

# ٠٧ — تنفيذ الـ Graph: الراوتر والنودز والموديلات

**الفيديو:** VIRTUAL CODE · **التوقيت:** ٤:٢٠ – ٥:٣٠ · **الفصول:** Creating Langgraph Workflow diagram · Implementing Langgraph in Project

---

## الفكرة في سطر

الـ graph بيتبني على تلات خطوات: **addNode** لكل وكيل، **router** بيرجّع اسم الوكيل، و**addConditionalEdges** بتحوّل الاسم ده للمسار. وبعدها كل node بتستدعي الموديل بتاعها وترجّع `aiResponse` في الـ state.

---

## اللي اتقال بالتفصيل

### ١. بناء الـ Graph

```js
const workflow = new StateGraph(State)
  .addNode('router', routerFn)
  .addNode('chat', chatNode)
  .addNode('search', searchNode)
  .addNode('coding', codingNode)
  .addNode('pdf', pdfNode)
  .addNode('ppt', pptNode)
  .addNode('vision', imageNode)
  .addEdge(START, 'router')
  .addConditionalEdges('router', routeFn, {
    chat: 'chat', search: 'search', coding: 'coding',
    pdf: 'pdf', ppt: 'ppt', vision: 'vision'
  })
  .addEdge('chat', END)
  .addEdge('search', 'chat')   // البحث بيروح للشات يصيغ النتيجة
  .addEdge('coding', END)
  .addEdge('pdf', END).addEdge('ppt', END).addEdge('vision', END);

const graph = workflow.compile();
```

**ملاحظة على التسمية:** الوكيل اسمه `image` في الكود بس في الـ state بيرجع **`vision`** — عشان كده الـ mapping في `addConditionalEdges` لازم يطابق الاسم اللي الـ router بيرجّعه بالظبط.

### ٢. الراوتر

- دالة **async** بتاخد الـ state وترجّع **اسم الوكيل**.
- بتنادي موديل صغير/سريع ويطلب منه يصنّف الطلب: `chat / search / coding / pdf / ppt / vision`.
- وفيها **switch/case** على القيمة، و`state.agent` بتتحول لـ **lower case** قبل المقارنة (عشان الموديل ممكن يرجّع `Chat`).

### ٣. الموديلات المتعددة

- **`getModel(agentName)`**: بيرجّع الموديل المناسب لكل وكيل:

| الوكيل | الموديل |
|---|---|
| **chat** | **Gemini** (`@langchain/google-genai`) |
| **الباقي** (router, search, coding…) | **Grok** (`@langchain/groq` — Groq للسرعة) |

- المفاتيح: **Grok API key** و**Google API key** في `.env`.
- **الفايدة:** كل وكيل ياخد الموديل اللي يناسبه (سرعة/تكلفة/قدرة) بدل موديل واحد للكل.

### ٤. النودز

**Chat node:**

```js
const res = await llm.invoke([
  { role: 'system', content: SYSTEM_PROMPT },
  { role: 'human', content: state.prompt },
]);
return { aiResponse: res.content };
```

- **`system`** = دور المساعد وتعليماته، **`human`** = نص المستخدم.

**باقي النودز:** نفس الفكرة — كل واحد بيستخدم أداته (بحث/كود/توليد ملف) وبيكتب النتيجة في `state.aiResponse`.

### ٥. الـ Agent API

- **endpoint** بياخد: `prompt` + `conversationId`.
- الخطوات:
  1. **يحفظ رسالة المستخدم** (role = `user`) في خدمة الشات (عن طريق الـ gateway).
  2. **ينفّذ الـ graph** بـ`graph.invoke({ prompt })`.
  3. **يحفظ رد المساعد** (role = `assistant`).
  4. يرجّع `200` مع النص.
- **الراوت:** `POST /agent` عبر الـ gateway.

### ٦. مشاكل واجهها

| المشكلة | الحل |
|---|---|
| الـ router بيرجّع اسم مختلف عن اسم النود | mapping صريح + `toLowerCase()` |
| `import` غلط للحزم | راجع اسم الحزمة (`@langchain/groq` مش `groq`) |
| الـ state مش بتتحدث | لازم كل node **ترجّع** الحقل (`return { aiResponse }`) |

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| عدد النودز | ٧ (router + ٦ وكلاء) |
| موديل الشات | Gemini |
| موديل الراوتر | Groq |
| مسار البحث | search → chat → END |

---

## اللي أنا شايفه (رأيي)

- **مقارنة الاسم بالحرف** بين الـ router والنودز هي أكتر حاجة بتكسر الشغل، و`toLowerCase` بتحل نص المشاكل.
- **موديل مختلف لكل وكيل** قرار اقتصادي ذكي: الراوتر محتاج سرعة، الشات محتاج جودة.
- **`search → chat`** لازم يفضل في التصميم: نتيجة البحث الخام مش صالحة للمستخدم.
- **حفظ الرسالتين (user + assistant)** في الـ API هو اللي بيخلي المحادثة تكمل بعد refresh.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو VIRTUAL CODE في كورس ٩ — https://youtu.be/HqXltXGn16E*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [LangGraph: إيه هو وليه](../../course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **الحالة والـreducers والتوجيه الشرطي:** [أول graph: الحالة والتوجيه الشرطي](../../course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) (كورس ٤) · [الكوكب ٩: LangGraph (الحالة والتوجيه الشرطي)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 7:35:03 – 8:16:00)

<!-- link-topics:end -->

</div>
