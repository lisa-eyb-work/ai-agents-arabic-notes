<div dir="rtl" align="right">

# أمثلة كورس ٢ — AI Agents من الصفر (Sarah Ghanem)

أمثلة عملية من مرحلة بايثون في [كورس ٢](../../courses/course-02-sarah-ghanem-ai-agents-from-scratch/README.md): أول وكيل، إضافة الأدوات، والحماية — بنفس وكيل السفر اللي الكورس بيبنيه. كل مثال ملف بايثون واحد بيشتغل **من غير مفتاح API ومن غير أي مكتبة خارجية** (stdlib بس) في وضع ديمو، وبيطبع مخرجاته وبيشرح الفكرة اللي بيطبقها.

من إعداد أحمد عبدالله.

## الأمثلة

| المثال | الفكرة من الكورس | الشرح في الكورس | أمر التشغيل |
|---|---|---|---|
| [01_travel_agent_json.py](01_travel_agent_json.py) | أول وكيل تخطيط: عرّف شكل الـ output JSON الأول، وبعدها ابني الوكيل واتحقق من الحقول والميزانية قبل الاستخدام | [فيديو ٦ — بناء أول AI Agent بـ Python](../../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) · [فيديو ٢ — سبع مكونات أساسية](../../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) | `python examples/course-02/01_travel_agent_json.py` |
| [02_agent_tools_loop.py](02_agent_tools_loop.py) | إضافة أدوات للوكيل: الأدوات لازم تتسمى في الـ instructions، حلقة تنفيذ بحد خطوات، وخطأ الأداة بيرجع للوكيل بدل ما يوقع البرنامج | [فيديو ٧ — إضافة Tools للـ AI Agent](../../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) · [فيديو ١٢ — التحكم في التصرف بالـ instructions](../../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) | `python examples/course-02/02_agent_tools_loop.py` |
| [03_guardrail_tripwire.py](03_guardrail_tripwire.py) | الـ Guardrails: حارس إنبوت قبل الموديل وTripwire بيوقف العملية، وحارس أوت بوت بيخفي البيانات الحساسة من الرد | [فيديو ٩ — Guardrails وحماية الوكيل](../../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) | `python examples/course-02/03_guardrail_tripwire.py` |

## إزاي تشغّل؟

من **جذر الريبو**:

```bash
python examples/course-02/01_travel_agent_json.py
python examples/course-02/02_agent_tools_loop.py
python examples/course-02/03_guardrail_tripwire.py
```

مفيش تثبيت ولا مفاتيح: «الموديل» في الديمو قواعد وسيناريوهات مقروءة جوه كل ملف، لكن الهيكل هو هيكل الكورس نفسه — instructions، شكل output معرّف، تحقق، أدوات بتنفّذ فعليًا، وحرّاس قبل الموديل وبعده. الخطوة اللي بعد الأمثلة دي في الكورس هي الذاكرة: [فيديو ١٠ — الذاكرة والوكيل النهائي](../../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md).

</div>
