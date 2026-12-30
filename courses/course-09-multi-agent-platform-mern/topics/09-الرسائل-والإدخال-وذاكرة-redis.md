<div dir="rtl" align="right">

# ٠٩ — الرسائل والإدخال والذاكرة في Redis

**الفيديو:** VIRTUAL CODE · **التوقيت:** ٧:٠٠ – ٨:٤٠ · **الفصول:** Creating Chat Area (تكملة) · Creating Memory with Redis

---

## الفكرة في سطر

الرسائل بتتعرض من الـ DB، والإدخال بيبعت للـ agent API، و**الذاكرة** بتتحفظ في **Redis** كـJSON لكل محادثة (آخر ٢٠ رسالة) عشان الـ LLM يفتكر السياق.

---

## اللي اتقال بالتفصيل

### ١. كومبوننت الرسائل

- `useEffect` على `selectedConversation?._id` → `getMessages(id)` → `dispatch(setMessages(data))`.
- **شريحة جديدة للرسائل** (`messageSlice`) بدل ما تتحط في شريحة المحادثات.
- **الشكل البصري:**

| الدور | الاتجاه | اللون |
|---|---|---|
| **user** | `justify-end` (يمين) | فقاعة بلون مميز |
| **assistant** | `justify-start` (شمال) | فقاعة رمادية |

- **الحالة الفاضية:** «How can I help you?» + «Ask me anything — code, ideas, explanations» + اقتراحات جاهزة (زي «Write a Netflix clone» / «Explain Redis» / «Build a dashboard»).
- **الرسائل** فيها `role` جاية من الـ DB، والكود بيتعرض في **code block** بفضل `react-markdown`.

### ٢. مربع الإدخال

- **`textarea`** (مش input) عشان الأسطر المتعددة، مع أيقونتين: **attach** (ملف/صورة) و**send**.
- **`useState` للنص**، وزرار الإرسال **disabled** لو النص فاضي.
- **الإرسال:**
  1. `dispatch(addMessage({ role: 'user', content }))` **قبل** الرد (تحديث فوري).
  2. `sendMessage(prompt, conversationId)` → الـ agent API.
  3. الرد بيرجع → `dispatch(addMessage({ role: 'assistant', content }))`.
  4. تفريغ الـ textarea.
- **الـ conversationId** بييجي من `selectedConversation`؛ لو مفيش محادثة مختارة → لازم تنشئ واحدة الأول.

### ٣. مشكلة الذاكرة (أهم جزء)

- **الأعراض:** سأل «What is my name?» بعد ما قال اسمه → الوكيل مردّش صح.
- **السبب:** كل request بيروح للـ LLM **من غير أي تاريخ**، فالوكيل بيبدأ من الصفر كل مرة.
- **`BufferMemory`** من LangChain مش كفاية لوحدها لأنها في الذاكرة المؤقتة للعملية وبتضيع.

### ٤. الحل: Redis Memory

```
services/agent/memory/
   redis.js       → الاتصال (بيطبع "Redis connected")
   memory.js      → getMemory / addMessage
```

**`addMessage(conversationId, role, content)`:**

1. `getMemory(conversationId)` → array الرسائل.
2. `push` الرسالة الجديدة.
3. لو الطول > **٢٠** → `shift()` (يحذف الأقدم).
4. `redis.set(key, JSON.stringify(messages))` + **`expire`** (وقت صلاحية).
5. الـ **key** = `conversationId`.

**`getMemory(conversationId)`:**

- `redis.get` → `JSON.parse` → لو فاضي يرجّع `[]`.

**في الـ chat node:**

- `const history = await getMemory(state.conversationId)`.
- الرسائل بتتحول لصيغة LangChain: `{ role: 'human'|'ai', content }` حسب الـ role.
- الـ array النهائي: **system prompt** + التاريخ + رسالة المستخدم الجديدة.

### ٥. ليه Redis؟

- **سريع جدًا** (in-memory) مقارنة بقراءة MongoDB كل مرة.
- **TTL** بيخلي الذاكرة تتنضف لوحدها.
- **مشترك** بين الخدمات (أي instance يقرا نفس الذاكرة).

### ٦. عرض الماركداون

- `react-markdown` + `remark-gfm` → جداول، قوايل، **code blocks** بلون.
- تحديث الـ system prompt: «استخدم قوايم مرقّمة للخطوات، وcode blocks مع اسم اللغة».

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| حد الرسائل في الذاكرة | ٢٠ رسالة |
| مفتاح Redis | `conversationId` |
| مكتبة الماركداون | react-markdown + remark-gfm |
| سؤال الاختبار | «What is my name?» |

---

## اللي أنا شايفه (رأيي)

- **حد الـ ٢٠ رسالة** حل وسط بين السياق والتكلفة، بس بيضيّع الأسماء القديمة؛ الأنسب **تلخيص** بدل الحذف.
- **الذاكرة في Redis مش في الـ DB** قرار سرعة، بس معناها إن المحادثة «بتنسى» لو الـ TTL خلص.
- **التحديث الفوري للرسالة** قبل رد السيرفر بيخلي الإحساس أسرع بكتير.
- **تحديث الـ system prompt** بتحسين صيغة الرد هو أرخص تحسين جودة في المنصة.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو VIRTUAL CODE في كورس ٩ — https://youtu.be/HqXltXGn16E*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الذاكرة في LangChain](../../course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) (كورس ٦) · [الوكلاء في LangChain: create_agent](../../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤) · [الهيكل والميكروسيرفس والـGateway](02-الهيكل-والميكروسيرفس-والgateway.md) (كورس ٩)
- **نفس المفاهيم في كورسات تانية:**
  - **الذاكرة في أنظمة الوكلاء:** [الذاكرة في LangGraph: checkpointer وstore](../../course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) (كورس ٤) · [الكوكب ٧: الذاكرة (checkpointers وPostgresSaver)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:55:55 – 7:22:32) · [الذاكرة والوكيل النهائي](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) (كورس ٢) · [الستريمنج والذاكرة والأخطاء](../../course-04-asadullah-agentic-ai-12h/topics/07-الستريمنج-والذاكرة-والأخطاء.md) (كورس ٤) · و٤ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)

<!-- link-topics:end -->

</div>
