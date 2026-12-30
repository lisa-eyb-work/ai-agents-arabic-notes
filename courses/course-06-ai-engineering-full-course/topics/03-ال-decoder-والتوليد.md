<div dir="rtl" align="right">

# ٠٣ — الـ Decoder: التوليد كلمة كلمة

**الفيديو:** Tech With Mala · **التوقيت:** ٤٤:٠٠ – ٦٩:٠٠ · **الفصول:** Attention Mechanism | Decoder

---

## الفكرة في سطر

الـ **encoder** بيفهم الجملة، والـ **decoder** بيولّد الجملة **كلمة كلمة**، وكل كلمة جديدة بيبنيها على اللي قبلها + على فهم الـ encoder للجملة الأصلية.

---

## اللي اتقال بالتفصيل

### ١. الـ Multi-Head Attention

- مش رأس واحدة بتحسب العلاقات، لكن **رؤوس متعددة (heads)** كل واحدة بتبص على نوع علاقة مختلف.
- كل رأس بيطلّع **Z** (نتيجة attention)، وبيتجمعوا:
  - **concatenate** لكل الـ Z،
  - **× W₀** (وزن نهائي)،
  - النتيجة بتتحول لـ **vector** عشان تدخل الشبكة العصبية (الـ ANN بياخد vector مش matrix).

### ٢. ليه الـ decoder مختلف

- في الترجمة (إسباني → إنجليزي)، الـ decoder بيشتغل على **المخرج** (الإنجليزي).
- بيبدأ بـ **special token** (بداية)، ويتنبأ بالكلمة الأولى، بعدها ياخد الكلمة الأولى ويتنبأ بالتانية، وهكذا.

### ٣. Masked Self-Attention

- المشكلة: الـ decoder **مينفعش يشوف الكلمات الجاية** (وإلا هيبقى بيغش).
- الحل: **mask** — كل الكلمات المستقبلية بتتخفي بقيمة **−∞** قبل الـ softmax، فوزنها بيبقى **صفر**.
- مثال اللي شرحه: في الخطوة التانية بيدخل «start + الكلمة اللي اتوقعت»، والباقي كله **متخفي**.

### ٤. Encoder-Decoder Attention (Cross-Attention)

- هنا بيتقابل الاتنين:

| الجزء | جاي من فين |
|---|---|
| **Query (Q)** | من **الـ decoder** |
| **Key (K)** و **Value (V)** | من **الـ encoder** |

- النتيجة: الـ decoder بيعرف **أي كلمة إسبانية** مرتبطة بالكلمة الإنجليزية اللي بيولّدها.
- مثال قاله: **«J» في الإسباني مرتبطة بـ «I»** في الإنجليزي.

### ٥. التدفق الكامل للترجمة

```
input (Spanish) → tokenization → embedding + positional encoding
   → encoder self-attention → feed forward  → (فهم كامل للجملة)

start token → embedding + positional
   → masked self-attention → encoder-decoder attention → feed forward
   → predict next token → (يكرر لحد ما يوصل لـ SEP)
```

### ٦. إمتى تستخدم encoder وإمتى decoder

| المهمة | الموديل |
|---|---|
| تصنيف، تحليل مشاعر، NER | **Encoder** (BERT) |
| توليد، ترجمة | **Decoder** (GPT) |
| ترجمة/تلخيص بأفضل جودة | **Encoder-Decoder** (T5) |

### ٧. مثال الـ attention اللي شرحه

جملة: **«The animal didn't cross the street because it was too tired»** — الـ attention بيوضح إن **it** بترجع لـ **animal**، مش لـ **street**. وده اللي بيخلي الموديل يفهم المعنى.

---

## اللي أنا شايفه (رأيي)

- **الـ masking** هو الفكرة اللي بتفرق بين «فهم» و«توليد»: من غيرها الموديل هيبقى بيقرا الإجابة قبل ما يكتبها.
- **Q من الـ decoder وK/V من الـ encoder** هي الجملة اللي بتلخص الـ cross-attention، وأحسن من أي رسم.
- **الفرق بين BERT وGPT** مش تفصيلة أكاديمية: هو اللي بيحدد تختار موديل إيه لمهمتك.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [من AI للـGenerative AI](01-من-ai-لل-generative-ai.md) (كورس ٦)
- **نفس المفاهيم في كورسات تانية:**
  - **الـTransformer والـAttention:** [التعلّم العميق وPyTorch](../../course-07-simplilearn-agentic-ai/topics/19-التعلّم-العميق-و-pytorch.md) (كورس ٧)
  - **التوكنة ونافذة السياق:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧) · [الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 13:35 – 2:55:53)

<!-- link-topics:end -->

</div>
