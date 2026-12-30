<div dir="rtl" align="right">

# ٠٦ — خدمة الوكيل وLangGraph

**الفيديو:** VIRTUAL CODE · **التوقيت:** ٣:٣٠ – ٤:٢٠ · **الفصول:** Creating Chat Service (تكملة) · Creating Agent Service · Creating LangGraph Workflow

---

## الفكرة في سطر

كل رسالة بتتحفظ في MongoDB، والمحادثات بترجع **الأحدث الأول**. وخدمة الـ **agent** بتستخدم **LangGraph**: **state** + **router agent** بيوزّع على وكلاء متخصصين (شات، بحث، كود، PDF، PPT، صورة).

---

## اللي اتقال بالتفصيل

### ١. تكملة خدمة الشات

**الهيدر المخصص:** الـ gateway بيحط `x-user-id` (ببادئة `x-` للهيدرات المخصصة)، وبيتحقق الأول إن `req.user` موجود.

**الكونترولرز الخمسة:**

| الكونترولر | الوظيفة |
|---|---|
| `createConversation` | يعمل محادثة جديدة بـ`userId` من الهيدر |
| `getConversations` | كل محادثات المستخدم، **مرتبة بـ`updatedAt` تنازلي** (الأحدث فوق) |
| `getMessages` | رسائل محادثة معينة بـ`conversationId` من الـ params، مرتبة **بـ`createdAt` تصاعدي** |
| `saveMessage` | يحفظ رسالة (`role` + `content` + `conversationId`) |
| `updateConversation` | يحدّث العنوان (title) |

**الراوتس:** `POST /` (create) · `GET /` · `GET /:conversationId/messages` · `POST /message` · `POST /:conversationId` (update) — والـ gateway بيوجّه `/chat` للخدمة دي مع الهيدر.

**ملاحظة:** كل مستند في MongoDB بياخد **`_id`** تلقائي، وده اللي بيستخدمه كـ`conversationId` في الرسائل.

### ٢. خدمة الـ Agent: الإعداد

- فولدر `services/agent`، بورت **٨٠٠٣**.
- **الحزم:** express, mongoose, dotenv, cors, nodemon + حزم **LangChain / LangGraph** (هيتبني عليها).
- نفس هيكل الـ chat: `config/db.js`, `index.js` (`GET /` → «Hello from agent»).

### ٣. معمارية الوكلاء

| الوكيل | وظيفته |
|---|---|
| **Router agent** | يقرأ الـ prompt ويقرر مين الوكيل المناسب |
| **Chat agent** | شات عادي (LLM مباشر) |
| **Search agent** | بحث ويب + إرجاع نتايج |
| **Coding agent** | توليد كود |
| **PDF agent** | توليد PDF |
| **PPT agent** | توليد عرض تقديمي |
| **Image agent** | توليد صور |

### ٤. شكل الـ Graph

```
START → router agent
   ├─ simple chat   → chat agent   → END
   ├─ search        → search agent → chat agent → END
   ├─ coding        → coding agent → END
   ├─ pdf           → pdf agent    → END
   ├─ ppt           → ppt agent    → END
   └─ image         → image agent  → END
```

**ملاحظة مهمة:** مسار البحث بيمر على **chat agent** بعد البحث، لأن نتيجة البحث **بيانات خام** محتاجة صياغة.

### ٥. الـ State في LangGraph

- **`Annotation`** من LangGraph بيستخدم لتعريف **channels** (المتغيرات اللي بتتحرك في الـ graph):

```js
const State = Annotation.Root({
  prompt: Annotation(),
  aiResponse: Annotation(),
  // + أي حقول تانية (نتيجة البحث، الكود…)
});
```

- الـ state بيتنقل بين الـ nodes، وكل node بتقرا منه وتكتب فيه.
- الفكرة: **الـ router بيقرأ `prompt`** ويحدد المسار، وكل وكيل بيكتب نتيجته في `aiResponse` (أو حقل مخصص).

### ٦. المكسب المعماري

- **إضافة وكيل جديد** = node جديد + حالة في الـ router، من غير ما تلمس الباقي.
- **الـ state** بيخليك تشوف كل خطوة (زي الـ logs) وتصلّح بسرعة.

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| بورت الـ agent | ٨٠٠٣ |
| عدد الوكلاء | ٦ + router |
| حقول الـ state | prompt، aiResponse |
| ترتيب المحادثات | updatedAt desc |
| ترتيب الرسائل | createdAt asc |

---

## اللي أنا شايفه (رأيي)

- **الـ router + الوكلاء المتخصصين** هو الفرق الحقيقي بين «شات بوت» و«منصة»: كل وكيل يقدر يستخدم **أدوات وموديل** مختلف.
- **تمرير نتيجة البحث على chat agent** قرار صح، وإلا هترجع للمستخدم نص خام.
- **الـ state** هو أهم جزء في LangGraph: لو صممته صح، إضافة وكيل بتبقى ١٠ دقايق شغل.
- **الهيدر `x-user-id`** لازم يكون محمي (الخدمة داخلية)، وإلا أي حد ينتحل مستخدم.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو VIRTUAL CODE في كورس ٩ — https://youtu.be/HqXltXGn16E*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الوكلاء في LangChain: create_agent](../../course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md) (كورس ٤) · [أول graph: الحالة والتوجيه الشرطي](../../course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **ليه graph + state:** [LangGraph: إيه هو وليه](../../course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) (كورس ٤) · [الكوكب ٩: LangGraph (الحالة والتوجيه الشرطي)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 7:35:03 – 8:16:00) · [أول graph: الحالة والتوجيه الشرطي](../../course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) (كورس ٤)

<!-- link-topics:end -->

</div>
