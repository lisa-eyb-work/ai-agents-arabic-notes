<div dir="rtl" align="right">

# وكلاء الذكاء الاصطناعي — ملاحظات وشرح بالعربي

شرح مكتوب بالعربي المصري لـ**٩ كورسات** في هندسة وبناء وبيع وكلاء الذكاء الاصطناعي: **٣٠ فيديو، حوالي ١٤١ ساعة، ١٥٥ موضوع**، مع أمثلة عملية وخلاصة لكل محور. الهدف إنك تقدر ترجع للريبو ده كمرجع مكتوب بدل ما ترجع تعيد الفيديوهات.

الريبو بدأ ببلاي ليست **AI Agents من الصفر للاحتراف** لقناة [Sarah Ghanem – AI & Automation (بالعربي)](https://www.youtube.com/@SarahGhanemAI) — https://youtube.com/playlist?list=PL9Qegr_MRNAE8b0L2yG7wG0cPB3FyDrUo — وبعدها اتضاف عليها ٨ كورسات من قنوات تانية، واتربطت كلها بـ[خريطة معرفة واحدة](knowledge-map/README.md): ٧٢ مفهوم ومتطلبات كل موضوع وترتيب تعلّم واحد في ١٤ مرحلة. فهرس الكورسات التسعة تحت في [قسم الكورسات](#الكورسات-التسعة)، وترتيب التعلّم الصح في [knowledge-map/learning-path.md](knowledge-map/learning-path.md).

---
> **🌐 الموقع: https://lisa-eyb-work.github.io/ai-agents-arabic-notes/**
>
> نفس المحتوى كموقع عربي قابل للبحث والفلترة: خريطة المراحل التفاعلية، صفحات المفاهيم، خطط الدراسة، الأمثلة والتمارين، وتتبع تقدمك.
>
> **🤖 مثال تطبيقي حي — جرّب إيجنت خدمة عملاء شغال دلوقتي: https://eyb-agent-console.pages.dev**
>
> ده التطبيق العملي للي الكورسات دي بتشرحه: وكيل بيع ودعم بيرد من قاعدة معرفة، بحدود وحماية والتقاط طلبات ولوحة تحكم — مبني على مفاهيم الريبو نفسه، وتفاصيله في [قسم الديمو](#ديمو-واجهة-تحكم-للوكيل) تحت وفي [`console/`](console/README.md).

## خريطة الريبو: كل حاجة مكانها فين

الريبو كبير، فالخريطتين دول بيختصروا عليك اللف: الأولى بتقول كل محتوى مكانه فين، والتانية بتقول تبدأ منين حسب هدفك. ولو الصور ما فتحتش، الروابط النصية تحت كل خريطة بتوصّلك لنفس الأماكن.

![الريبو متنظّم إزاي: ستة فروع حوالين الريبو — اتعلّم، طبّق بإيدك، افهم وقارن وراجع، مثال حي كامل، تصفّح وانشر، جودة وتوليد](assets/03-الريبو-متنظم-ازاي.svg)

- **اتعلّم:** [الكورسات التسعة](courses/README.md) · [خريطة المعرفة](knowledge-map/README.md) · [خطط الدراسة](study-plans/README.md) و[البداية السريعة](LEARNING-PATH.md) · [المحاور](topics/README.md) و[المصطلحات](glossary.md)
- **طبّق بإيدك:** [الأمثلة العملية](examples/README.md) · [التمارين](exercises/README.md) · [مشاريع capstone](projects/README.md) · [القوالب](templates/README.md) و[الإعداد](setup/providers.md)
- **افهم وقارن وراجع:** [صفحات المفاهيم](concepts/README.md) · [المقارنات](comparisons/README.md) · [الخرائط الذهنية المعرفية](assets/mindmaps/README.md) · [الفلاش كاردز](flashcards/README.md) و[الـcheat sheets](cheat-sheets/README.md)
- **مثال حي كامل:** [الإيجنت الحي](https://eyb-agent-console.pages.dev) · [دراسة حالة البناء](console/case-study.md) · [الكود](console/README.md) · [التوثيق](console/docs/README.md)
- **تصفّح وانشر:** [الموقع](https://lisa-eyb-work.github.io/ai-agents-arabic-notes/) · ناتج البناء في `docs/` · مولّده في [`site/`](site/README.md) · [حل المشاكل](TROUBLESHOOTING.md)
- **جودة وتوليد:** فحص الجودة في [`tools/`](tools/README.md) · وقواعد إضافة كورس جديد في [`courses/README.md`](courses/README.md)

![تتنقّل إزاي حسب هدفك: ستة مسارات — أتعلم من الصفر، أبني وكيل، أبيع وكلاء، أدوّر على مفهوم، أطبّق عملي، أشوف مثال حي](assets/04-تتنقل-ازاي-حسب-هدفك.svg)

- **أتعلم من الصفر:** [بداية سريعة](LEARNING-PATH.md) ← [خطة المبتدئ](study-plans/beginner.md) ← [كورس سارة غانم](courses/course-02-sarah-ghanem-ai-agents-from-scratch/README.md) ← [التمارين](exercises/README.md)
- **أبني وكيل:** [مسار الـ١٤ مرحلة](knowledge-map/learning-path.md) ← [خطة باني الوكلاء](study-plans/agent-builder.md) ← [الأمثلة](examples/README.md) ← [المشاريع](projects/README.md)
- **أبيع وكلاء:** [خطة البيع](study-plans/selling.md) ← [كورس البيع](courses/course-10-selling-ai-agents/README.md) ← [أمثلة البيع](examples/sales/) ← [مشروع وكيل المبيعات](projects/05-sales-agent.md)
- **أدوّر على مفهوم:** [صفحات المفاهيم](concepts/README.md) ← [خريطة المعرفة](knowledge-map/concepts.md) ← [المصطلحات](glossary.md) ← [المقارنات](comparisons/README.md)
- **أطبّق عملي:** [الأمثلة](examples/README.md) ← [التمارين](exercises/README.md) ← [المشاريع](projects/README.md) ← [القوالب](templates/README.md)
- **أشوف مثال حي:** [الإيجنت الحي](https://eyb-agent-console.pages.dev) ← [دراسة الحالة](console/case-study.md) ← [الكود](console/README.md) ← [التوثيق](console/docs/README.md)

الخريطتين مولّدين برمجيًا بـ[`assets/build_repo_maps.py`](assets/build_repo_maps.py)، ودي خرائط تنظيم الريبو نفسه — الخرائط المعرفية للمحتوى مكانها [`assets/mindmaps/`](assets/mindmaps/README.md).

## الدياجرامز

![دورة شغل الوكيل](assets/01-دورة-شغل-الوكيل.svg)

![المكونات السبعة](assets/02-المكونات-السبعة.svg)

و**[الخرائط الذهنية](assets/mindmaps/README.md)** — ١٥ خريطة SVG مولّدة من خريطة المعرفة: خريطة شاملة للـ١٤ مرحلة والـ٧٢ مفهوم، وخريطة لكل كورس من التسعة بمواضيعه، وخرائط أكبر خمس مفاهيم انتشارًا (تشريح الوكيل، الأدوات، الذاكرة، خط RAG، Supervisor) بمواضع ظهورها في الكورسات.

---

## نسبة العمل

**شرح وملاحظات من إعداد أحمد عبدالله، مبنية على الكورسات التسعة اللي في [`courses/`](courses/README.md) — كل كورس مصدره وقناته ولينكه مكتوبين في أول الـREADME بتاعه وفي آخره.**

الملاحظات دي مستقلة: مش تابعة لأي قناة من القنوات دي ولا معتمدة منها، وحقوق الفيديوهات وأصحابها محفوظة لأصحابها. المحتوى هنا **شرح وفهم** بأسلوب الكاتب، مش نص الفيديوهات ولا ترجمة حرفية ليها.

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

التفاصيل والتشغيل المحلي في [`console/README.md`](console/README.md)، وازاي التطبيق ده اتبنى خطوة بخطوة — المعمارية والقرارات والمفاضلات وربطه بمفاهيم الكورسات والمكونات السبعة — في [دراسة حالة الكونسول](console/case-study.md).

---

## الريبو منظّم إزاي؟

```
README.md              الملف اللي إنت فيه: الفهرس وطريقة الاستخدام
courses/               الكورسات التسعة، كل كورس فولدر مستقل (بترتيب إضافته، ورقم ٥ محجوز)
  course-01-…/         neonlearn — الشرح الكامل في README واحد
  course-02-…/         سارة غانم (أصل الريبو) — نظرة عامة + videos/ جواه
  course-03-…/ … course-10-…/   باقي الكورسات — README + topics/ + transcript/
knowledge-map/         خريطة المعرفة: ١٥٥ موضوع في ٩ كورسات، ٧٢ مفهوم، وترتيب التعلّم
concepts/              صفحة موحدة لكل مفهوم من الـ٧٢: تعريف ومواضع ظهور وفروق تغطيات
topics/                المحاور الستة بتاعة كورس سارة غانم، وربطها بباقي الكورسات
glossary.md            المصطلحات عربي/إنجليزي من كل الكورسات
assets/                دياجرامز وخرائط تنظيم الريبو (03 و04)، وmindmaps/ فيها ١٥ خريطة ذهنية معرفية
templates/             قوالب جاهزة للنسخ (prompt، guardrails، سكيما أداة، n8n)
examples/              أمثلة بايثون شغالة: sales/ + ٢٧ مثال، ٣ لكل كورس من التسعة — من غير مفتاح (وضع ديمو)
exercises/             تمارين واختبارات لكل مرحلة من الـ١٤، بحلول قابلة للطي
projects/              خمسة مشاريع capstone متدرجة بمعايير تقييم
comparisons/           جداول مقارنة وقرار: LangChain/LangGraph وhandoff/tools وRAG/fine-tuning وغيرها
flashcards/            ١٤٠ كارت Anki مولّد من المصطلحات والمفاهيم + شرح الاستيراد
cheat-sheets/          صفحة ملخص واحدة لكل مرحلة من الـ١٤، جاهزة للطباعة
site/                  مولّد موقع GitHub Pages العربي (بحث وفلترة وخريطة مراحل وتقدم)
docs/                  ناتج بناء الموقع الجاهز للنشر من main مجلد /docs
setup/                 إعداد المزوّد المجاني، وإعداد ويندوز خطوة بخطوة
tools/                 سكربتات صغيرة (حاسبة التكلفة، وفحص جودة الريبو check_quality.py)
LEARNING-PATH.md       بداية سريعة من كورس سارة غانم: تلات مسارات حسب الوقت المتاح
study-plans/           خطط دراسة أسبوعية بأربع مسارات: مبتدئ، باني وكلاء، من غير كود، بيع
TROUBLESHOOTING.md     أعراض وحلول للمشاكل الشائعة
```

- **ترقيم الفيديوهات (١–١٨) بترتيب البلاي ليست** مش بتاريخ النشر، عشان اللينك يبقى ثابت، والفيديوهات دي بقت جوه [`courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/`](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/) بأرقامها زي ما هي. أرقام الفيديو اللي في عناوين يوتيوب مش متطابقة مع الترتيب، فالعنوان الأصلي مكتوب بالحرف في أول كل ملف.
- **ترقيم الكورسات في `courses/` مختلف:** الرقم = ترتيب إضافته للفولدر مش ترتيب مشاهدة، فكورس سارة رقمه ٢ مع إنه أصل الريبو وأقدم. التفاصيل في [`courses/README.md`](courses/README.md).
- كل ملف فيديو فيه: العنوان الأصلي واللينك، ثم الفكرة في سطرين، ثم الشرح، ثم مثال عملي متسلسل، ثم «خد بالك»، ثم أهم حاجة تاخدها.
- ملفات `topics/` هي تجميع محاور كورس سارة غانم الستة، وكل محور فيه خلاصة وربط بفيديوهاته وبنفس الفكرة في باقي الكورسات. التجميع عبر الكورسات كلها مكانه خريطة المعرفة.
- **[`knowledge-map/`](knowledge-map/README.md)** هو اللي بيربط الكورسات التسعة ببعض: ١٥٥ موضوع، ٧٢ مفهوم، ٢٧٤ ظهور، ومتطلبات كل موضوع، وترتيب تعلّم واحد في ١٤ مرحلة بدل تسع ترتيبات. ابدأ من [`learning-path.md`](knowledge-map/learning-path.md) لو عايز تمشي، أو [`concepts.md`](knowledge-map/concepts.md) لو بتدور على موضوع معيّن، أو [`topics-index.md`](knowledge-map/topics-index.md) لو بتدور على موضوع بعينه في كورس بعينه. وكل ملف موضوع من الـ١٥٥ آخره فوتر ربط مولّد من الخريطة: قبله إيه، وبيفتح إيه، ونفس مفاهيمه اتشرحت فين في باقي الكورسات.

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

## الكورسات التسعة

تسع كورسات كاملة، بتتشرح بنفس الأسلوب: أصل الريبو كورس سارة غانم (رقم ٢)، والباقي من قنوات تانية.

**الفرق:** كل كورس فولدر مستقل جوه `courses/`، ورقمه = ترتيب إضافته للريبو (مش ترتيب مشاهدة). وفيديوهات كورس سارة — اللي كان فولدرها `videos/` في الجذر قبل التنظيم ده — بقت جوه فولدر الكورس في `videos/`، بأرقامها وأسمائها زي ما هي. **رقم ٥ محجوز** لكورس Aayush اللي لسه ما دخلش الريبو لأن الفيديو مالوش كابشن (التفاصيل في [knowledge-map/README.md](knowledge-map/README.md)). التفاصيل والاصطلاح في [courses/README.md](courses/README.md)، وترتيب التعلّم الصح — مش ترتيب الإضافة — في [knowledge-map/learning-path.md](knowledge-map/learning-path.md).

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

- **عندك وقت محدود؟** [LEARNING-PATH.md](LEARNING-PATH.md) فيه تلات مسارات بداية سريعة من كورس سارة غانم: ساعة / يوم / أسبوع، كل واحد بالترتيب وإيه اللي يتخطاه.
- **عايز تمشي في الكورسات التسعة كلها بترتيب صح؟** [knowledge-map/learning-path.md](knowledge-map/learning-path.md) — ١٤ مرحلة مبنية على المتطلبات، وكل مرحلة بتقولك تقرأ من أنهي كورس.
- **عايز خطة بجدول أسبوعي على قد هدفك؟** [study-plans/](study-plans/README.md) — أربع مسارات (مبتدئ ٨ أسابيع، باني وكلاء ١٢ أسبوع، من غير كود ٦ أسابيع، بيع ٨ أسابيع)، كل أسبوع قراءة وتطبيق ومخرج يثبت إنك خلصت، وقائمة تقدم موحدة تعلّم عليها.
- **عايز الصورة الكبيرة بعينك؟** [الخرائط الذهنية](assets/mindmaps/README.md) — الشاملة للمراحل والمفاهيم، أو خريطة الكورس اللي بتقراه.
- **بتدور على مفهوم معيّن (ذاكرة، RAG، أدوات…)؟** [concepts/](concepts/README.md) فيه صفحة موحدة لكل مفهوم من الـ٧٢ — تعريف واحد وفروق التغطيات بين الكورسات وأخطاء شائعة وتمرين تحقق — و[knowledge-map/concepts.md](knowledge-map/concepts.md) هو الكتالوج اللي بيقولك ظهر فين في كل كورس وأنهي نسخة أكمل.
- **عايز تفهم محور كامل بسرعة؟** ابدأ من ملف المحور في [topics/](topics/)، وبعدها ارجع لملفات الفيديوهات اللي جواه.
- **بتكتب كود؟** [templates/](templates/) فيه قوالب جاهزة (system prompt، قواعد guardrails، سكيما أداة، نسخة n8n).
- **عايز تشغّل كود على طول؟** [examples/](examples/README.md) فيه أمثلة المبيعات و٢٧ مثال (٣ لكل كورس من التسعة)، وكلهم بيشتغلوا **من غير مفتاح API** بوضع ديمو. والمثال التطبيقي المنشور كامل هو [الإيجنت الحي](https://eyb-agent-console.pages.dev) و[دراسة حالة بنائه](console/case-study.md).
- **عايز تختبر نفسك وتطبّق؟** [exercises/](exercises/README.md) — ٨٤ سؤال و١٤ تمرين تطبيقي على مراحل الخريطة الـ١٤ بحلولها، وبعدها [projects/](projects/README.md) خمسة مشاريع متدرجة من شات قاعدة معرفة لوكيل مبيعات بمعايير تقييم من ١٠٠.
- **على ويندوز؟** [setup/windows.md](setup/windows.md) فيه التفعيل للـPowerShell والـCMD، وسياسة التنفيذ، والعربي في التيرمنال.
- **عندك مشكلة في وكيل شغال؟** [TROUBLESHOOTING.md](TROUBLESHOOTING.md) بيبدأ من العرض مش من الكود.
- **عايز تقدّر التكلفة قبل ما تبني؟** [tools/cost_calculator.py](tools/cost_calculator.py).
- **مش فاهم مصطلح؟** [glossary.md](glossary.md) — كل مصطلح فيه لينك لأول فيديو شرحه.
- **محتار بين أداتين أو نمطين؟** [comparisons/](comparisons/README.md) — ٨ جداول قرار (LangChain ولا LangGraph، handoff ولا agents as tools، n8n ولا كود، RAG ولا fine-tuning…)، كل واحد بقرار في سطر وامتى تختار كل اختيار.
- **بتراجع بسرعة؟** [cheat-sheets/](cheat-sheets/README.md) صفحة واحدة لكل مرحلة جاهزة للطباعة، و[flashcards/](flashcards/README.md) ١٤٠ كارت Anki من المصطلحات والمفاهيم.
- **عايز تقرأ في موقع ببحث وفلترة؟** الموقع بيتبني من ملفات الريبو بـ[site/build_site.py](site/build_site.py) وناتجه في `docs/` جاهز لنشر GitHub Pages — خطوة التفعيل والرابط المتوقع في [site/README.md](site/README.md).

---

## اللي لسه ناقص

الريبو ده بيوصلك لوكيل شغّال ومفروض إنه واضح فيه إيه اللي مش موجود، عشان محدش يفتكره كامل. القايمة دي مقصودة، مش منسية.

| الناقص | الوضع الحالي | اللي محتاجه |
|---|---|---|
| موديل حقيقي على الديمو | النسخة المنشورة شغالة بمزوّد مضبوط (موديل حقيقي). محليًا، من غير مفتاح، الردود جاهزة (`provider = mock`) | مفتاح واحد من [setup/providers.md](setup/providers.md)، وبعدها تغيير المزوّد من اللوحة |
| RAG حقيقي | المعرفة بتتحط نص في الـprompt (سحب من `llms.txt` + ملفات `knowledge/`) | قاعدة فيكتور (pgvector أو D1 + Vectorize) + chunking، بدل نص كامل |
| تقييم الجودة (evals) | ٦٤ اختبار على الكود (`npm test`) — بيتأكدوا إن الكود بيعمل اللي متوقع | مجموعة حالات حقيقية + مقياس نجاح لكل رد، مش تجربة يدوية |
| متابعة الخطوات (observability) | سجل محادثات كامل + توكنز وزمن الرد لكل رسالة | tracing لكل خطوة وأداة، وتكلفة لكل محادثة |
| n8n | القوالب نصية ([templates/n8n-system-message.md](templates/n8n-system-message.md)) | workflow JSON جاهز للاستيراد |
| كورس ٥ (Aayush) | الرقم محجوز، والفيديو (١١:٥٣:٤٥) مالوش أي كابشن فمش في الريبو ولا في خريطة المعرفة | صوت الفيديو أو تفريغ جاهز، وبعدها يتعمل بنفس شكل باقي الكورسات ويتضاف للخريطة |
| صفحة لكل موضوع | المفاهيم اتدمجت في [concepts/](concepts/README.md) والموقع اتبنى في `docs/` ببحث وخريطة مراحل، بس المواضيع الـ١٥٥ لسه بصفحات كورساتها الأصلية | خطوة ٣: صفحة مادة موحدة لكل موضوع |

---

## إزاي تساهم؟

- **تصحيح خطأ** في الشرح أو في اسم مصطلح: افتح Issue أو PR واذكر اسم الملف والجملة. لو الخطأ جاي من التفريغ التلقائي، اكتب ده في الوصف.
- **مثال عملي جديد**: بيتحط في `examples/<المجال>/` — كل مجال في فولدر لوحده، عشان إضافة مجال جديد ما تلمسش اللي قبله.
- **ممنوع**: نسخ نص الكابشن أو ترجمته حرفيًا. الاقتباس القصير مسموح بس لما الجملة نفسها هي المهمة.
- **القاعدة**: أي إضافة تفضل **شرح وفهم** بأسلوب الكاتب، ومصدرها مذكور. مفيش رقم أو ادعاء من غير مصدر.

---

## الترخيص

الريبو فيه ترخيصين، كل واحد بيغطي حاجة مختلفة:

| الجزء | الترخيص | الملف |
|---|---|---|
| المحتوى: الشرح، ملفات الفيديوهات والمواضيع، المحاور، المصطلحات، القوالب النصية، الدياجرامز | **CC BY 4.0** — استخدام وإعادة نشر مع ذكر المصدر | [LICENSE](LICENSE) |
| الكود: ملفات `.py` و`.json` والسكربتات | **MIT** | [LICENSE-CODE](LICENSE-CODE) |

**مثال نسبة عند إعادة الاستخدام:** «مبني على ملاحظات أحمد عبدالله — وكلاء الذكاء الاصطناعي بالعربي (رابط الريبو)».

---

## ملاحظة عن المصدر

مصدر الشرح بيختلف من كورس لكورس، ومكتوب صريح في أول README كل كورس: تفريغ تلقائي (Auto-generated captions) في كورس سارة غانم وغيره، وكابشن بشري في كورس ٦، وتفريغ صوتي آلي (Whisper) في كورس ٧ لأن فيديوهاته مالها أي كابشن. التفريغ الآلي فيه أخطاء سمعية وإملائية، فالمصطلحات وأسماء الأدوات اتصلحت في الشرح من غير تغيير المعنى، ولو جملة ما كانتش واضحة ما اتبناش عليها شرح ولا اتخمّنت.

الكود التفصيلي لكورس سارة غانم (أسماء الفايلات والحقول والسطور) موجود في ريبو صاحبة القناة:
https://github.com/SarahGhanem/AI-Agents-with-Open-AI-SDK-and-Python
وريبو كود باقي الكورسات — اللي ليه ريبو — مكتوب في الـREADME بتاعه.

</div>
