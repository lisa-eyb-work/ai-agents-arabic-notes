<div dir="rtl" align="right">

# ١٨ — الذاكرة في LangGraph: checkpointer وstore

- **الفصل في الفيديو:** Short-Term Memory + Long-Term Memory — يبدأ عند **06:36:58** (~٤٥ دقيقة)
- **الفيديو الأصلي:** https://youtu.be/pKgWFAaS28U

## الذاكرة قصيرة المدى = checkpointing

**التعريف:** checkpointing هي عملية **حفظ حالة الـ graph في نقاط تنفيذ مختلفة**، عشان تقدر ترجع تكمل من نفس النقطة. التشبيه اللي بيستخدمه: **حفظ اللعبة** — لو قفلت اللعبة وفتحتها بعدها، تكمل من نفس المكان.

اللي بيتحفظ: رسائل المحادثة، معلومات العميل، نتايج الأدوات، وأي متغيرات تانية في الحالة.

### التنفيذ

1. `from langgraph.checkpoint.memory import InMemorySaver` — بيحفظ في الرام.
2. `graph.compile(checkpointer=saver)` — بيخلي الـ graph يحفظ حالته بعد كل تنفيذ.
3. مع كل `invoke` بتمرّر **configuration** فيه `thread_id`:

```
config = {"configurable": {"thread_id": "customer-01"}}
graph.invoke({"messages": [{"role": "user", "content": "..."}]}, config=config)
```

### الـ thread_id هو المحور

- **thread = محادثة + تاريخ تنفيذ**. كل thread ليه ID فريد.
- نفس الـ thread_id → **نفس المحادثة**، وLangGraph بيحمّل آخر checkpoint مرتبط بالـ ID ده ويدمج الرسائل الجديدة مع الحالة الموجودة.
- thread_id مختلف → **محادثة منفصلة** تمامًا.

التجربة اللي عملها: في thread `customer-01` قال «اسمي أسد الله» → الوكيل رد بالاسم بعدها صح. غيّر لـ `customer-02` → الوكيل ما عرفش الاسم. ورجع لـ `customer-01` → عرف الاسم تاني، ولما طلب «فين أوردري؟» ظهر tool call ونتيجته (Order not found) في الـ checkpoint history.

## الذاكرة طويلة المدى = memory store

**الفرق:** القصيرة بتحفظ **رسائل المحادثة** وبتتربط بـ **thread_id**؛ الطويلة بتحفظ **معلومات قابلة لإعادة الاستخدام** (اسم المستخدم، وظيفته، تفضيلاته، مشاريعه) وبتتربط بـ **user_id**، وبتفضل موجودة بين المحادثات والجلسات.

### التنفيذ

- `from langgraph.store.memory import InMemoryStore` (والتنفيذ الإنتاجي على Postgres أو Redis).
- البيانات بتتحفظ كـ **JSON documents** منظمة في **namespace** و**key** — شبه مجلد وملف.
- العمليات:
  - `store.put(namespace, key, value)` — تخزين/تحديث.
  - `store.get(namespace, key)` — قراءة قيمة واحدة.
  - `store.search(namespace)` — كل الذكريات في مساحة معينة.
  - لاحقًا: **semantic search** على الذاكرة.

المثال: namespace = `("users", "user_1")`، والمفاتيح `data` (فيه الاسم) و`profession` و`projects`. يعني كل مستخدم ليه مساحة، وجواها مفاتيح لتفضيلاته ومعلوماته.

## المعمارية اللي بيبنيها في الـ workflow

1. **remember node** — أول node، بتقرأ رسالة المستخدم وتكتب **facts** في الـ store.
2. **classify node** — بتصنّف الطلب (billing / general).
3. **billing node** و**general node** — بيردوا، والـ general عنده أدوات.
4. كل الـ nodes التانية **بتقرأ الـ facts من الذاكرة** عشان الرد يبقى مخصص.

## تحذير عملي

`InMemoryStore` و`InMemorySaver` بيحفظوا في الرام، والبيانات بتضيع بمجرد ما التطبيق يتقفل أو يتعمل له restart. في البرودكشن: **Postgres** أو **Redis** أو أي مخزن دائم.

---

*الشرح من إعداد أحمد عبدالله، من تفريغ آلي للفيديو اتصحح يدويًا. الفيديو وصاحبه: Asadullah AI — https://youtu.be/pKgWFAaS28U*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الذاكرة في LangChain](../../course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) (كورس ٦) · [الوكلاء في LangChain: create_agent](06-الوكلاء-في-langchain.md) (كورس ٤) · [أول graph: الحالة والتوجيه الشرطي](15-أول-graph-والحالة-والتوجيه.md) (كورس ٤)
- **بعده — الموضوع ده بيفتح:** [interrupt وresume](19-interrupt-و-resume.md) (كورس ٤) · [Time Travel وفحص الحالة](20-time-travel-وفحص-الحالة.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **الذاكرة في أنظمة الوكلاء:** [الكوكب ٧: الذاكرة (checkpointers وPostgresSaver)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:55:55 – 7:22:32) · [الذاكرة والوكيل النهائي](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) (كورس ٢) · [وكيل بذاكرة وتجهيز بيئة العمل](../../course-07-simplilearn-agentic-ai/topics/07-الوكيل-بذاكرة-وبيئة-العمل.md) (كورس ٧) · [الأربع حاجات اللي بتتغيّر](../../course-08-eval-self-improvement/topics/02-الأربع-حاجات-اللي-بتتغير.md) (كورس ٨) · و٢ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **الـCheckpointing وtime travel:** [الكوكب ٧: الذاكرة (checkpointers وPostgresSaver)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:55:55 – 7:22:32)

<!-- link-topics:end -->

</div>
