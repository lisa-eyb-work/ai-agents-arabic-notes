<div dir="rtl" align="right">

# التشغيل المحلي

## مرة واحدة

```bash
cd console
npm install
cp .env.example .dev.vars           # وحط القيم — wrangler بيقرا .dev.vars، والقالب في الريبو اسمه .env.example
npm run db:local                     # بينشئ قاعدة D1 محلية ويطبق schema.sql
```

## كل مرة

```bash
npm run dev
```

الأمر ده بيعمل حاجتين: `next build` (ستاتيك في `out/`) وبعدها `wrangler pages dev out` على `http://127.0.0.1:8788`. يعني الـfunctions الحقيقية شغالة، وقاعدة D1 محلية، بنفس سلوك الإنتاج — مش mock.

## من غير مفتاح API

```bash
node scripts/mock-provider.mjs        # بيرد ردود ثابتة على http://127.0.0.1:8899/v1
```
وبعدها من لوحة الأدمن: Base URL = `http://127.0.0.1:8899/v1` والموديل أي قيمة.
⚠️ الردود دي **مش موديل حقيقي** — للتطوير واختبار الكود بس.

## واجهة بس (من غير functions)

```bash
npm run dev:ui    # next dev على 3000
```
الصفحة بتفتح بس `/api/*` هيرجع 404. مفيد لتعديل الستايل بسرعة.

## أوامر مساعدة

| الأمر | بيعمل إيه |
| --- | --- |
| `npm run knowledge` | يحوّل `knowledge/*.md` لـ`knowledge.generated.js` |
| `npm run sync:knowledge` | يسحب معرفة الموقع ويكتبها ملفات في `knowledge/` |
| `npm run db:local` | يطبق `schema.sql` على D1 المحلية |
| `npm run hash` | بصمة SHA-256 لكلمة سر الأدمن |
| `npm run build` | ستاتيك export في `out/` |
| `npm test` | ٣٨ اختبار على دوال Pages — من غير قاعدة ولا مفتاح (شوف [testing.md](testing.md)) |

## ملاحظات

- حد الرسائل بيترجع نص الليل **UTC**، فلو بتختبر الحد، غيّره من اللوحة لرقم صغير.
- قاعدة D1 المحلية في `.wrangler/state` — امسحها لو عايز تبدأ من الأول.
- الدخول المحلي من `.dev.vars` (في المثال: `admin@example.com`).

</div>
