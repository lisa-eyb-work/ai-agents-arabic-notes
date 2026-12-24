<div dir="rtl" align="right">

# الأمثلة العملية

كل مثال **ملف واحد يقف على رجليه**: تعليقات عربية، مفتاح من `os.environ`، ومفيش أي كود منسوخ من ريبو صاحب البلاي ليست.

## التنظيم

```
examples/
└── sales/        ← مجال المبيعات وخدمة العملاء (الدفعة الأولى)
```

كل مجال في فولدر لوحده، عشان إضافة مجال جديد ما تلمسش اللي قبله.

## إزاي تشغّل أي مثال؟

1. **جهّز مزوّد:** [setup/providers.md](../setup/providers.md) فيه الإعداد لمزوّد مجاني (Groq، Gemini، OpenRouter).
2. **انسخ `.env.example`** لـ `.env` واملا المتغيرات.
3. **ثبّت المكتبة:**
   ```bash
   pip install -r examples/requirements.txt
   ```
4. **شغّل:**
   ```bash
   python examples/sales/01_lead_qualification.py
   ```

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

كل مثال بيقرأ إعداداته من البيئة، فمش محتاج تعدّل أي سطر كود.

## لو المفتاح مش موجود

كل مثال بيتحقق من المفتاح الأول، ولو مش موجود بيطبع رسالة واضحة (إزاي تحطه، وفين تجيبه) وبيقف — مش بيرمي traceback غامض.

</div>
