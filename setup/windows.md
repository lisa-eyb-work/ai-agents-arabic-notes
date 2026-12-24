<div dir="rtl" align="right">

# التشغيل على ويندوز — خطوة بخطوة

الأمثلة بايثون، وويندوز هو أكتر مكان بيحصل فيه لبس في أول خطوتين: تفعيل البيئة الافتراضية، والعربي في التيرمنال. الصفحة دي بتغطي الاتنين.

## ١) بايثون

نزّل Python 3.10 أو أحدث من [python.org/downloads](https://www.python.org/downloads/)، وفي أول شاشة في المثبّت **علّم على `Add python.exe to PATH`** قبل ما تدوس Install.

اتأكد إنه متعرّف عليه:

```bat
python --version
```

لو رد `python is not recognized`، يا إما المثبّت ما اتظبطش على PATH، يا إما فيه نسخة من Microsoft Store بتاخد الاسم. الحل الأضمن: تعيد التثبيت وتعلّم على `Add python.exe to PATH`، أو تستخدم `py --version` (الـ launcher اللي بييجي مع بايثون ويندوز) وتستبدل `python` بـ `py` في كل الأوامر تحت.

## ٢) البيئة الافتراضية — التفعيل حسب الترمنال

من **جذر الريبو**:

```bat
python -m venv .venv
```

بعد كده التفعيل مختلف حسب الترمنال اللي فاتحه:

**PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

**CMD:**

```bat
.venv\Scripts\activate.bat
```

**Git Bash:**

```bash
source .venv/Scripts/activate
```

لو ظهر جنب المسار في التيرمنال `(.venv)` يبقى التفعيل نجح.

## ٣) لو PowerShell رفض التفعيل

أول مرة هتشوف رسالة زي:

```
.\.venv\Scripts\Activate.ps1 : File ... cannot be loaded because running scripts is disabled on this system
```

ده مش خطأ في الريبو: سياسة تنفيذ السكربتات في ويندوز. الحل:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

الأمر ده بيأثر على **النافذة الحالية بس** ويرجع زي ما كان أول ما تقفلها — مش بيغيّر إعدادات الجهاز. بعده كرّر أمر التفعيل.

البديل اللي مش محتاج أي سياسة: استخدم `cmd` بدل PowerShell واتفعّل بـ `.venv\Scripts\activate.bat`.

## ٤) تثبيت المكتبات

```bat
pip install -r examples/requirements.txt
```

لو `pip` مش متعرّف عليه، استخدم `python -m pip install -r examples/requirements.txt`.

## ٥) ملف `.env`

```bat
copy .env.example .env
```

أو في PowerShell:

```powershell
Copy-Item .env.example .env
```

افتح `.env` بأي محرر، وحط مفتاح واحد بس. متحطش مسافات حوالين `=` ومتحطش تنصيص حوالين القيمة.

## ٦) العربي في التيرمنال

الأمثلة بتجبر الإخراج يبقى UTF-8 (`sys.stdout.reconfigure`)، فالمفروض العربي يطلع صح.

لو لسه بيطلع معكوس أو مربعات:

- **معكوس بصريًا** (الحروف صح بس الترتيب مقلوب): ده قيد bidi في كونسول ويندوز نفسه، مش في الكود. استخدم **Windows Terminal** (بيجي مع ويندوز ١١، ومتاح مجانًا على ١٠ من Microsoft Store).
- **مربعات أو `????`**: الخط في الكونسول مش بيدعم العربي. Windows Terminal + خط زي Cairo أو Segoe UI بيحلها.
- **أي حال**: لو محتاج تشوف المخرجات بالظبط زي ما هي، وجّهها لملف وافتحه في VS Code:
  ```bat
  python examples/sales/03_guardrails.py > out.txt
  ```
  (`out.txt` مستثنى في `.gitignore`، فمش هيتكومّت بالغلط.)

## ٧) أخطاء شائعة

| الرسالة | معناها والحل |
| --- | --- |
| `python is not recognized` | بايثون مش على PATH — أعد التثبيت وعلّم على `Add python.exe to PATH` |
| `Activate.ps1 cannot be loaded` | سياسة التنفيذ — شوف خطوة ٣ |
| `No module named openai` | البيئة الافتراضية مش مفعّلة، أو المكتبة مش متثبتة |
| `can't open file ... No such file` | بتشغّل الأمر من فولدر غلط — شغّل من **جذر الريبو** |
| مسار فيه عربي أو مسافات غريبة | بعض الأدوات بتتلغبط. حط الريبو في مسار إنجليزي قصير زي `C:\projects\ai-agents-notes` |
| `UnicodeEncodeError: 'charmap' codec` | بيحصل لو الكود بيطبع قبل ما يجبر UTF-8 — الأمثلة هنا بتعمله في أول سطر، ولو حصل في سكربتك ضيف نفس السطرين |

</div>
