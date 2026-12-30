<div dir="rtl" align="right">

# أمثلة كورس ٨ — التقييم والتحسين الذاتي

تلات أمثلة بتبني نفس خط الكورس بالترتيب: وكيل استرجاع بأدوات منفصلة، بعدين تقييمه بالمقاييس السبعة، بعدين تجميع النتائج وتحويلها لقرارات. كل مثال ملف بايثون واحد بيشتغل **بوضع ديمو من غير مفتاح API ومن غير أي مكتبة خارجية** (stdlib بس)؛ درجات DeepEval هنا محاكاة بقواعد شفافة بدل قاضي LLM عشان تشوف كل مقياس بيقيس إيه.

من إعداد أحمد عبدالله.

| المثال | بيعلّم إيه | موضوع الكورس | التشغيل |
|---|---|---|---|
| [01 — وكيل استرجاع بأدوات](01_refund_agent_tools.py) | أدوات منفصلة، تذكرة مش فلوس، قاعدة ٣٠ يوم، وtrace لكل قرار | [٥ — المشروع: وكيل استرجاع](../../courses/course-08-eval-self-improvement/topics/05-المشروع-وكيل-استرجاع.md) · [٧ — الأدوات والوكيل والذاكرة](../../courses/course-08-eval-self-improvement/topics/07-الأدوات-والوكيل-والذاكرة.md) | `python examples/course-08/01_refund_agent_tools.py` |
| [02 — المقاييس السبعة بمحاكاة](02_seven_metrics_simulated.py) | تقييم الإجابة والأفعال على goldens، بعتبة وسبب لكل درجة | [٨ — مجموعة الاختبار والسيناريوهات](../../courses/course-08-eval-self-improvement/topics/08-مجموعة-الاختبار-والسيناريوهات.md) · [٩ — المقاييس السبعة](../../courses/course-08-eval-self-improvement/topics/09-المقاييس-السبعة.md) | `python examples/course-08/02_seven_metrics_simulated.py` |
| [03 — تجميع وقرارات](03_aggregate_and_decide.py) | متوسطات ونسب نجاح تتحول لقرار: تعديل أداة، إعادة تعريف مقياس، تصليح prompt | [١٠ — تجميع المقاييس والقرارات](../../courses/course-08-eval-self-improvement/topics/10-تجميع-المقاييس-والقرارات.md) · [٣ — حالات الفشل والتقييم](../../courses/course-08-eval-self-improvement/topics/03-حالات-الفشل-والتقييم.md) | `python examples/course-08/03_aggregate_and_decide.py` |

التشغيل من **جذر الريبو**، ومفيش أي تثبيت مطلوب للأمثلة دي. ملاحظات الكورس كاملة في [README الكورس](../../courses/course-08-eval-self-improvement/README.md).

</div>
