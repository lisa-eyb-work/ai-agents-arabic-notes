<div dir="rtl" align="right">

# أمثلة كورس ٣ — Agentic AI 2027 (Mayank Aggarwal)

أمثلة عملية من الأساسيات التقنية في [كورس ٣](../../courses/course-03-mayank-agentic-ai-2027/README.md): JSON، الـ APIs بتشبيه المطعم، والـ workflows بالـ triggers والنود. كل مثال ملف بايثون واحد بيشتغل **من غير مفتاح API ومن غير أي مكتبة خارجية** (stdlib بس) في وضع ديمو بمحاكاة، وبيطبع مخرجاته وبيشرح الفكرة اللي بيطبقها.

من إعداد أحمد عبدالله.

## الأمثلة

| المثال | الفكرة من الكورس | الشرح في الكورس | أمر التشغيل |
|---|---|---|---|
| [01_json_nested.py](01_json_nested.py) | JSON مفتاح وقيمة، أنواع القيم، والـ nested JSON (JSON جوه JSON) زي ردود الـ APIs وبيانات النود | [موضوع ٠٨ — JSON](../../courses/course-03-mayank-agentic-ai-2027/topics/08-json.md) | `python examples/course-03/01_json_nested.py` |
| [02_api_client_mock.py](02_api_client_mock.py) | API client على سيرفر وهمي: endpoints، مفتاح مع كل طلب، وأكواد الحالة 200 و401 و404، وحساب تكلفة التوكنز | [موضوع ٠٩ — APIs: تشبيه المطعم](../../courses/course-03-mayank-agentic-ai-2027/topics/09-apis-تشبيه-المطعم.md) · [موضوع ١٠ — مفاتيح API وأكواد الحالة والتكلفة](../../courses/course-03-mayank-agentic-ai-2027/topics/10-مفاتيح-API-وأكواد-الحالة-والتكلفة.md) | `python examples/course-03/02_api_client_mock.py` |
| [03_workflow_trigger_nodes.py](03_workflow_trigger_nodes.py) | workflow بيبدأ بـ trigger والبيانات JSON بتعدّي نود ورا نود: تحقق، تحويل، شرط أولوية، فعل أخير | [موضوع ٠٦ — الـ triggers وأول workflow حقيقي](../../courses/course-03-mayank-agentic-ai-2027/topics/06-الـtriggers-وأول-workflow-حقيقي.md) · [موضوع ٠٥ — أساسيات n8n](../../courses/course-03-mayank-agentic-ai-2027/topics/05-أساسيات-n8n.md) | `python examples/course-03/03_workflow_trigger_nodes.py` |

## إزاي تشغّل؟

من **جذر الريبو**:

```bash
python examples/course-03/01_json_nested.py
python examples/course-03/02_api_client_mock.py
python examples/course-03/03_workflow_trigger_nodes.py
```

مفيش تثبيت ولا شبكة ولا مفاتيح حقيقية: السيرفر في مثال الـ API وهمي في الذاكرة بنفس قواعد الكورس (endpoints ومصادقة وأكواد حالة)، والـ workflow محاكاة لشكل n8n من غير ما تحتاج تثبّتها. أرقام تكلفة التوكنز هي أرقام الكورس وقت التسجيل وبتتغير — راجع أسعار المزوّد الحالية.

</div>
