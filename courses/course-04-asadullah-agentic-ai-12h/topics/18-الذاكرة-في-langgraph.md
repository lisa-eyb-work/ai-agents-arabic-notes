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

</div>
