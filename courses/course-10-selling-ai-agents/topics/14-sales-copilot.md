<div dir="rtl" align="right">

# ١٤ — خامس وكيل: Sales Copilot بـ Claude Code

**الفيديو:** التاني (Michele Torti) · **التوقيت:** ٢:٤٩ – ٣:٢٦ · **الفصل الرسمي:** Build 5

---

## الفكرة في سطر

بناء نظام كامل **بالكلام** في **Claude Code**: أي lead بيملا فورم → النظام **يسحب بياناته** (موقعه وLinkedIn) بـ Apify → **يحلّلها** (نيش، خدمة، درجة توافق ICP من ١٠، سبب الدرجة، **icebreaker** شخصي) → **يسجّلها في Google Sheets** عشان مندوب البيع يتصل وهو فاهم العميل.

---

## اللي اتقال بالتفصيل

### ١. الفرق عن باقي الـ builds

كل اللي قبله كان **drag & drop** أو prompt. ده **agentic workflow**: بتوصف المطلوب بالكلام، و**Claude Code** بيبني الملفات والكود والسيرفر.

### ٢. الأدوات

| الأداة | الدور |
|---|---|
| **Claude Code** (جوه **VS Code**) | بناء النظام بالكلام |
| **Typeform** | الفورم اللي بيجيب بيانات الـ lead |
| **Apify** | سحب بيانات المواقع وLinkedIn (بيسميه «أمازون الـ scrapers») |
| **Google Sheets** | قاعدة بيانات الـ leads |
| **GitHub** | تخزين الكود |
| **Render** | الاستضافة والنشر |

### ٣. الترتيب اللي بيشتغل بيه

> «بعمل الـ assets الأول (Apify، Typeform، Sheets)، وبعدها أقول للنظام عايز أبني إيه. مش بحب أعمل الحاجات في نص البناء.»

### ٤. الـ `CLAUDE.md`

ملف فيه **السياق والتعليمات الأساسية** للمشروع: «بدل ما تكرر نفسك كل مرة، خلي Claude يفتكر». وده اللي بيخلي أي تشغيل جديد يفهم المشروع على طول.

### ٥. الحقول اللي بيطلبها النظام

- في الفورم: **الاسم، الإيميل، التليفون، الشركة/الموقع، LinkedIn**.
- اللي النظام بيضيفه: **النيش/الصناعة**، **الخدمة الأساسية**، **ICP fit score من ١ لـ ١٠**، **سبب الدرجة**، و**icebreaker شخصي** لمندوب البيع.

### ٦. الـ Scrapers (Apify)

- اختار **scrapers** جاهزة: **crawl websites** و**LinkedIn profile scraper + email**.
- كل scraper ليه **ID** و**API key**، والنظام بيستخدمهم بالـ API.

### ٧. الأمان والـ secrets

- **`.env`** فيه كل المفاتيح: **Anthropic API key**، **Typeform**، **Apify**، وإعدادات Google.
- **Google Service Account**: project في Google Cloud → **تفعيل Google Sheets API** → إنشاء service account → تحميل **JSON** → مشاركة الشيت مع **client_email** بصلاحية **Editor**.
- بيقول بصراحة: «أول مرة تعملها هتلاقيها معقدة، بس اتبع الخطوات».

### ٨. التجربة

جرّب على مثال (موقع وLinkedIn لـ Bill Gates):
- طلّع **ICP score ٣**، والسبب: «مؤسس وصاحب قرار، ونشط جدًا في المحتوى».
- وطلع **icebreaker** مبني على مقال حقيقي في حسابه.

### ٩. النشر

```
Claude Code → GitHub (repo) → Render (Blueprint → connect repo) → env vars/secret files
```

- بعد النشر: **URL** للنظام.
- في **Typeform → Connect → Webhook**: تحط الـ URL + `/webhook/...`، فأي submission تروح للنظام تلقائيًا.

### ١٠. النتيجة النهائية

ملأ الفورم → النظام سحب بياناته، حلّلها، وحط صف في Google Sheets فيه: الاسم، الإيميل، التليفون، الموقع، النيش، درجة ICP **٨**، سبب الدرجة، و**سؤال افتتاحي** جاهز للمندوب («هل العملاء بييجوا من المحتوى ولا من المجتمع؟»).

### ١١. التعديل بعد النشر

أي تغيير: تعديل في **Claude Code** → **GitHub** → **Render** بيعيد النشر. وبيقول إن العملية دي **أكثر تعقيدًا** من باقي الـ builds، لكن **قيمة الاستخدام عالية لأي فريق بيع**.

---

## أمثلة من الفيديو نفسه

| العنصر | التفاصيل |
|---|---|
| مخرجات النظام | نيش + خدمة + ICP score + سبب + icebreaker |
| الـ scrapers | crawl websites، LinkedIn profile + email |
| الاستضافة | Render (Blueprint) |
| قاعدة البيانات | Google Sheets (service account) |
| مثال الاختبار | ICP ٨ — مؤسس نشط في المحتوى |

---

## اللي أنا شايفه (رأيي)

- **الفكرة نفسها هي المنتج**: «قبل ما المندوب يتصل، خلّيه يعرف العميل». دي قيمة واضحة لأي فريق بيع، وسهلة الشرح.
- **Claude Code بيقلل وقت البناء**، لكنه **بيزود مسؤولية الصيانة**: دلوقتي عندك repo وسيرفر وenv وAPI keys. لازم تعرف تصلّح.
- **الـ service account** هو أكتر خطوة بتوقف الناس. لازم تتعمل مرة واحدة وتتوثّق.
- **الـ icebreaker** هو اللي بيفرق في المكالمة، وهو أرخص حاجة تتبني. لو مش هتعمل النظام كله، اعمل الحتة دي بس.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل للفيديو التاني في كورس ١٠ — https://youtu.be/0C6xYvQhjwQ*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧)
- **نفس المفاهيم في كورسات تانية:**
  - **n8n وZapier والربط بين الأدوات:** [مشاريع: RAG وn8n/Zapier وFastAPI](../../course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md) (كورس ٧) · [وكيل مبيعات على n8n من الصفر](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) (كورس ٢) · [التحكم في التصرف بالـinstructions](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) (كورس ٢) · [إضافة قاعدة معرفة للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) (كورس ٢) · و٥ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **تشريح الوكيل:** [مقدمة الكورس وما هو Agentic AI](../../course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) (كورس ٤) · [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [يعني إيه AI Agent؟](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) (كورس ٢) · [٧ مكونات أساسية لتصميم AI Agent](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) (كورس ٢) · و٨ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)

<!-- link-topics:end -->

</div>
