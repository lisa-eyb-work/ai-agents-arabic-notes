<div dir="rtl" align="right">

# دوال Pages

كل دالة في `functions/` بترد JSON بالشكل `{ok:true, ...}` أو `{ok:false, error, message}`. الكود `error` ثابت (الواجهة بتقراه)، والرسالة عربية للعرض.

## الميدلوير

### `functions/_middleware.js` — كل الطلبات
بيضيف هيدرات أمان: `x-content-type-options`، `x-frame-options: DENY`، `referrer-policy`، `permissions-policy`.

### `functions/api/admin/_middleware.js` — كل `/api/admin/*`
بيتحقق من كوكي الجلسة، وبيرجّع `401 unauthorized` من غيره، وبيحط بريد الأدمن في `context.data.adminEmail` عشان الدالة تسجله في `admin_audit`.
**ليه ميدلوير:** أي دالة جديدة تتحط تحت `admin/` تبقى محمية تلقائيًا، حتى لو حد نسي الفحص.

## الدوال العامة

### `GET /api/config`
بيرجّع: `agentName`, `welcomeMessage`, `demoNotice`, `dailyLimit`, `remaining`, `providerConfigured`, `contact`.
**مش بيرجّع:** الـsystem prompt، القواعد، اسم متغير المفتاح، base_url، الموديل.
أخطاء: `schema_missing` (500).

### `POST /api/chat`
المدخل: `{message: string, conversationId?: string}`.
المخرج: `{ok, conversationId, reply, blocked, remaining, limit}`.
الأخطاء: `bad_request` (400)، `empty_message` (400)، `too_long` (413)، `schema_missing` (500)، `daily_limit` (429)، `global_limit` (429)، `conversation_full` (429)، `provider_error` (502).
**ملاحظة:** الرفض بالحماية بيرجع 200 مع `blocked:true` — الزائر شاف رد، فده رد مش خطأ.
الميثود غير POST → `405`.

## المصادقة

### `POST /api/auth/login`
المدخل: `{email, password}`. المخرج: `{ok, email}` + كوكي `eyb_admin`.
الأخطاء: `bad_request` (400)، `missing_fields` (400)، `not_configured` (500 — `ADMIN_EMAIL` أو `SESSION_SECRET` ناقص)، `invalid_credentials` (401).
كل محاولة (نجحت أو فشلت) بتتسجل في `admin_audit`.

### `POST /api/auth/logout`
بيمسح الكوكي. مفيش جدول جلسات، فمفيش حاجة تتشال من القاعدة.

### `GET /api/auth/session`
`{authenticated:boolean, email?, expiresAt?}`.

## المحمية (كلها تحت `/api/admin/`)

### `GET|PUT /api/admin/settings`
`GET` بيرجّع `{settings, providers}`. `PUT` بياخد أي مجموعة حقول ويعدّل اللي جاي بس، وبيرجّع `{settings, changed:[أسماء الأعمدة]}`.
خطأ الحقل: `invalid_field` (400) مع سبب عربي.
كل تعديل بيتسجل في `admin_audit` بأسماء الحقول.

### `GET|DELETE /api/admin/logs`
- `GET` بدون بارامتر: `{conversations:[…], total, limit, offset}` — الأحدث أول.
- `GET?conversationId=`: `{conversation, messages:[…]}` (حتى 500 رسالة).
- `DELETE?confirm=delete-all`: بيمسح الرسايل والمحادثات. من غير `confirm` → `400 confirm_required`.

### `GET /api/admin/stats`
`{today:{messages,userMessages,blocked,tokens}, totals:{conversations,messages}, limits:{perIp,global,usedToday,globalUsedToday}, provider:{name,model,keyConfigured,keyEnv}}`.

### `GET /api/admin/knowledge`
ملفات `knowledge/` المولّدة: `{enabled, files:[{slug,title,source,updated,chars,body}]}`.

### `GET|POST /api/admin/knowledge-sync`
- `POST`: بيسحب `llms.txt` + صفحات الموقع، بيحفظها في `knowledge_pages`، وبيرجّع `{pages, failures, llmsOk}`. فشل كامل → `502 sync_failed` والنسخة القديمة بتفضل شغالة.
- `GET`: آخر نسخة محفوظة `{pages:[{url,title,bytes,fetchedAt}], fetchedAt}`.

</div>
