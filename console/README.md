<div dir="rtl" align="right">

# console/ — واجهة تحكم لوكيل دعم عملاء EYB Tech

تطبيق واحد فيه حاجتين:

- **صفحة عامة** فيها شات مع وكيل دعم، من غير تسجيل، بحد رسايل يومي لكل زائر.
- **لوحة أدمن** بتسجيل دخول، بتتحكم في الوكيل: التعليمات، الحماية، المزوّد والموديل، الحدود، والمعرفة — وبتقرا سجل المحادثات.

كله على **الطبقة المجانية** في Cloudflare: ستاتيك على Pages، دوال صغيرة بـJavaScript، وقاعدة D1.

**النسخة المنشورة:** https://eyb-agent-console.pages.dev — الصفحة العامة على `/`، ولوحة الأدمن على `/admin/login/`.

> ⚠️ الصفحة العامة **عرض تجريبي**، مش قناة دعم رسمية. التواصل الفعلي: `info@eybtech.com` — `01150466277`.
> النسخة المنشورة بترد بموديل حقيقي (المزوّد مضبوط على Cloudflare). محليًا، من غير مفتاح، الردود بتبقى جاهزة (`provider = mock`).

---

## الدوكيومنتيشن

كل حاجة موثّقة في [`docs/`](docs/README.md): المعمارية، كل صفحة، كل دالة، سكيما قاعدة البيانات، تسجيل الأدمن، حد الرسائل، المزوّد، الحماية، المعرفة، متغيرات البيئة، التشغيل المحلي، النشر — و[`docs/DECISIONS.md`](docs/DECISIONS.md) فيه كل قرار وسببه.

## شجرة الفولدرات

```
ai-agents-arabic-notes/
├── courses/  knowledge-map/  topics/  examples/  templates/  setup/  tools/
│   glossary.md  LEARNING-PATH.md  TROUBLESHOOTING.md   ← ملاحظات الكورس وخريطة المعرفة
├── site/                           ← مولّد موقع ستاتيك من بيانات الخريطة
└── console/                        ← التطبيق كله هنا
    ├── src/app/page.tsx            الصفحة العامة (الشات، بدون تسجيل)
    ├── src/app/admin/…             لوحة الأدمن (بتسجيل)
    ├── src/components/             مكوّنات الواجهة (الشات + تابات اللوحة)
    ├── src/lib/                    نداءات الشبكة والتنسيق
    ├── functions/api/chat.js       الدالة اللي بتكلم المزوّد — المفتاح هنا مش في المتصفح
    ├── functions/api/admin/…       تسجيل الدخول، الحدود، السجل، الإعدادات، المعرفة
    ├── functions/lib/              المنطق المشترك (قاعدة البيانات، الحماية، المزوّد)
    ├── knowledge/                  معرفة الوكيل (Markdown) + مصادرها
    ├── scripts/                    تحويل المعرفة، تجزئة كلمة السر، سحب المعرفة، مزوّد وهمي
    ├── schema.sql                  جداول D1
    ├── docs/                       الدوكيومنتيشن كله
    ├── tests/                      الاختبارات (٦٤ اختبار على دوال Pages)
    ├── out/                        مخرجات البيلد الستاتيك (مولّد — مش في git)
    └── README.md                   الملف ده
```

## التشغيل المحلي

```bash
cd console
npm install
cp .env.example .dev.vars          # حط القيم (القالب اسمه .env.example)
npm run db:local                    # ينشئ قاعدة D1 محلية
npm run dev                         # build + wrangler pages dev على 8788
```

من غير مفتاح API: `node scripts/mock-provider.mjs` في تيرمنال تاني، وبعدها من اللوحة حط
Base URL = `http://127.0.0.1:8899/v1`. (ردود ثابتة — مش موديل حقيقي.)

## الاختبارات

```bash
npm test        # ٦٤ اختبار، من غير مفتاح API ومن غير قاعدة بيانات
```

التفاصيل (إيه اللي مغطّى وإيه اللي لأ، وإزاي الـD1 والمزوّد بيتقلّدوا) في [`docs/testing.md`](docs/testing.md). نفس الاختبارات بتشتغل في GitHub Actions على كل push على main.

## النشر

خطوات Cloudflare Pages + D1 + المتغيرات بالتفصيل في [`docs/deploy.md`](docs/deploy.md). باختصار:

| الإعداد | القيمة |
| --- | --- |
| Root directory | `console` |
| Build command | `npm run build` |
| Output directory | `out` |
| D1 binding | `DB` |

الأسرار المطلوبة: `AI_API_KEY`، `ADMIN_PASSWORD_HASH`، `SESSION_SECRET`، `IP_SALT`، و`ADMIN_EMAIL` كنص.

## الحماية — باختصار

- مفتاح المزوّد ما بيوصلش للمتصفح: كل نداء بيمر على `functions/api/chat.js`.
- حد رسايل يومي لكل IP + سقف عام للموقع، والزيادة ذرّية في D1.
- فلتر إنبوت وأوت بوت (تسريب تعليمات، مفاتيح، أرقام أسعار).
- الـIP بيتخزن مشفّر، والمفتاح بيتقرا من متغير بيئة اسمه في القاعدة مش قيمته.

## المعرفة

الوكيل بيرد من `knowledge/` ومن النسخة الحيّة اللي زرار «حدّث المعرفة» بيسحبها من
`eybtech.com/llms.txt` + `?format=txt`. **قراءة بس — مفيش أي كتابة على موقع الشركة.**
التفاصيل في [`docs/knowledge.md`](docs/knowledge.md).

---

## مين عمل ده

**أحمد عبدالله** — [EYB-Tech](https://github.com/EYB-Tech) — [eybtech.com](https://eybtech.com)

الكود جزء من ريبو ملاحظات «AI Agents من الصفر للاحتراف»، ومبني على نفس مفاهيمه (guardrails، حدود، سجل).

</div>

## Docs

- Part-by-part documentation: [`docs/`](docs/) — start at [`docs/README.md`](docs/README.md)
- New this round: [`sales-agent.md`](docs/sales-agent.md), [`leads.md`](docs/leads.md),
  [`handoff.md`](docs/handoff.md), [`visitors.md`](docs/visitors.md),
  [`funnel.md`](docs/funnel.md), [`operations.md`](docs/operations.md)
- Every decision and the owner's verbatim calls: [`docs/DECISIONS.md`](docs/DECISIONS.md)
