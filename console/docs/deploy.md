<div dir="rtl" align="right">

# النشر على Cloudflare Pages

## النسخة المنشورة حاليًا

| البند | القيمة |
| --- | --- |
| اللينك | https://eyb-agent-console.pages.dev |
| مشروع Pages | `eyb-agent-console` |
| قاعدة D1 | `eyb-console` (`ab70c0de-e767-49b1-9dff-14c8882ef286`) |
| الربط | `DB` |
| الحساب | Account ID `88ff1963a77cd6b78d6e3b6bcf12f5f6` |

الأسرار المضبوطة على المشروع: `ADMIN_EMAIL`، `ADMIN_PASSWORD_HASH`، `SESSION_SECRET`، `IP_SALT`. `AI_API_KEY` **مش مضبوط** — فالموقع شغال بوضع الديمو. أول ما المفتاح يتضاف: أعد النشر (أو Retry deployment) عشان السر يتحمّل، وبعدها غيّر المزوّد لـGroq من اللوحة.

**ملاحظة:** تغيير أي Secret على Pages بيأثر على **النشر الجاي** مش على النسخة الشغالة. أي تعديل سر لازم يتبعه نشر.

## ١) قاعدة D1

من الداشبورد: **Storage & Databases → D1 → Create database**، الاسم `eyb-console`.

بعدين طبق السكيما:

```bash
cd console
npx wrangler d1 execute DB --remote --file=./schema.sql
```
(أو `npm run db:remote` بعد ما تحط `database_id` الحقيقي في `wrangler.toml`.)

## ٢) مشروع Pages

**Workers & Pages → Create → Pages → Connect to Git**، واختار ريبو `ai-agents-arabic-notes`:

| الإعداد | القيمة |
| --- | --- |
| Framework preset | None |
| Root directory | `console` |
| Build command | `npm run build` |
| Build output directory | `out` |

## ٣) ربط D1 بالمشروع

Pages project → **Settings → Functions → D1 database bindings**:

- Variable name: `DB`
- Database: `eyb-console`

## ٤) متغيرات البيئة

Settings → **Environment variables** (Production، وكررها لـPreview لو عايز):

| المتغير | النوع |
| --- | --- |
| `AI_API_KEY` | Secret |
| `ADMIN_EMAIL` | نص |
| `ADMIN_PASSWORD_HASH` | Secret (من `npm run hash`) |
| `SESSION_SECRET` | Secret (`openssl rand -hex 32`) |
| `IP_SALT` | Secret (`openssl rand -hex 16`) |

بعد أي تغيير في المتغيرات: **Deployments → Retry deployment** (أو commit جديد) عشان تتحمّل.

## ٥) النشر من الطرفية (بديل)

```bash
cd console
npm run build
npx wrangler pages deploy out --project-name eyb-console
```

## ٦) التحقق بعد النشر

1. افتح `/` — لازم تشوف تنبيه الديمو والترحيب.
2. ابعت رسالة — لو رجعت «مشكلة مؤقتة»، المفتاح مش مضبوط أو الاسم غلط.
3. افتح `/admin/login/` وادخل.
4. تاب «المعرفة» → «حدّث المعرفة» — لازم يسحب صفحات الموقع.
5. تاب «السجل» — لازم تلاقي محادثتك.

## الطبقة المجانية — اللي بتحسبه

من دوكس كلاودفلير (مقروءة 25 ديسمبر 2026):

| البند | Free |
| --- | --- |
| طلبات Pages Functions | 100,000/يوم |
| CPU لكل طلب | 10ms |
| D1 صفوف مقروءة | 5 مليون/يوم |
| D1 صفوف مكتوبة | 100,000/يوم |
| D1 تخزين | 5 جيجا |
| Builds | 500/شهر (واحد في نفس الوقت) |

المصادر: `developers.cloudflare.com/pages/platform/limits/`، `/workers/platform/limits/`، `/d1/platform/pricing/`.

**اللي بيقفل أول:** صفوف D1 المكتوبة — كل رسالة ≈ 3 صفوف، يعني حوالي 30 ألف رسالة/يوم. لو الموقع اتزحم، قلّل `daily_message_limit` أو `global_daily_limit` من اللوحة.

</div>
