<div dir="rtl" align="right">

# قاعدة البيانات (D1)

السكيما كاملة في `../schema.sql`، والملف idempotent (كل أمر `IF NOT EXISTS`) فتقدر تشغله أكتر من مرة.

## الجداول

### `settings` — صف واحد (`id = 1`)
كل إعدادات الوكيل. صف واحد مش جدول مفتاح/قيمة: الإعدادات بتتقرأ كلها مع بعض في كل رسالة، فصف واحد = استعلام واحد، وكل عمود ليه نوعه.

| العمود | ليه |
| --- | --- |
| `agent_name`, `welcome_message` | شكل الوكيل في الصفحة العامة |
| `system_prompt` | التعليمات اللي بتتحط قبل كل محادثة |
| `provider`, `base_url`, `model` | المزوّد (OpenAI-compatible) |
| `api_key_env` | **اسم** متغير المفتاح، مش المفتاح |
| `temperature`, `max_output_tokens`, `history_turns` | ضبط التوليد والسياق |
| `daily_message_limit` | حد الزائر الواحد في اليوم |
| `global_daily_limit` | سقف الموقع كله (0 = مفتوح) |
| `guardrails_enabled`, `knowledge_enabled` | مفاتيح تشغيل |
| `guardrail_rules` | قواعد الحماية كـJSON |
| `updated_at`, `updated_by` | مين غيّر امتى |

### `conversations`
محادثة = زائر بيكمل كلامه. فيها `ip_hash` (SHA-256 + ملح) مش الـIP الخام، و`message_count` لعدد رسايل الزائر، و`country` من Cloudflare.

### `messages`
كل رسالة (زائر ووكيل). فيها `blocked` و`blocked_reason` (مثلاً `output:price` أو `provider:upstream_error:429`)، و`provider`/`model`/`prompt_tokens`/`completion_tokens`/`latency_ms` للاستخدام.
**ليه بنخزّن الردود:** السجل في اللوحة لازم يبان كمحادثة، والسياق بيتبني من هنا مش من المتصفح.

### `rate_limits`
المفتاح المركّب `(ip_hash, day)`. المفتاح ده هو اللي بيخلي الزيادة ذرّية في استعلام واحد:
```sql
INSERT INTO rate_limits (ip_hash, day, count) VALUES (?, ?, 1)
ON CONFLICT(ip_hash, day) DO UPDATE SET count = count + 1
RETURNING count;
```
المفتاح `__global__` محجوز للعدّاد العام.

### `knowledge_pages`
نسخة حيّة من صفحات الموقع (`url` مفتاح أساسي). بتتحدّث من زرار «حدّث المعرفة».

### `admin_audit`
كل تغيير من اللوحة: `settings.update`، `logs.clear`، `login.ok`، `login.fail`، `knowledge.sync.ok/fail`.

## الطبقة المجانية — الأرقام والمصدر

من دوكس كلاودفلير، **مقروءة 25 ديسمبر 2026**:

| الحد | Free | Paid |
| --- | --- | --- |
| صفوف مقروءة | 5 مليون/يوم | 25 مليار/شهر |
| صفوف مكتوبة | 100 ألف/يوم | 50 مليون/شهر |
| تخزين | 5 جيجا | 5 جيجا + 0.75$/جيجا |
| قواعد بيانات | 10 | 100,000 |
| حجم القاعدة | 500 ميجا | 10 جيجا |

المصدر: `https://developers.cloudflare.com/d1/platform/pricing/` و`/d1/platform/limits/`.

**حساب سريع:** كل رسالة = صف واحد في `messages` + تحديث صف في `conversations` + صف في `rate_limits` ≈ **3 صفوف مكتوبة**. يعني 100 ألف صف = حوالي 30 ألف رسالة في اليوم. القراءة: كل رسالة بتقرا الإعدادات + آخر N رسالة + العدّاد ≈ 10 صفوف.

**ليه D1 مش KV:** KV المجاني بيسمح بـ1000 كتابة/يوم بس. العداد محتاج كتابة على كل رسالة، فكان هيقف في أول يوم زحمة.

**ليه الـIP مشفّر:** العداد شغال بنفس الكفاءة، والقاعدة مش فيها عناوين IP لأشخاص حقيقيين.

</div>
