<div dir="rtl" align="right">

# أمثلة كورس ٦ — هندسة الـ AI من الصفر (Tech With Mala)

أمثلة عملية من [كورس ٦](../../courses/course-06-ai-engineering-full-course/README.md): طرق التقطيع، السلاسل Chains، وفريق الوكلاء CrewAI. كل مثال ملف بايثون واحد بيشتغل **من غير مفتاح API ومن غير أي مكتبة خارجية** (stdlib بس) في وضع ديمو بمحاكاة بنفس شكل LangChain وCrewAI وأسمائهم.

من إعداد أحمد عبدالله.

## الأمثلة

| المثال | الفكرة من الكورس | الشرح في الكورس | أمر التشغيل |
|---|---|---|---|
| [01_chunking_methods.py](01_chunking_methods.py) | طرق التقطيع على نفس النص ومقارنتها: character وword وsentence وparagraph والـ overlapping فوق أي طريقة | [موضوع ٠٦ — قواعد المتجهات وطرق التقطيع](../../courses/course-06-ai-engineering-full-course/topics/06-قواعد-المتجهات-والتقطيع.md) · [موضوع ٠٥ — LangChain وRAG](../../courses/course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) | `python examples/course-06/01_chunking_methods.py` |
| [02_chains_sequential_router.py](02_chains_sequential_router.py) | السلاسل: Single Chain بـ `prompt \| llm`، وSequential outline ثم بوست بنداء واحد، وRouter بيوجّه السؤال الحسابي لسلسلة الحساب | [موضوع ٠٩ — السلاسل Chains](../../courses/course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) · [موضوع ١٠ — سلاسل RAG وRouter وSQL](../../courses/course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) | `python examples/course-06/02_chains_sequential_router.py` |
| [03_crew_sequential.py](03_crew_sequential.py) | فريق وكلاء: كل وكيل role وgoal وbackstory، وكل مهمة وصف ومخرج متوقع ومسؤول، وعملية sequential بتعدّي السياق | [موضوع ١١ — CrewAI: فريق وكلاء](../../courses/course-06-ai-engineering-full-course/topics/11-crewai-فريق-وكلاء.md) | `python examples/course-06/03_crew_sequential.py` |

## إزاي تشغّل؟

من **جذر الريبو**:

```bash
python examples/course-06/01_chunking_methods.py
python examples/course-06/02_chains_sequential_router.py
python examples/course-06/03_crew_sequential.py
```

مفيش تثبيت ولا مفاتيح: «الموديل» قواعد ديمو مقروءة، لكن المكونات هي مكونات الكورس نفسها — قالب prompt بيتصل بالـ pipe، سلسلة مخرجها مدخل اللي بعدها، راوتر بيختار، وفريق مهامه بتتسلسل بالسياق. لما تنقل للحقيقي بيتبدّل الموديل وبتتضاف الأدوات، والهيكل بيفضل زي ما هو.

</div>
