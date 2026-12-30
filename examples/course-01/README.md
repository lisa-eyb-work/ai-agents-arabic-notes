<div dir="rtl" align="right">

# أمثلة كورس ١ — AI Engineering (neonlearn)

أمثلة عملية من صلب [كورس ١](../../courses/course-01-neonlearn-ai-engineering/README.md): الكورس ده شرحه كله في README واحد متقسم «كواكب»، فكل مثال مربوط بالكوكب بتاعه هناك. كل مثال ملف بايثون واحد بيشتغل **من غير مفتاح API ومن غير أي مكتبة خارجية** (stdlib بس) في وضع ديمو بمحاكاة مقروءة، وبيطبع مخرجاته وبيشرح الفكرة اللي بيطبقها.

من إعداد أحمد عبدالله.

## الأمثلة

| المثال | الفكرة من الكورس | الشرح في الكورس | أمر التشغيل |
|---|---|---|---|
| [01_embeddings_cosine.py](01_embeddings_cosine.py) | الـ embeddings والبحث الدلالي بـ cosine similarity: النص ڤيكتور، والمعنى مسافة (الكوكب ٣) | [README الكورس — الكوكب ٣: الـ Embeddings والبحث الدلالي](../../courses/course-01-neonlearn-ai-engineering/README.md) | `python examples/course-01/01_embeddings_cosine.py` |
| [02_rag_pipeline.py](02_rag_pipeline.py) | خط RAG كامل: تقطيع بـ overlap، ڤيكتورز بـ IDs ثابتة ضد التكرار، استرجاع top-k، prompt بالسياق، و«مش موجودة» لما مفيش قرب كفاية (الكوكب ٤) | [README الكورس — الكوكب ٤: RAG](../../courses/course-01-neonlearn-ai-engineering/README.md) | `python examples/course-01/02_rag_pipeline.py` |
| [03_tokens_temperature_cost.py](03_tokens_temperature_cost.py) | التوكنز وعدّ الدخل والخرج منفصلين، حساب التكلفة، وtemperature وتوزيع احتمالات التوكن الجاي (الكوكب ١) | [README الكورس — الكوكب ١: الشات بوت من الصفر](../../courses/course-01-neonlearn-ai-engineering/README.md) | `python examples/course-01/03_tokens_temperature_cost.py` |

## إزاي تشغّل؟

من **جذر الريبو**:

```bash
python examples/course-01/01_embeddings_cosine.py
python examples/course-01/02_rag_pipeline.py
python examples/course-01/03_tokens_temperature_cost.py
```

مفيش تثبيت ولا مفاتيح: الأمثلة بتحاكي الموديل (MiniLM للـ embeddings، والموديل اللغوي للتوليد) بكود stdlib مقروء، فاللي بتشوفه هو هيكل الفكرة وخطواتها بالظبط، والأرقام محسوبة فعليًا من الكود. الفرق عن الحقيقي مكتوب في كل ملف: المحاكاة بتطابق الكلمات مش المعنى العميق، وأسعار التوكنز افتراضية للتوضيح — راجع صفحة أسعار المزوّد الحالية قبل أي حساب حقيقي.

</div>
