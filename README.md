<div dir="rtl" align="right">

# AI Agents من الصفر للاحتراف — ملاحظات وشرح بالعربي

شرح مكتوب بالعربي المصري لكل فيديو في بلاي ليست **AI Agents من الصفر للاحتراف**، مع أمثلة عملية وخلاصة لكل محور. الهدف إنك تقدر ترجع للريبو ده كمرجع مكتوب بدل ما ترجع تعيد الفيديوهات.

**البلاي ليست:** https://youtube.com/playlist?list=PL9Qegr_MRNAE8b0L2yG7wG0cPB3FyDrUo
**القناة:** [Sarah Ghanem – AI & Automation (بالعربي)](https://www.youtube.com/@SarahGhanemAI)

[![CI](https://github.com/lisa-eyb-work/ai-agents-arabic-notes/actions/workflows/ci.yml/badge.svg)](https://github.com/lisa-eyb-work/ai-agents-arabic-notes/actions/workflows/ci.yml)

---

## الدياجرامز

![دورة شغل الوكيل](assets/01-دورة-شغل-الوكيل.svg)

![المكونات السبعة](assets/02-المكونات-السبعة.svg)

---

## نسبة العمل

**شرح وملاحظات من إعداد أحمد عبدالله، مبني على بلاي ليست «AI Agents من الصفر للاحتراف» لقناة «Sarah Ghanem – AI & Automation (بالعربي)».**

الملاحظات دي مستقلة: مش تابعة للقناة ولا معتمدة منها، وحقوق الفيديوهات وأصحابها محفوظة لأصحابها. المحتوى هنا **شرح وفهم** بأسلوب الكاتب، مش نص الفيديوهات ولا ترجمة حرفية ليها.

---

## ديمو: واجهة تحكم للوكيل

فولدر [`console/`](console/) فيه تطبيق كامل: صفحة عامة فيها شات مع وكيل دعم بحد رسايل يومي، ولوحة أدمن بتسجيل دخول تتحكم في التعليمات والحماية والمزوّد والحدود والسجل — كله على الطبقة المجانية في Cloudflare (ستاتيك على Pages + دوال JS + D1).

```
console/src/app/        الصفحات (عامة + أدمن)
console/functions/      دوال Pages (الشات، الأدمن، الحدود)
console/knowledge/      معرفة الوكيل
console/schema.sql      جداول D1
console/docs/           الدوكيومنتيشن
```

**الديمو شغال:** https://eyb-agent-console.pages.dev

اللي جواه:

- **وكيل بيع** بمسار خمس مراحل (فتح → تشخيص → قيمة → اعتراضات → طلب تواصل)، ومكتبة ردود على الاعتراضات، وقاعدة إن أي سؤال مباشر يتجاوب الأول من المعرفة — وممنوع أي رقم أو دليل اجتماعي مش منشور على الموقع.
- **التقاط الطلبات:** فورم بيانات بموافقة صريحة، وترتيب أولوية (score)، وتاب مستقل في اللوحة.
- **الهاندأوف:** زر واتساب + إيميل + ملخص من كلام الزائر — وبيظهر كمان لما مزوّد الموديل يفشل.
- **تتبع الزائر:** كوكي أول-طرف، بصمة IP مشفّرة، وحد يومي على الزائر والـIP مع بعض.
- **خصوصية:** السطر المعتمد تحت الشات + صفحة `/privacy/`.
- **فانل:** هيدر بالوعد والدليل فوق الشات، اختبار A/B على مستوى الزائر، وقمع تحويل في اللوحة.
- **دوكيومنتيشن كامل** لكل جزء في [`console/docs/`](console/docs/).

التفاصيل والتشغيل المحلي في [`console/README.md`](console/README.md).

---

## الريبو منظّم إزاي؟

```
README.md              الملف اللي إنت فيه: الفهرس وطريقة الاستخدام
courses/               الكورسات، كل كورس فولدر مستقل (٩ كورسات، بترتيب إضافته)
  course-01-…/         كورس neonlearn — الشرح الكامل في README
  course-02-…/         كورس سارة غانم (أصل الريبو) — نظرة عامة + videos/ جواه
knowledge-map/         خريطة المعرفة: كل موضوع في كورسات الريبو، متطلباته، وترتيب التعلّم
topics/                ملف لكل محور بيجمع الفيديوهات اللي بتتكلم في نفس الحاجة
glossary.md            المصطلحات عربي/إنجليزي
assets/                دياجرامز وصور، مرقّمة زي الفيديوهات
templates/             قوالب جاهزة للنسخ (prompt، guardrails، سكيما أداة، n8n)
examples/              أمثلة بايثون شغالة — بتشتغل من غير مفتاح (وضع ديمو)
setup/                 إعداد المزوّد المجاني، وإعداد ويندوز خطوة بخطوة
tools/                 سكربتات صغيرة (حاسبة التكلفة، فحص اللينكات)
site/                  مولّد موقع ستاتيك عربي من بيانات الخريطة (site/build.py)
console/               تطبيق كامل: شات وكيل بيع + لوحة أدمن على Cloudflare (الديمو فوق)
LEARNING-PATH.md       تلات مسارات تعلّم حسب الوقت المتاح
TROUBLESHOOTING.md     أعراض وحلول للمشاكل الشائعة
```

- **ترقيم الفيديوهات (١–١٨) بترتيب البلاي ليست** مش بتاريخ النشر، عشان اللينك يبقى ثابت، والفيديوهات دي بقت جوه [`courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/`](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/) بأرقامها زي ما هي. أرقام الفيديو اللي في عناوين يوتيوب مش متطابقة مع الترتيب، فالعنوان الأصلي مكتوب بالحرف في أول كل ملف.
- **ترقيم الكورسات في `courses/` مختلف:** الرقم = ترتيب إضافته للفولدر مش ترتيب مشاهدة، فكورس سارة رقمه ٢ مع إنه أصل الريبو وأقدم. التفاصيل في [`courses/README.md`](courses/README.md).
- كل ملف فيديو فيه: العنوان الأصلي واللينك، ثم الفكرة في سطرين، ثم الشرح، ثم مثال عملي متسلسل، ثم «خد بالك»، ثم أهم حاجة تاخدها.
- ملفات `topics/` هي اللي بتحوّل الريبو من أرشيف لمرجع: كل محور فيه خلاصة وربط بالفيديوهات بتاعته.
- **[`knowledge-map/`](knowledge-map/README.md)** هو اللي بيربط كورسات الريبو ببعض: ١٥٥ موضوع، ٧٢ مفهوم، ومتطلبات كل موضوع، وترتيب تعلّم واحد بدل ترتيب منفصل لكل كورس. الأرقام دي محسوبة من [`map.json`](knowledge-map/map.json) ومتحقَّق منها في CI. ابدأ من [`learning-path.md`](knowledge-map/learning-path.md) لو عايز تمشي، أو [`concepts.md`](knowledge-map/concepts.md) لو بتدور على موضوع معيّن.

---

## السبعة مكونات ← فين في الكود

الفيديوهات بتشرح السبعة مكونات على الورق. الجدول ده بيقول كل مكوّن فين **في الكود** هنا — تقدر تفتح الملف وتشوفه شغال، مش بس تقرا عنه.

| المكوّن | الشرح | في أمثلة بايثون | في الكونسول (النسخة المنشورة) |
|---|---|---|---|
| ١. طبقة الذكاء (الموديل) | [فيديو ٢](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) | `resolve_provider()` في [01](examples/sales/01_lead_qualification.py) — تلات مزوّدين، تبديل بمتغير | [`functions/lib/provider.js`](console/functions/lib/provider.js) |
| ٢. الذاكرة | [فيديو ١٠](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) | — (الأمثلة مقصودة من غير ذاكرة، عشان الملف يبقى مقروء) | [`functions/lib/prompt.js`](console/functions/lib/prompt.js) + جدول `messages` في [`schema.sql`](console/schema.sql) |
| ٣. الأدوات | [فيديو ٧](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) | [02](examples/sales/02_order_status.py) — تلات أدوات على `data/orders.csv` | — (الديمو بيرد من المعرفة، من غير أدوات) |
| ٤. التحقق من الـoutput | [فيديو ٢](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) · [فيديو ٦](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) | `validate_lead()` في [01](examples/sales/01_lead_qualification.py) | `checkOutput()` في [`functions/lib/guardrails.js`](console/functions/lib/guardrails.js) |
| ٥. التحكم والمنطق | [فيديو ١٢](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) | الـloop وحد الخطوات في [02](examples/sales/02_order_status.py) | ترتيب الخطوات في [`functions/api/chat.js`](console/functions/api/chat.js) |
| ٦. الاسترجاع من الأخطاء | [فيديو ١٧](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) | `run_tool()` بيرجّع `ERROR:` بدل ما يوقف البرنامج | أكواد الخطأ في [`provider.js`](console/functions/lib/provider.js) و`chat.js` |
| ٧. الحماية والموافقة البشرية | [فيديو ٩](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) · [فيديو ١٦](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) | [03](examples/sales/03_guardrails.py) — الحارس كامل من غير موديل | [`functions/lib/guardrails.js`](console/functions/lib/guardrails.js) + [قواعد جاهزة](templates/guardrail-rules.md) |

---

## الفهرس

فيديوهات كورس سارة غانم (أصل الريبو)، وملفاتها في [`courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/`](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/).

| # | العنوان الأصلي | الفيديو | الملف | أهم فكرة في سطر |
|---|---|---|---|---|
| ١ | AI Agents Simplified | [لينك](https://www.youtube.com/watch?v=LkM38ksBvEc) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) | الوكيل = هدف + تخطيط + أدوات + ذاكرة + إعادة تخطيط، مش شات بوت |
| ٢ | 7 مكونات أساسية لتصميم AI Agent صح | [لينك](https://www.youtube.com/watch?v=oRZaO96Y3aA) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) | التصميم قبل الكود: ٧ مكونات هي الفرق بين ديمو وبرودكشن |
| ٣ | 3 \| Setting up the development environment | [لينك](https://www.youtube.com/watch?v=53T0hWbJTwA) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) | Python + VS Code + بيئة افتراضية قبل أي سطر كود |
| ٤ | 4 \| Installing the required libraries | [لينك](https://www.youtube.com/watch?v=wMGRVZLrbpY) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/04-تثبيت-المكتبات.md) | أمر واحد بيقرأ requirements.txt ويثبّت كل حاجة |
| ٥ | 5 \| Getting an OpenAI API Key | [لينك](https://www.youtube.com/watch?v=cotBCWCvNOk) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) | السر في .env من غير تنصيص، ومش جوه الكود |
| ٦ | 6 \| بناء أول AI Agent بـ Python و OpenAI | [لينك](https://www.youtube.com/watch?v=sRCwU7OumEY) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) | عرّف شكل الـ output الأول، وبعدها ابني الوكيل |
| ٧ | إضافة Tools للـ AI Agent | [لينك](https://www.youtube.com/watch?v=TELXxw6r644) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) | أداة مش معرّفة في الـ instructions = أداة مش مستخدمة |
| ٨ | Building Multi AI Agents | [لينك](https://www.youtube.com/watch?v=24exfqVogOs) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) | handoff ولا agents as tools؟ القرار حسب المسؤولية |
| ٩ | Agent Guardrails | [لينك](https://www.youtube.com/watch?v=VI4qoD7YAos) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) | حارس قبل الموديل يوقف الإنبوت الغلط في ثواني |
| ١٠ | Memory + Final AI Agent | [لينك](https://www.youtube.com/watch?v=rQAAwCpAtbQ) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) | session + فايل واحد بيفرق بين وكيل بيفتكر ووكيل بيبدأ من الصفر |
| ١١ | بناء AI Sales Agent بـ n8n | [لينك](https://www.youtube.com/watch?v=uWP6UXeD518) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) | نفس المكونات في أداة تانية، والموديل حسب سرعة الرد المطلوبة |
| ١٢ | إزاي نتحكم في تصرّف AI Agent؟ | [لينك](https://www.youtube.com/watch?v=w-ECvpDQDnQ) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) | دور، هدف، تاسكس، أدوات، فلو — وبعدها نقد من موديل تاني |
| ١٣ | Adding a Knowledge Base | [لينك](https://www.youtube.com/watch?v=34f1cY-9GYU) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) | ملف + استخراج نص + موديل يجاوب من النص بس |
| ١٤ | إضافة Tools (أسعار – بيانات – APIs) | [لينك](https://www.youtube.com/watch?v=lJX-fnIpP54) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) | الموديل يقرر، والأداة تحسب وتنفّذ |
| ١٥ | اختبار AI Sales Agent | [لينك](https://www.youtube.com/watch?v=AGBl2Oz9KnA) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/15-اختبار-الوكيل.md) | اختبر زي البرودكشن، والنجاح مش معناه الجاهزية |
| ١٦ | حماية AI Agent بـ Guardrails في n8n | [لينك](https://www.youtube.com/watch?v=ba47F5JVURQ) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) | كلمات مفتاحية للبديهي، وjailbreak بموديل يفهم المحاولة |
| ١٧ | جعل AI Agent جاهز للبرودكشن | [لينك](https://www.youtube.com/watch?v=vI4HGh-aJK8) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) | سجّل الفشل، أعِد المحاولة، خطة بديلة، ومعالج عام |
| ١٨ | Gen AI؟ Agentic؟ RAG؟ | [لينك](https://www.youtube.com/watch?v=c2b1YyUQuVI) | [الملف](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) | محتاج AI أصلاً؟ ومحتاج أكشن ولا محتوى؟ |

---

## المحاور

| المحور | الملف | الفيديوهات |
|---|---|---|
| المفاهيم والأساسيات | [topics/01-مفاهيم-اساسية.md](topics/01-مفاهيم-اساسية.md) | ١٨، ١، ٢ |
| بناء وكيل بالبايثون | [topics/02-بناء-وكيل-بالبايثون.md](topics/02-بناء-وكيل-بالبايثون.md) | ٣، ٤، ٥، ٦، ٧ |
| وكلاء متعددين | [topics/03-وكلاء-متعددين.md](topics/03-وكلاء-متعددين.md) | ٨ |
| الحماية والتحكم | [topics/04-الحماية-والتحكم.md](topics/04-الحماية-والتحكم.md) | ٩، ١٦ |
| الذاكرة | [topics/05-الذاكرة.md](topics/05-الذاكرة.md) | ١٠ |
| البناء بـ n8n | [topics/06-البناء-بـn8n.md](topics/06-البناء-بـn8n.md) | ١١، ١٢، ١٣، ١٤، ١٥، ١٧ |

**اقرأ إزاي؟** لو جديد على الموضوع: ابدأ بالمحور الأول (١٨ ثم ١ ثم ٢)، وبعدها المحور التاني بالترتيب. لو جاي من n8n: المحور الأول والمحور السادس هيدّوك الأساس والتنفيذ. والمصطلحات في [glossary.md](glossary.md).

---

## الكورسات (من برّه البلاي ليست)

كورسات كاملة من قنوات تانية، بتتشرح بنفس الأسلوب، لكن مش من البلاي ليست.

**الفرق:** كل كورس فولدر مستقل جوه `courses/`، ورقمه = ترتيب إضافته للريبو (مش ترتيب مشاهدة). وفيديوهات كورس سارة — اللي كان فولدرها `videos/` في الجذر قبل التنظيم ده — بقت جوه فولدر الكورس في `videos/`، بأرقامها وأسمائها زي ما هي. التفاصيل والاصطلاح في [courses/README.md](courses/README.md).

| # | الكورس | المصدر | المدة | الفصول | الملف |
|---|---|---|---|---|---|
| ١ | AI Engineering Full Course (LLMs, RAG, LangChain, LangGraph, AI Agents) | [neonlearn](https://www.youtube.com/channel/UCGMRROa0-RfC9mTDyI3DVhQ) | 8:31:32 | ٦٥ | [الشرح](courses/course-01-neonlearn-ai-engineering/README.md) |
| ٢ | AI Agents من الصفر للاحتراف — **أصل الريبو** | [Sarah Ghanem](https://www.youtube.com/@SarahGhanemAI) | 2:36:45 | ١٨ | [نظرة عامة + فهرس](courses/course-02-sarah-ghanem-ai-agents-from-scratch/README.md) |
| ٣ | Agentic AI Full Course 2027 — Build AI Agents From Scratch | [Mayank Aggarwal](https://www.youtube.com/channel/UCcYKjf55fmOsJW_on8UIs9w) | 11:58:27 | ٢٢ | [الشرح](courses/course-03-mayank-agentic-ai-2027/README.md) |
| ٤ | Learn Agentic AI From Zero in 2027 — Build Real-World AI Agents (12 Hours) | [Asadullah AI](https://www.youtube.com/@aiasadullah) | ١١س٥٣د | ٣٤ فصل · ٢٧ موضوع | [الشرح](courses/course-04-asadullah-agentic-ai-12h/README.md) |
| ٦ | AI Engineering Full Course for Beginners (LLMs, RAG, LangChain, Agents) | [Tech With Mala](https://www.youtube.com/channel/UC2_X9JyHWEPtSatHfVmglcA) | ١١س٤٣د | ٥٩ فصل · ١٣ موضوع | [الشرح](courses/course-06-ai-engineering-full-course/README.md) |
| ٧ | Agentic AI (٢١س) + AI Engineer Full Course (٤٢س) | [Simplilearn](https://youtu.be/CW01eBY9rGk) | ٢١س٥١د + ٤٢س٤٢د | ١٤٤ مقطع · ٢٥ موضوع | [الشرح](courses/course-07-simplilearn-agentic-ai/README.md) |
| ٨ | التحسين الذاتي (RSI) + نظام تقييم بـ DeepEval | [Sean's AI Stories](https://www.youtube.com/channel/UCx-OfB7xsTN_GnoplitHfXg) + [AI Career Lab](https://www.youtube.com/channel/UC021qI1mjAMJWG8p1jUE2ZA) | ٠س٢١د + ٢س٥٣د | ١٠ مواضيع | [الشرح](courses/course-08-eval-self-improvement/README.md) |
| ٩ | منصة وكلاء AI متعددة على MERN — ميكروسيرفس + LangGraph | [VIRTUAL CODE](https://youtu.be/HqXltXGn16E) | ١٠س٤٣د | ٢٥ فصل · ١٠ مواضيع | [الشرح](courses/course-09-multi-agent-platform-mern/README.md) |
| ١٠ | بيع وبناء وكلاء الـ AI (Albert Olgaard + Michele Torti + Callum Carver) | ٣ قنوات | ٧س٣٠د + ٣س٤١د + ٤س٣٠د | ٣ فيديوهات · ٢٣ موضوع | [الشرح](courses/course-10-selling-ai-agents/README.md) |




---

## إزاي تستخدم الملاحظات؟

- **عندك وقت محدود؟** [LEARNING-PATH.md](LEARNING-PATH.md) فيه تلات مسارات: ساعة / يوم / أسبوع، كل واحد بالترتيب وإيه اللي يتخطاه.
- **عايز تفهم محور كامل بسرعة؟** ابدأ من ملف المحور في [topics/](topics/)، وبعدها ارجع لملفات الفيديوهات اللي جواه.
- **بتكتب كود؟** [templates/](templates/) فيه قوالب جاهزة (system prompt، قواعد guardrails، سكيما أداة، نسخة n8n).
- **عايز تشغّل كود على طول؟** [examples/](examples/) فيه أمثلة بايثون كاملة، وكل واحد بيشتغل **من غير مفتاح API** (وضع ديمو) — وبمفتاح بينادي موديل حقيقي.
- **على ويندوز؟** [setup/windows.md](setup/windows.md) فيه التفعيل للـPowerShell والـCMD، وسياسة التنفيذ، والعربي في التيرمنال.
- **عندك مشكلة في وكيل شغال؟** [TROUBLESHOOTING.md](TROUBLESHOOTING.md) بيبدأ من العرض مش من الكود.
- **عايز تقدّر التكلفة قبل ما تبني؟** [tools/cost_calculator.py](tools/cost_calculator.py).
- **مش فاهم مصطلح؟** [glossary.md](glossary.md) — كل مصطلح فيه لينك لأول فيديو شرحه.
- **عايز تتصفح كل حاجة في موقع واحد؟** [`site/`](site/README.md) بيولّد موقع ستاتيك بالعربي من نفس بيانات الخريطة: بحث فوري، صفحة لكل موضوع ومفهوم، ومسار التعلّم. شغّله بـ`python3 site/build.py`.

---

## اللي لسه ناقص

الريبو ده بيوصلك لوكيل شغّال ومفروض إنه واضح فيه إيه اللي مش موجود، عشان محدش يفتكره كامل. القايمة دي مقصودة، مش منسية.

| الناقص | الوضع الحالي | اللي محتاجه |
|---|---|---|
| موديل حقيقي على الديمو | النسخة المنشورة شغالة بمزوّد مضبوط (موديل حقيقي). محليًا، من غير مفتاح، الردود جاهزة (`provider = mock`) | مفتاح واحد من [setup/providers.md](setup/providers.md)، وبعدها تغيير المزوّد من اللوحة |
| RAG حقيقي | المعرفة بتتحط نص في الـprompt (سحب من `llms.txt` + ملفات `knowledge/`) | قاعدة فيكتور (pgvector أو D1 + Vectorize) + chunking، بدل نص كامل |
| تقييم الجودة (evals) | ٦٤ اختبار على الكود (`npm test`) — بيتأكدوا إن الكود بيعمل اللي متوقع | مجموعة حالات حقيقية + مقياس نجاح لكل رد، مش تجربة يدوية |
| متابعة الخطوات (observability) | سجل محادثات كامل + توكنز وزمن الرد لكل رسالة | tracing لكل خطوة وأداة، وتكلفة لكل محادثة |
| وكلاء متعددين | مشروح في [فيديو ٨](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) | مثال شغال واحد (handoff وagents-as-tools) في `examples/` |
| n8n | القوالب نصية ([templates/n8n-system-message.md](templates/n8n-system-message.md)) | workflow JSON جاهز للاستيراد |
| مجالات غير المبيعات | `examples/sales/` بس | كل مجال فولدر لوحده، زي [قاعدة المساهمة](#إزاي-تساهم) |

---

## إزاي تساهم؟

- **تصحيح خطأ** في الشرح أو في اسم مصطلح: افتح Issue أو PR واذكر اسم الملف والجملة. لو الخطأ جاي من التفريغ التلقائي، اكتب ده في الوصف.
- **مثال عملي جديد**: بيتحط في `examples/<المجال>/` — كل مجال في فولدر لوحده، عشان إضافة مجال جديد ما تلمسش اللي قبله.
- **ممنوع**: نسخ نص الكابشن أو ترجمته حرفيًا. الاقتباس القصير مسموح بس لما الجملة نفسها هي المهمة.
- **القاعدة**: أي إضافة تفضل **شرح وفهم** بأسلوب الكاتب، ومصدرها مذكور. مفيش رقم أو ادعاء من غير مصدر.
- **قبل ما تفتح Issue أو PR:** اقرا [`CONTRIBUTING.md`](CONTRIBUTING.md) — فيه أوامر التحقق اللي لازم تعدي، وقاعدة إن ملفات الخريطة مولّدة من `_build/` + `build.py`.

---

## الترخيص

الريبو فيه ترخيصين، كل واحد بيغطي حاجة مختلفة:

| الجزء | الترخيص | الملف |
|---|---|---|
| المحتوى: الشرح، ملفات الفيديوهات، المحاور، المصطلحات، القوالب النصية، الدياجرامز | **CC BY 4.0** — استخدام وإعادة نشر مع ذكر المصدر | [LICENSE](LICENSE) |
| الكود: ملفات `.py` و`.json` والسكربتات | **MIT** | [LICENSE-CODE](LICENSE-CODE) |

**مثال نسبة عند إعادة الاستخدام:** «مبني على ملاحظات أحمد عبدالله — AI Agents من الصفر للاحتراف (رابط الريبو)».

---

## ملاحظة عن المصدر

الشرح مبني على **التفريغ التلقائي (Auto-generated captions)** لفيديوهات البلاي ليست. التفريغ التلقائي فيه أخطاء سمعية وإملائية، فالمصطلحات اتصلحت في الشرح من غير تغيير المعنى. لو جملة في الفيديو كانت غير مسموعة بوضوح، ما اتبناش عليها شرح.

الكود التفصيلي (أسماء الفايلات والحقول والسطور) موجود في ريبو صاحبة القناة:
https://github.com/SarahGhanem/AI-Agents-with-Open-AI-SDK-and-Python

</div>
