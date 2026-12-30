<div dir="rtl" align="right">

# ١٣ — Hugging Face: تلخيص وصور وترجمة وإمبيدنج

**الفيديو:** Tech With Mala · **التوقيت:** ١٠:٥٨ – ١١:٤٣ · **الفصول:** Hugging Face & Text Summarization · Image Understanding & Visual Q&A · Sentence Translation · Text Summarization with Transformers · Sentence Embeddings

---

## الفكرة في سطر

**Hugging Face** هي المكان اللي تلاقي فيه موديلات مفتوحة مجانية لمهام جاهزة: **تلخيص، إجابة عن صور، ترجمة، وإمبيدنج** — وبسطرين كود (`pipeline`) بتستخدمها.

---

## اللي اتقال بالتفصيل

### ١. Hugging Face إيه؟

- منصة مجتمعية للموديلات مفتوحة المصدر (نماذج، داتاسِتس، مساحات تجريب).
- بتعمل حساب من `huggingface.co/join`، وبعدها **Access Tokens** من Billing → متحفظهاش في الكود، حطها في `.env`.
- بتفلتر الموديلات بـ: **trending / most likes / most downloads / recently created**.
- كل موديل ليه **model card** فيها: هو بيعمل إيه، مميزاته، و**كود جاهز**.

### ٢. التلخيص (Summarization)

- **الموديل:** **Facebook BART large CNN**.
- **الكود:** `pipeline(task="summarization", model="facebook/bart-large-cnn")` → `summarizer(text, min_length=10, max_length=…)`.
- مثال تاني استخدم فيه نفس الفكرة مع بارامترات `min_length` و`max_length` محددة.

### ٣. فهم الصور والإجابة عن أسئلة (Visual Q&A)

- **الموديل:** **BLIP** (`BlipProcessor` + `BlipForQuestionAnswering`).
- **الكود:** تحميل صورة من URL → المعالج بيجهز الصورة والسؤال → `model.generate(...)`.
- **الأسئلة اللي سألها:** «إيه لون الكلب؟» → **tan**، و«إيه لون قميص البنت؟» → رد.
- **استخدامات قالها:** لو عايز تشتري ساعة بنفس اللون، أو تتأكد من تفصيلة في صورة.

### ٤. الترجمة

- **الموديل:** موديل ترجمة من **Facebook**.
- **الكود:** `pipeline(task="translation", model=..., torch_dtype=float32)` → `translator(text, src_lang="English", tgt_lang="Spanish")`.
- **نصيحة مهمة:** بعد ما تخلص موديل، **افرغ الذاكرة** (`del model` + `gc.collect()`) عشان تقدر تحمّل موديل تاني.

### ٥. الإمبيدنج وتشابه الجمل

- **الموديل:** **all-MiniLM-L6-v2** (من `sentence-transformers`).
- **الكود:** `model.encode(sentences)` → مصفوفة أرقام لكل جملة.
- **قياس التشابه:** **cosine similarity** بين الجملتين:

```python
from sentence_transformers import util
util.cos_sim(emb1, emb2)
```

**نتايج التجربة (بالأرقام):**

| الجملة ١ | الجملة ٢ | الدرجة |
|---|---|---|
| a man is playing guitar | a woman watches TV | **٢٨** |
| the movies are awesome | the new movie is so great | **٦٥** |

- يعني الجملتين التانيين **متشابهتين في المعنى**، وده اللي بيخلي البحث الدلالي (semantic search) يشتغل.

### ٦. نصائح اختيار الموديل

- الموديلات **مجانية**، لكن اختار على أساس **الدقة + الحجم + السرعة**.
- جرّب أكتر من موديل على نفس الحالة، وقارن.
- استخدم الـ **model card** قبل أي حاجة — فيه الكود والقيود.

---

## أمثلة من الفيديو نفسه

| المهمة | الموديل | النتيجة |
|---|---|---|
| تلخيص | facebook/bart-large-cnn | ملخص قصير |
| صورة + سؤال | BLIP | «لون الكلب: tan» |
| ترجمة | موديل Facebook | إنجليزي → إسباني |
| تشابه جمل | all-MiniLM-L6-v2 | ٦٥ للجمل المتشابهة، ٢٨ للمختلفة |

---

## اللي أنا شايفه (رأيي)

- **`pipeline`** هي أسرع طريقة تجرب موديل: سطر واحد وتشوف النتيجة قبل ما تقرر تستخدمه.
- **BLIP** مثال حلو على multimodal، بس دقته محدودة على التفاصيل الصغيرة.
- **إفراغ الذاكرة** بعد كل موديل تفصيلة عملية بتوفر عليك أخطاء غريبة.
- **الـ cosine similarity** هي الأساس اللي بيقوم عليه الـ RAG كله — وفهمها بيسهّل ضبط `k` والعتبات.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [معالجة اللغة الطبيعية](../../course-07-simplilearn-agentic-ai/topics/20-معالجة-اللغة-الطبيعية.md) (كورس ٧)
- **نفس المفاهيم في كورسات تانية:**
  - **الوسائط المتعددة:** [الوسائط المتعددة والوكلاء وتعددهم](../../course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) (كورس ٧)

<!-- link-topics:end -->

</div>
