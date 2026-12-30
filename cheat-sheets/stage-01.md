<div dir="rtl" align="right" style="background:#ffffff;color:#111111">

# مرحلة ١ — جوه الموديل واختياره

*من إعداد أحمد عبدالله*

**الهدف:** تعرف ليه الموديل بيهلوس، وإزاي تختار واحد لمشروعك.

## أهم المفاهيم

| المفهوم | يعني إيه |
|---|---|
| [K02 — الـTransformer والـAttention](../knowledge-map/concepts.md#k02--الـtransformer-والـattention) | الـtransformer بيحوّل الجملة لتوكنز، يدّي كل توكن embedding، يضيف مكانه، ويحسب علاقة كل كلمة بكل كلمة. |
| [K05 — الـFoundation Models واختيار الموديل](../knowledge-map/concepts.md#k05--الـfoundation-models-واختيار-الموديل) | موديل ضخم متدرّب على بيانات عامة تبنى عليه بدل ما تبني من الصفر، وليه معايير اختيار. |
| [K71 — موديلات مفتوحة vs مغلقة](../knowledge-map/concepts.md#k71--موديلات-مفتوحة-vs-مغلقة) | موديل تجاري عبر API مقابل موديل مفتوح تشغّله عندك — والفرق في التكلفة والخصوصية والتحكم. |

## قواعد عملية

- الموديل بيتوقّع الكلمة اللي بعدها، فالهلوسة سلوك متوقع لازم تصمّم حواليه، مش عطل نادر.
- اختار الموديل بالمهمة والقيود (جودة، تكلفة، خصوصية، سرعة)، وجرّبه على أسئلة من شغلك.
- البيانات الحساسة أو الاستخدام الكثيف ممكن يرجّح موديل مفتوح عندك؛ غير كده ابدأ بـAPI.

## أخطاء شائعة

- اختيار أكبر موديل لكل مهمة ودفع تكلفة من غير مكسب مقاس.
- الثقة في إجابة الموديل في معلومة دقيقة من غير مصدر أو تحقق.
- نسيان إن نسخة الموديل المغلق ممكن تتغير تحتك؛ ثبّت النسخة لو متاح.

## القراءة الأكمل

- [جوه الـTransformer: التوكنة والإمبيدنج والـAttention](../courses/course-06-ai-engineering-full-course/topics/02-جوه-الtransformer.md)
- [الـFoundation Models واختيار الموديل](../courses/course-06-ai-engineering-full-course/topics/04-ال-foundation-models-واختيار-الموديل.md)
- [Open vs Closed وOllama](../courses/course-03-mayank-agentic-ai-2027/topics/17-open-vs-closed-وollama.md)
- [كتالوج المفاهيم](../knowledge-map/concepts.md) · [مسار التعلم](../knowledge-map/learning-path.md) · [كل المراحل](README.md)

---

*من إعداد أحمد عبدالله*

</div>
