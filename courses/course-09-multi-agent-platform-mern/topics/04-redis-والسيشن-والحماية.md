<div dir="rtl" align="right">

# ٠٤ — Redis والسيشن والحماية والـ Redux

**الفيديو:** VIRTUAL CODE · **التوقيت:** ١:٤٩ – ٢:٤٦ · **الفصول:** Setting Up Redis · Session Management · Creating Login UI · Creating Auth Middleware · Get Current User API · Redux Toolkit Tutorial

---

## الفكرة في سطر

الكوكي فيها **sessionId** بس، والبيانات الحقيقية في **Redis**، والـ **middleware** في الـ gateway بيقرا الكوكي → يجيب البيانات من Redis → يحطها في `req.user`. والفرونت بيستخدم **Redux Toolkit** يخزّن المستخدم في مكان واحد.

---

## اللي اتقال بالتفصيل

### ١. تشغيل Redis بـ Docker

- `docker-compose.yml` فيه خدمة **redis** (الصورة الرسمية، البورت **6379**).
- **Docker Desktop** لازم يكون شغال، وبعدها `docker compose up -d` (detached).

### ٢. الاتصال من الكود

```js
import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL); // redis://localhost:6379
```

- **`shared/redis.js`** بيصدّر الـ instance، وكل الخدمات بتستورده من `shared` — عشان الاتصال يبقى في مكان واحد.

### ٣. تخزين السيشن (في الـ login)

بعد ما المستخدم يتأكد:

```js
const sessionId = randomUUID();
await redis.set(`session:${sessionId}`, JSON.stringify({ userId, name, email, avatar }), 'EX', 7*24*60*60);
res.cookie('session', sessionId, { httpOnly:true, secure:false, maxAge: 7*24*60*60*1000 });
```

- **`EX`** = مدة الانتهاء بالثواني (٧ أيام) — فـ Redis بيمسحها لوحدها.

### ٤. تسجيل الخروج (Logout)

1. اقرا `sessionId` من `req.cookies.session`.
2. `await redis.del('session:' + sessionId)`.
3. `res.clearCookie('session')`.

### ٥. الـ Auth Middleware (في الـ gateway)

- **ليه في الـ gateway؟** عشان كل الخدمات تستفيد من التحقق **في مكان واحد**، بدل ما تكرره.

```js
export const protect = async (req, res, next) => {
  const sessionId = req.cookies.session;
  if (!sessionId) return res.status(401).json({ message: 'Session not found' });
  const data = await redis.get(`session:${sessionId}`);
  if (!data) return res.status(401).json({ message: 'Session expired' });
  req.user = JSON.parse(data);
  next();
};
```

- **شرح الميدلوير بالكلام:** «بيشتغل بين الراوتر والكونترولر؛ لما ينادي `next()` يكمّل».

### ٦. `/api/me` (Get Current User)

- الراوت في الـ gateway: `app.get('/api/me', protect, getCurrentUser)`.
- الكونترولر بيرجع `req.user` على طول — لأن الـ middleware جهزها.
- الفرونت: `getCurrentUser()` في ملف منفصل بـ **axios** و`withCredentials: true`.

### ٧. Redux Toolkit (State Management)

- الحاجة: بيانات المستخدم محتاجة توصل **أكتر من كومبوننت** (الصفحة، النافبار…).
- الحل: **store** مركزي فيه **slices** — كل نوع بيانات (user، chat) ليه slice.
- **الخطوات:** `npm i @reduxjs/toolkit react-redux` → `configureStore` → `createSlice` (name, initialState, reducers) → `Provider` حوالين التطبيق.
- **ملاحظة:** الـ `useEffect` نادى مرتين بسبب **StrictMode** — عادي في التطوير.

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| بورت Redis | ٦٣٧٩ |
| مفتاح السيشن | `session:<uuid>` |
| مدة الانتهاء | ٧ أيام |
| الراوت المحمي | `/api/me` |
| الحزم | ioredis, @reduxjs/toolkit, react-redux |

---

## اللي أنا شايفه (رأيي)

- **sessionId في الكوكي + بيانات في Redis** نموذج ممتاز: الكوكي صغيرة ومحمية (`httpOnly`)، والبيانات قابلة للتغيير والحذف من السيرفر.
- **middleware في الـ gateway** بيقلل التكرار، لكنه بيخلي الـ gateway **نقطة فشل واحدة** — لازم يكون مستقر.
- **`EX` في Redis** أهم من `maxAge` في الكوكي: لو الكوكي عاشت والـ session مات، المستخدم هيبقى «مسجل» ومش قادر يعمل حاجة.
- **Redux** هنا مبرر فعلًا (بيانات مشتركة)، لكن في تطبيق صغير كان `context` كفاية.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو VIRTUAL CODE في كورس ٩ — https://youtu.be/HqXltXGn16E*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الهيكل والميكروسيرفس والـGateway](02-الهيكل-والميكروسيرفس-والgateway.md) (كورس ٩)

<!-- link-topics:end -->

</div>
