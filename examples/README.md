<div dir="rtl" align="right">

# الأمثلة العملية

كل مثال **ملف واحد يقف على رجليه**: تعليقات عربية، إعدادات من `os.environ`، ومفيش أي كود منسوخ من ريبو صاحب البلاي ليست.

**وأهم حاجة: كل مثال بيشتغل من غير مفتاح API.** لو مفيش مفتاح، بيدخل وضع الديمو، بيطبع النتيجة كاملة، وبيقول في أول سطر إنه ديمو. المفتاح بيفتح موديل حقيقي بس — مش شرط عشان تشوف الشغل شغال.

## التنظيم

```
examples/
├── sales/                          ← مجال المبيعات وخدمة العملاء (الدفعة الأولى)
│   ├── 01_lead_qualification.py    تأهيل lead → JSON منظم + تحقق من الحقول
│   ├── 02_order_status.py          وكيل بأدوات على بيانات أوردرات حقيقية
│   ├── 03_guardrails.py            حارس إنبوت/أوت بوت — من غير موديل خالص
│   ├── 04_customer_reply.py        رد من ملف معرفة، و«مش موجودة» لما مش مغطى
│   ├── 05_quotation.py             كوتيشن: الموديل بيقرر والأداة بتحسب
│   └── data/                       orders.csv + knowledge.md
└── requirements.txt
```

كل مجال في فولدر لوحده، عشان إضافة مجال جديد ما تلمسش اللي قبله.

## أمثلة كل كورس

جنب أمثلة المبيعات، فيه ٣ أمثلة لكل كورس من التسعة (٢٧ مثال)، كلهم stdlib بس وبيشتغلوا بوضع ديمو من غير مفتاح، وكل مجلد فيه README بيربط كل مثال بمواضيع كورسه وأمر تشغيله:

| الكورس | الأمثلة |
|---|---|
| ١ — neonlearn | [course-01/](course-01/README.md) — embeddings وكوساين، خط RAG، توكنز وtemperature وتكلفة |
| ٢ — سارة غانم | [course-02/](course-02/README.md) — وكيل سفر JSON، حلقة أدوات، حارس وTripwire |
| ٣ — Mayank | [course-03/](course-03/README.md) — JSON متداخل، عميل API وهمي وأكواد حالة، workflow بـtrigger ونود |
| ٤ — Asadullah | [course-04/](course-04/README.md) — graph بحالة وتوجيه، checkpoint وذاكرة thread، interrupt واستئناف |
| ٦ — Tech With Mala | [course-06/](course-06/README.md) — خمس طرق تقطيع، سلاسل وrouter، فريق CrewAI بمحاكاة |
| ٧ — Simplilearn | [course-07/](course-07/README.md) — تنقيح خصوصية وتقييمه، خدمة FastAPI بمحاكاة، RAG بمحاكاة تضمينات |
| ٨ — التقييم | [course-08/](course-08/README.md) — وكيل استرجاع بأدوات، المقاييس السبعة، تجميع وقرارات |
| ٩ — MERN | [course-09/](course-09/README.md) — سيشن Redis بمحاكاة، توجيه gateway، ذاكرة شات وراوتر وكلاء |
| ١٠ — البيع | [course-10/](course-10/README.md) — تسعير على القيمة، speed-to-lead، حسابات بيزنس |

والمثال التطبيقي المنشور كامل — مش محاكاة — هو [الإيجنت الحي: وكيل خدمة عملاء شغال](https://eyb-agent-console.pages.dev)، وازاي اتبنى في [دراسة حالة الكونسول](../console/case-study.md).

## الأمثلة

| المثال | بيعلّم إيه | الفيديو | محتاج مفتاح؟ |
|---|---|---|---|
| [01 — تأهيل lead](sales/01_lead_qualification.py) | تعرّف شكل الـ output الأول، وتتحقق من الحقول قبل ما تستخدمها | [٦](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) · [٢](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) | لأ — ديمو |
| [02 — حالة أوردر](sales/02_order_status.py) | أدوات + loop + خطأ بيرجع للموديل بدل ما يوقف البرنامج | [٧](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) · [١٧](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) | لأ — ديمو |
| [03 — الحماية](sales/03_guardrails.py) | حارس على الإنبوت قبل الموديل والأوت بوت بعده | [٩](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) · [١٦](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) | لأ خالص |
| [04 — رد بمعرفة](sales/04_customer_reply.py) | الإجابة من ملف معرفة بس، و«مش موجودة» بدل التخمين | [١٣](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) | لأ — ديمو |
| [05 — كوتيشن](sales/05_quotation.py) | الموديل بيقرر، الأداة بتحسب، ونتحقق إن الرقم جاي من الأداة | [٢](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) · [١٤](../courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) | لأ — ديمو |

## إزاي تشغّل؟

من **جذر الريبو** — مش من جوه فولدر المثال:

```bash
python -m venv .venv
source .venv/bin/activate              # لينكس / ماك
.\.venv\Scripts\Activate.ps1           # ويندوز PowerShell
.venv\Scripts\activate.bat             # ويندوز CMD
pip install -r examples/requirements.txt
python examples/sales/01_lead_qualification.py
```

على ويندوز ومحتاج التفاصيل (سياسة التنفيذ، العربي في التيرمنال، أخطاء شائعة)؟ [setup/windows.md](../setup/windows.md).

## وضع الديمو، ومتى تحتاج مفتاح

| الوضع | إمتى | بيحصل إيه |
| --- | --- | --- |
| ديمو | مفيش مفتاح في البيئة، أو `--demo` | نفس شكل النتيجة بالظبط، بس القرار/السيناريو من كود مقروء جوه الملف. مكتوب في الأول إنه ديمو |
| موديل | فيه مفتاح | نفس الكود بينادي مزوّد حقيقي |

مثال ٢ في وضع الديمو **بينفّذ الأدوات فعليًا** على `data/orders.csv` — يعني الأرقام اللي بتشوفها محسوبة من الملف، اللي هو سيناريو جاهز بس: اختيار الأداة والخطوة الجاية.

عايز تجبر الديمو حتى لو عندك مفتاح (عشان تقارن)؟ `python examples/sales/01_lead_qualification.py --demo`.

مثال ١ بيطلع JSON نضيف كمان لو حبيت توصّله لأي حاجة تانية: `--json`.

## عايز موديل حقيقي؟

1. انسخ `.env.example` لـ `.env` في جذر الريبو:
   ```bash
   cp .env.example .env          # لينكس / ماك
   copy .env.example .env        # ويندوز CMD
   Copy-Item .env.example .env   # ويندوز PowerShell
   ```
2. حط مفتاح واحد بس، من [setup/providers.md](../setup/providers.md) (Groq أو Gemini أو OpenRouter).
3. شغّل نفس الأمر. الأمثلة بتقرا `.env` لوحدها، من غير أي مكتبة زيادة.

لو المفتاح مش موجود أو ناقص، الأمثلة بتقول بالحرف إيه المتغير المطلوب وفين تجيبه — مش بترمي traceback غامض.

## إزاي تشغّل بمزوّد تاني؟

الكود OpenAI-compatible، فالتغيير في مكان واحد: الـ `base_url` والمفتاح والموديل. مثال:

```python
import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["GROQ_API_KEY"],          # أو GEMINI_API_KEY / OPENROUTER_API_KEY
    base_url=os.environ.get("GROQ_BASE_URL", "https://api.groq.com/openai/v1"),
)
model = os.environ.get("GROQ_MODEL", "openai/gpt-oss-120b")
```

كل مثال بيقرأ إعداداته من البيئة، فمش محتاج تعدّل أي سطر كود. لو حاطط أكتر من مفتاح، `LLM_PROVIDER=gemini` (مثلاً) بتحدد مين فيهم.

## لو حاجة فشلت

| العَرَض | السبب والحل |
| --- | --- |
| `ModuleNotFoundError: openai` | ثبّت المكتبة: `pip install -r examples/requirements.txt` |
| `401` أو `invalid api key` | المفتاح غلط أو فيه مسافة زيادة في `.env`. شيل التنصيص والمسافات |
| `404 model not found` | اسم الموديل اتغيّر عند المزوّد. حط الاسم الصح في `GROQ_MODEL` / `GEMINI_MODEL` |
| `openrouter: المفتاح موجود بس مفيش موديل` | حط `OPENROUTER_MODEL` بأي موديل آخره `:free` |
| المثال بيرد من غير ما يستخدم أدوات | مش كل الموديلات المجانية بتدعم tool calling. جرّب `openai/gpt-oss-120b` |
| العربي بيطلع معكوس أو `????` | شوف [setup/windows.md](../setup/windows.md) |

</div>
