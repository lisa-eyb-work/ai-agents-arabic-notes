<div dir="rtl" align="right">

# ٠٢ — الهيكل والميكروسيرفس والـ Gateway

**الفيديو:** VIRTUAL CODE · **التوقيت:** ١٦:٠٠ – ٤٧:٠٠ · **الفصول:** Setting Up Microservices Architecture · Setting Up Gateway

---

## الفكرة في سطر

المشروع **monorepo**: فولدر `backend` فيه **gateway** + `services` (auth / chat / agent) + فولدر **shared**، وكل خدمة بتشتغل على **بورت** لوحدها، والـ **gateway** بيوجّه الطلبات.

---

## اللي اتقال بالتفصيل

### ١. ليه microservices؟

- في الميكروسيرفس، **كل خدمة ليها سيرفر لوحدها**.
- الفايدة: كل خدمة تتطور وتتصلّح لوحدها، والفرونت إند بيتكلم مع **نقطة واحدة** بس.

### ٢. الهيكل

```
project/
  backend/
    gateway/            → بورت 8000
    services/
      auth/             → بورت 8001
      chat/             → بورت 8002
      agent/            → بورت 8003
    shared/             → كود مشترك (models، utilities)
  frontend/
```

**سبب فولدر `shared`:** الكود المشترك (زي الـ models والـ utilities) محتاج يتستخدم من **أكتر من خدمة**، فبيتحط في مكان واحد بدل ما يتكرر.

### ٣. الـ Gateway

- **Express** + `dotenv` + `cors` + **`morgan`** (لوج الطلبات) + **`http-proxy-middleware`**.
- `package.json` فيه `"type": "module"` عشان تستخدم `import/export`.
- **الملف الأساسي:** `index.js`:

```js
const port = process.env.PORT;
app.use(morgan('dev'));
app.use('/auth', createProxyMiddleware({ target: 'http://localhost:8001', changeOrigin: true }));
app.use('/chat', createProxyMiddleware({ target: 'http://localhost:8002', ... }));
app.use('/agent', createProxyMiddleware({ target: 'http://localhost:8003', ... }));
app.listen(port, ...);
```

**المنطق:** أي طلب على `/auth` بيروح لخدمة الـ auth، و`/chat` لخدمة الشات، و`/agent` لخدمة الوكيل — والفرونت إند مش عارف عن البورتات دي حاجة.

### ٤. خدمة الـ Auth

- فولدر `services/auth` بـ`package.json` لوحده.
- **الحزم:** `express`, `mongoose`, `dotenv`, `cors` + (بعدين) **`firebase-admin`**.
- **البورت:** **8001**.
- **قاعدة البيانات:** **MongoDB Atlas** — الاتصال بـ`mongoose.connect(process.env.MONGO_URI)` جوه `connectDb()` بتتنادى قبل `app.listen`.
- **مشكلة IP:** في Atlas لازم تضيف الـ IP في **Network Access → IP Access List**، والـ IP بيتغير، فبيحط `0.0.0.0/0` للتطوير.

### ٥. أول endpoint واختباره

- في الـ auth: `GET /` بيرجع **«Hello from auth»**.
- الاختبار: `http://localhost:8000/auth` (عن طريق الـ gateway) → الرد جاي من الخدمة التانية.
- **ده أهم اختبار** إن الـ proxy شغال.

### ٦. مشاكل واجهها وحلولها

| المشكلة | الحل |
|---|---|
| `Module not found` بعد إضافة `connectDb` | اتأكد من مسار الاستيراد والامتداد |
| الـ gateway مش بيروح للخدمة | تأكد من الـ target والبورت الصح |
| قاعدة البيانات مش بتوصل | IP Access List في Atlas |
| سكربت التشغيل | `npm run dev` (nodemon) لكل خدمة في تيرمنال منفصل |

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| بورت الـ gateway | ٨٠٠٠ |
| بورت الـ auth | ٨٠٠١ |
| بورت الـ chat | ٨٠٠٢ |
| بورت الـ agent | ٨٠٠٣ |
| قاعدة البيانات | MongoDB Atlas |
| مكتبة الـ proxy | http-proxy-middleware |

---

## اللي أنا شايفه (رأيي)

- **الـ gateway هو اللي بيمنع الفوضى:** الفرونت بيتكلم مع بورت واحد، والباقي تفاصيل داخلية.
- **فولدر `shared`** ضروري من الأول، وإلا هتلاقي نفس الـ model متكرر في ٣ خدمات.
- **`0.0.0.0/0` في Atlas** مقبول للتطوير، **مرفوض** في الإنتاج — لازم IP محدد أو VPC.
- **اختبار «hello from auth» عبر البورت ٨٠٠٠** هو أول اختبار تعمله في أي microservices.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو VIRTUAL CODE في كورس ٩ — https://youtu.be/HqXltXGn16E*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [LLM APIs وFastAPI](../../course-07-simplilearn-agentic-ai/topics/22-llm-apis-و-fastapi.md) (كورس ٧)
- **بعده — الموضوع ده بيفتح:** [العنوان ووكيل البحث والعرض](10-العنوان-ووكيل-البحث-والعرض.md) (كورس ٩) · [الرسائل والإدخال وذاكرة Redis](09-الرسائل-والإدخال-وذاكرة-redis.md) (كورس ٩) · [تسجيل الدخول بجوجل والسيشن](03-تسجيل-الدخول-والسيشن.md) (كورس ٩) · [Redis والسيشن والحماية](04-redis-والسيشن-والحماية.md) (كورس ٩) · [خدمة الشات وRedux Toolkit](05-خدمة-الشات.md) (كورس ٩) · [الواجهة والسايدبار](08-الواجهة-والسايدبار.md) (كورس ٩)

<!-- link-topics:end -->

</div>
