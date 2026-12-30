<div dir="rtl" align="right">

# ١٣ — رابع وكيل: مساعد تنفيذي على Telegram (n8n)

**الفيديو:** التاني (Michele Torti) · **التوقيت:** ٢:٠٤ – ٢:٤٩ · **الفصل الرسمي:** Build 4

---

## الفكرة في سطر

بناء **مساعد تنفيذي** بتحادثه على **Telegram** (نص أو صوت)، وهو بينفّذ: يدوّر على contact، يبعت إيميل، ويعمل/يعدّل event في الكاليندر — بمعمارية **مدير + مدراء أقسام** (main agent + sub-agents).

---

## اللي اتقال بالتفصيل

### ١. الديمو الأول

بعت رسالة على Telegram: «ابعت إيميل لـ Michael James وقول له إن عندنا اجتماع بكرة ٥ العصر، واعمل event». النتيجة: رسالة تأكيد في Telegram + إيميل + **event في الكاليندر** (boardroom meeting، ٦–٧ مساءً).

### ٢. المعمارية: الشركة والمديرين

التشبيه اللي شرحه: المدير التنفيذي (CEO) **مش بيتكلم مع كل موظف**؛ بيتكلم مع **مدير التسويق**، ومدير التسويق بيتكلم مع فريقه.

```
Telegram (input)
  → AI Agent (main) — الـ brain
       ├─ Contact agent  → Google Sheets
       ├─ Email agent    → Gmail
       └─ Calendar agent → Google Calendar
  → Telegram (output)
```

**سبب التقسيم (قاله صريح):** لو حطيت كل التعليمات في **prompt واحد**، الـ prompt بيتضخم والوكيل بيبدأ يغلط. التقسيم بيخلي كل وكيل صغير ومتخصص.

### ٣. المدخلات: نص وصوت

- **Trigger: Telegram** → بياخد الرسالة (`message text`، `chat ID`، `first name`).
- **Conditional routing:** لو الرسالة **صوت** → مسار، ولو **نص** → مسار تاني.
- **الصوت:** بيتعمله **transcribe** (OpenAI) → نص → وبعدها يدخل على الوكيل. وده مثال على **Data transformation**.

### ٤. الـ Brain (الموديل)

- الموديل: **OpenAI** (اتكلم عن Claude كمان).
- **Memory:** نوع **simple memory**، وبتحدد **عدد التفاعلات السابقة** اللي الموديل بيشوفها كـ context.
- **الوقت الحالي:** بيتمرر للموديل (`{{ $now }}`) عشان يفهم «بكرة» و«الجمعة».

### ٥. التعليمات (System message) — نص مهم

- **الأدوار:** «إنت مدير؛ عندك contact agent وemail agent وcalendar agent.»
- **قاعدة إجبارية:** «بعض الأفعال بتحتاج معلومات الـ contact الأول — لازم تجيبها وتبعتها للوكيل المسؤول» (إيميل، مسودة، event فيه attendee).
- **توجيه:** «نادي الأداة المناسبة حسب طلب المستخدم.»

### ٦. الـ Sub-agents

| الوكيل | الأدوات |
|---|---|
| **Contacts** | Google Sheets: **get rows** (قائمة contacts) + **append/update row** (بمطابقة على **name**) |
| **Email** | Gmail: **send email**, **get emails**, **create draft**, **label email** (بخطوتين: get labels → get label ID → label) |
| **Calendar** | Google Calendar: **create event (مع attendee)**, **get events**, **update event** |

### ٧. مشاكل حقيقية وإزاي اتحلت

| المشكلة | الحل |
|---|---|
| الإيميل بيطلع فيه «sent automatically with n8n» | إعداد **append attribution** = off |
| الوكيل مش عارف يعدّل event | ما كانش عنده **update event** tool → اتضاف |
| الرسائل الصوتية مش بتتفهم | مسار transcribe منفصل + routing |
| التوجيه بين النص والصوت | **Conditional logic** على نوع الرسالة |
| الـ chat ID مش متظبط | أخده من الـ trigger نفسه |

### ٨. نصايح قالها

- **نظام تسمية للـ credentials** (مثلًا `Mikuel connection 28 June`) عشان متتلخبطش.
- كل ما تضيف وكلاء كتير، **خد بالك من حجم prompt المدير** وإلا بيغلط.
- ينفع تضيف وكلاء تانية: **LinkedIn/YouTube/Instagram content agent** — نفس الفكرة.

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| القناة | Telegram |
| الموديل | OpenAI |
| الـ sub-agents | ٣ (contacts, email, calendar) |
| قاعدة الـ contacts | Google Sheets |
| مثال التنفيذ | إيميل + event «boardroom meeting» ثم تعديله للجمعة |

---

## اللي أنا شايفه (رأيي)

- **تقسيم المدير/المديرين** هو الدرس الحقيقي: أي وكيل بيبدأ يغلط، أول حل هو **تقسيمه**، مش تغيير الموديل.
- **الـ memory البسيطة** كفاية هنا، لكن في مساعد شخصي حقيقي هتحتاج **ذاكرة طويلة المدى** (تفضيلات، أسماء، مواعيد متكررة).
- **الصلاحيات**: الوكيل ده بيمسك إيميل وكاليندر — أي خطأ بيتبعت لعميل حقيقي. لازم **تأكيد قبل الإرسال** لأي حاجة برّه.
- **التجربة بالصوت** هي اللي بتخليه مساعد فعلي، مش بوت.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل للفيديو التاني في كورس ١٠ — https://youtu.be/0C6xYvQhjwQ*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [مقدمة الكورس وما هو Agentic AI](../../course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) (كورس ٤) · [أول graph: الحالة والتوجيه الشرطي](../../course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) (كورس ٤) · [ReAct وPlanner-Executor](../../course-04-asadullah-agentic-ai-12h/topics/24-react-و-planner-executor.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **n8n وZapier والربط بين الأدوات:** [مشاريع: RAG وn8n/Zapier وFastAPI](../../course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) (كورس ٧) · [وكيل مبيعات على n8n من الصفر](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) (كورس ٢) · [التحكم في التصرف بالـinstructions](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) (كورس ٢) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · و٥ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **Supervisor (تعدد وكلاء):** [نظام دعم عملاء متعدد الوكلاء بمشرف](../../course-04-asadullah-agentic-ai-12h/topics/25-نظام-متعدد-الوكلاء-بمشرف.md) (كورس ٤) · [الكوكب ١٠: الوكلاء المتعددين والمشرف](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 8:16:00 – النهاية) · [وكلاء متعددين وتواصلهم](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) (كورس ٢) · [أنظمة متعددة الوكلاء](../../course-03-mayank-agentic-ai-2027/topics/16-أنظمة-متعددة-الوكلاء.md) (كورس ٣) · و٢ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)

<!-- link-topics:end -->

</div>
