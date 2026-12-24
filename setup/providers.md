<div dir="rtl" align="right">

# إعداد مزوّد AI API (مجاني)

الأمثلة في الريبو بتتكلم بصيغة **OpenAI-compatible**: نفس شكل الطلب، بس `base_url` ومفتاح مختلفين. يعني تقدر تبدّل المزوّد بتغيير متغيرين في البيئة، من غير ما تلمس الكود.

**تاريخ التحقق من الأرقام اللي تحت: ٢٥ ديسمبر ٢٠٢٦.** الأرقام دي بتتغير — راجع توثيق المزوّد قبل ما تعتمد عليها.

---

## Groq (الأساسي هنا)

- **المفتاح:** https://console.groq.com/keys
- **المتغير:** `GROQ_API_KEY`
- **الـ base_url:** `https://api.groq.com/openai/v1`
- **موديل مثال:** `openai/gpt-oss-120b`

**حدود الطبقة المجانية:** توثيق Groq مش بينشر جدول للطبقة المجانية. الجدول المنشور في صفحة Rate Limits هو **حدود خطة Developer الأساسية** (التوثيق نفسه بيقول كده)، وحدود حسابك الفعلية بتظهر في صفحة Limits جوه إعدادات حسابك.

الجدول المنشور لبعض الموديلات (Developer base) — للتقدير مش كمرجع نهائي:

| الموديل | RPM | RPD | TPM | TPD |
|---|---|---|---|---|
| openai/gpt-oss-120b | 10 | 100 | 8K | 200K |
| openai/gpt-oss-20b | 10 | 100 | 8K | 200K |
| qwen/qwen3.8-27b | 10 | 100 | 8K | 200K |

المصدر: https://console.groq.com/docs/rate-limits (اتقرأ ٢٥ ديسمبر ٢٠٢٦).

---

## Google AI Studio / Gemini

- **المفتاح:** https://aistudio.google.com/apikey (بجوجل أكونت، من غير كارت)
- **المتغير:** `GEMINI_API_KEY`
- **الـ base_url (OpenAI-compatible):** `https://generativelanguage.googleapis.com/v1beta/openai/`
- **موديل مثال:** `gemini-3.8-flash`

**الطبقة المجانية:** صفحة الأسعار بتقول إن الـ input والـ output **مجانيين** على `gemini-3.8-flash` في الطبقة المجانية، ومقابل ده **بيانات الطبقة المجانية بتستخدم لتحسين المنتجات** (مكتوب في نفس الجدول). المصدر: https://ai.google.dev/gemini-api/docs/pricing (اتقرأ ٢٥ ديسمبر ٢٠٢٦).

**حدود المعدل:** التوثيق بيقول إن الحدود بتتحدد لكل مشروع وبتظهر في Google AI Studio، والصفحة المنشورة فيها جداول لبعض الموديلات بس — **مفيش جدول منشور لـ`gemini-3.8-flash`** وقت ما كتبنا ده. يعني: الرقم اللي هيوقفك هتلاقيه في AI Studio عندك، مش في صفحة عامة. المصدر: https://ai.google.dev/gemini-api/docs/rate-limits

---

## OpenRouter

- **المفتاح:** https://openrouter.ai/keys
- **المتغير:** `OPENROUTER_API_KEY`
- **الـ base_url:** `https://openrouter.ai/api/v1`
- **موديل مثال:** أي موديل معرّفه بينتهي بـ`:free` (مثلاً `liquid/lfm-3-1.7b:free`)

**الموديلات المجانية:** وقت كتابة الصفحة دي، `GET https://openrouter.ai/api/v1/models` بيرجّع **٤٨٩ موديل**، منهم **١٨ بس** سعرهم صفر في الـ prompt والـ completion. القايمة بتتغير، فاتأكد بنفسك قبل ما تعتمد على موديل معين.

**حدود الموديلات المجانية** (من توثيق OpenRouter):

| إجمالي الكريدت المشترى | Requests/min | Requests/day |
|---|---|---|
| أقل من ١٠ | 20 | 50 |
| ١٠ أو أكتر | 20 | 1000 |

المصدر: https://openrouter.ai/docs/api-reference/limits (اتقرأ ٢٥ ديسمبر ٢٠٢٦).

---

## إزاي تبدّل المزوّد؟

1. انسخ `.env.example` لـ `.env` واملا المتغيرات.
2. حمّل المتغيرات في البيئة (`export` أو `python-dotenv`).
3. غيّر `base_url` والمفتاح والموديل — الكود ما بيتغيرش.

```python
from openai import OpenAI
import os

client = OpenAI(
    api_key=os.environ["GROQ_API_KEY"],
    base_url="https://api.groq.com/openai/v1",
)
```

**ملاحظة:** مش كل مزوّد بيدعم كل حاجة. مثلاً أدوات function calling ووضع JSON المضمون مش مضمونين بنفس الشكل عند كل المزوّدين — لو مثال معين مش شغال على مزوّدك، جرّبه على التاني قبل ما تفترض إن الكود غلط.

</div>
