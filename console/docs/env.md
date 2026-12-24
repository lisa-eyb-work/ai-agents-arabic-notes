<div dir="rtl" align="right">

# متغيرات البيئة

كلها بتتحط في **Cloudflare Pages → Settings → Environment variables**، واللي فيه سر بيتحط **Encrypted** (Secret). محليًا في `.dev.vars` (مش بيترفع على git).

| المتغير | سرّي؟ | ليه |
| --- | --- | --- |
| `AI_API_KEY` | ✅ | مفتاح المزوّد. الاسم ممكن يتغيّر من اللوحة (`api_key_env`) |
| `ADMIN_EMAIL` | — | بريد الأدمن الوحيد |
| `ADMIN_PASSWORD_HASH` | ✅ | بصمة SHA-256 لكلمة السر (`npm run hash`) — الأفضل |
| `ADMIN_PASSWORD` | ✅ | كلمة السر كنص (بديل أبسط للتجربة المحلية) |
| `SESSION_SECRET` | ✅ | توقيع كوكي الجلسة (`openssl rand -hex 32`) |
| `IP_SALT` | ✅ | تشفير IP الزائر قبل تخزينه (`openssl rand -hex 16`) |
| `DAILY_MESSAGE_LIMIT` | — | حد افتراضي لو القاعدة لسه ما اتظبطتش |
| `ENVIRONMENT` | — | للتشخيص بس |

## ربط D1

`DB` — ربط D1 (Binding)، مش متغير نصي. في الداشبورد: Pages project → Settings → Functions → D1 database bindings → Variable name = `DB`.

## قواعد

1. **مفيش سر في الريبو.** `.env.example` بس — بتنسخه لـ`.dev.vars` محليًا (الاسم اللي wrangler بيقراه).
2. **مفتاح الأدمن مش في القاعدة.** الجلسة موقّعة، والباسورد بيتقارن بالبصمة من البيئة.
3. **مفتاح المزوّد مش في القاعدة ولا في المتصفح.** القاعدة فيها **اسم** المتغير بس.
4. `SESSION_SECRET` ثابت: تغييره بيسجّل خروج كل الجلسات (وده سلوك مقصود لو حصل شك).

</div>
