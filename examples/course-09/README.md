<div dir="rtl" align="right">

# أمثلة كورس ٩ — منصة وكلاء متعددة على MERN

تلات أمثلة بتحاكي قلب معمارية الكورس ببايثون: سيشن Redis، توجيه الـ gateway على الميكروسيرفس، وذاكرة شات Redis مع راوتر وكلاء. كل مثال ملف واحد بيشتغل **بوضع ديمو من غير مفتاح API ومن غير أي مكتبة خارجية** (stdlib بس) ومن غير خوادم حقيقية — المحاكاة بنفس العمليات والعقود (SETEX/GET/DEL، هيدر الهوية، نافذة الذاكرة) عشان الفكرة توصل قبل ما تبني الستاك كله.

من إعداد أحمد عبدالله.

| المثال | بيعلّم إيه | موضوع الكورس | التشغيل |
|---|---|---|---|
| [01 — سيشن Redis بمحاكاة](01_redis_session_simulated.py) | login/logout، TTL، وauth middleware بيرد 401 من غير سيشن | [٣ — تسجيل الدخول والسيشن](../../courses/course-09-multi-agent-platform-mern/topics/03-تسجيل-الدخول-والسيشن.md) · [٤ — Redis والسيشن والحماية](../../courses/course-09-multi-agent-platform-mern/topics/04-redis-والسيشن-والحماية.md) | `python examples/course-09/01_redis_session_simulated.py` |
| [02 — توجيه الـ gateway](02_gateway_routing.py) | عنوان واحد للواجهة، توجيه للخدمات، تمرير هوية، و404/401/502 | [١ — نظرة على المشروع](../../courses/course-09-multi-agent-platform-mern/topics/01-نظرة-على-المشروع.md) · [٢ — الهيكل والميكروسيرفس والgateway](../../courses/course-09-multi-agent-platform-mern/topics/02-الهيكل-والميكروسيرفس-والgateway.md) | `python examples/course-09/02_gateway_routing.py` |
| [03 — ذاكرة شات وراوتر وكلاء](03_chat_memory_redis.py) | قائمة رسائل لكل محادثة، نافذة ذاكرة محدودة، اختيار وكيل متخصص، عنوان تلقائي | [٥ — خدمة الشات](../../courses/course-09-multi-agent-platform-mern/topics/05-خدمة-الشات.md) · [٩ — الرسائل وذاكرة Redis](../../courses/course-09-multi-agent-platform-mern/topics/09-الرسائل-والإدخال-وذاكرة-redis.md) · [١٠ — العنوان ووكيل البحث](../../courses/course-09-multi-agent-platform-mern/topics/10-العنوان-ووكيل-البحث-والعرض.md) | `python examples/course-09/03_chat_memory_redis.py` |

التشغيل من **جذر الريبو**، ومفيش أي تثبيت مطلوب للأمثلة دي. ملاحظات الكورس كاملة في [README الكورس](../../courses/course-09-multi-agent-platform-mern/README.md).

</div>
