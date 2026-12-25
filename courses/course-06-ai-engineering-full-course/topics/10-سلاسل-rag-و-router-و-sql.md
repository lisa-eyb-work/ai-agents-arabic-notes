<div dir="rtl" align="right">

# ١٠ — سلاسل RAG والـ Router والـ SQL

**الفيديو:** Tech With Mala · **التوقيت:** ٧:٣٩ – ٨:٢٤ · **الفصول:** RAG Chain · Router Chain · LLMRouter Chain · SQL Chain

---

## الفكرة في سطر

تلات سلاسل بتوسّع قدرة التطبيق: **RAG chain** بتربط الاسترجاع بالإجابة، **Router chain** بتحوّل السؤال للمسار الصح، و**SQL chain** بتحوّل الكلام لاستعلام قاعدة بيانات.

---

## اللي اتقال بالتفصيل

### ١. RAG Chain (بصيغة LCEL)

```python
rag_chain = (
    {"context": retriever, "question": RunnablePassthrough()}
    | prompt | llm | parser
)
```

- **`retriever`** بيجيب الـ chunks، و**`RunnablePassthrough`** بتمرر السؤال زي ما هو.
- الـ prompt بيبني: «جاوب على السؤال ده باستخدام السياق: {context} — السؤال: {question}».
- **التجربة:** مستند فيه **HP printer وLenovo laptop وA3 printer**، والسؤال عن الـ HP printer → الإجابة جت من **chunk رقم ٣**.
- وسأل سؤال **مش موجود في المستند** → الموديل **ما قدرش** يجاوب (وده السلوك الصح).

### ٢. Router Chain (بمنطق يدوي)

- الفكرة: المستخدم ممكن يسأل **علم / تاريخ / رياضة**، فكل نوع ليه prompt مختلف.
- الخطوات:
  1. تعمل **prompt لكل نوع** + **chain** لكل نوع.
  2. تعمل **router prompt**: «صنّف السؤال، ورد باسم الفئة بس».
  3. تنادي الـ router → ترجع **science / history / math** → تنفّذ الـ chain المناسب.
- **المشكلة:** المنطق هنا **مكتوب بإيدك** (`if category == ...`).

### ٣. LLM Router Chain (توجيه تلقائي)

- بدل الـ if/else، بتستخدم **MultiPromptChain**:

```python
router_chain = MultiPromptChain.from_prompts(llm, prompt_infos, ...)
```

- كل prompt ليه **name** و**description**، والموديل **بيختار** الأنسب.
- **المثال:** prompts لـ **empty** و**expert** و**beginner** في الفيزياء:
  - سؤال بسيط → **beginner**
  - سؤال متقدم (زي «Feynman diagrams») → **expert**
  - سؤال مش مفهوم → **empty**
- **الميزة:** المنطق بقى **عند الموديل**، وإنت بتضيف prompts بس.

### ٤. SQL Chain

- بياخد **سؤال بلغة طبيعية** ويحوّله لـ **استعلام SQL**.
- **التجربة:** قاعدة بيانات **Chinook** (عينات SQL Server) + `SQLDatabase` من `langchain_community`.
- سؤال: **«How many employees are there?»** → الموديل ولّد استعلام SQL.
- **تنبيه:** السلسلة دي **بتولّد** الاستعلام؛ تنفيذه على قاعدة حقيقية مسؤولية إضافية (لازم تتحكم في الصلاحيات).

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| مستند الـ RAG | HP printer، Lenovo laptop، A3 printer |
| chunk المستخدم | الثالث |
| prompts الـ router | science / history / math |
| prompts الـ LLMRouter | empty / expert / beginner (فيزياء) |
| قاعدة الـ SQL | Chinook |

---

## اللي أنا شايفه (رأيي)

- **`RunnablePassthrough`** هي القطعة اللي بتخلي الـ RAG chain يشتغل صح، لأنها بتحفظ السؤال الأصلي جنب السياق.
- **«سؤال مش في المستند → مفيش إجابة»** هو الاختبار اللي لازم تعمله في أي RAG، وإلا هتلاقي هالوسينيشن.
- **LLMRouter** أنضف من if/else، لكنه بيضيف **استدعاء موديل** لكل سؤال → تكلفة وزمن أعلى.
- **SQL chain** قوية بس خطر: لازم **مستخدم قاعدة بيانات بصلاحيات قراءة بس**، وإلا ممكن توليد استعلام يمسح بيانات.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

</div>
