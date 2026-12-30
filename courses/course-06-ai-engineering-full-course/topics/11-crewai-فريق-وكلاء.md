<div dir="rtl" align="right">

# ١١ — CrewAI: فريق وكلاء بيشتغل مع بعض

**الفيديو:** Tech With Mala · **التوقيت:** ٨:٢٣ – ١٠:٠٤ · **الفصول:** Multi-Agent Frameworks · CrewAI Introduction · Components · CrewAI + LangChain Tools · Web Scraping Agent · Personalized Email Agent · Financial Trading Agent

---

## الفكرة في سطر

بدل وكيل واحد بيعمل كل حاجة، **CrewAI** بتخليك تعمل **فريق**: كل وكيل ليه دور وهدف وقصة، وكل واحد بيعمل مهمة، وفيه **process** بيحدد الترتيب (تسلسلي أو هرمي بمدير).

---

## اللي اتقال بالتفصيل

### ١. ليه multi-agent؟

- الوكيل الواحد **محدود** بمهمة واحدة وموديل واحد وذاكرة واحدة.
- الـ multi-agent: أكتر من وكيل مستقل، كل واحد **مختلف**، وممكن كل واحد يكون ليه **موديل** و**ذاكرة** و**أدوات** مختلفة.

**مثال من الفيديو:** وكيل يدخل على الداتابيز ويشغّل SQL → وكيل تاني يكتب تقرير → وكيل تالت عنده تكامل مع Outlook ويبعت الإيميل.

**فريموركات:** **CrewAI** (اللي الكورس بيستخدمها)، **LangGraph** (من LangChain)، **AutoGen**.

### ٢. مكونات الـ Crew

| المكوّن | معناه |
|---|---|
| **Process** | استراتيجية سير العمل: **sequential** أو **hierarchical** |
| **Agent** | المنفّذ؛ كل CrewAI agent هو **LangChain agent** |
| **Task** | الشغل المحدد: وصف + مخرَج متوقع + أدوات + الوكيل المسؤول |
| **Tool** | أداة (بحث، سكرابينج، قراءة ملف…) |
| **Memory** | ذاكرة الفريق |

**الـ Process:**

- **Sequential:** مخرج وكيل = مدخل اللي بعده.
- **Hierarchical:** فيه **manager LLM** بيوزّع الشغل ويراجع النتيجة قبل التسليم.

### ٣. أدوات جاهزة

- **CrewAI tools:** RAG tool، code interpreter، CSV search، DALL·E، file read، web crawl، **PDF search**، vision، **YouTube channel search**…
- **LangChain tools** شغالة جوه CrewAI برضه (زي **Apify Actors** للسكرابينج).

### ٤. أول ديمو: سكرابينج + بحث نصي

- **ScrapeWebsiteTool** على صفحة Wikipedia عن AI → النص اتحفظ في ملف.
- **TextSearchTool** على الملف، يدوّر على السياق المتعلق بـ **NLP**.
- بعدها: **agent** (role/goal/backstory) + **task** (description + tools + agent) + **crew** + `kickoff()`.
- **النتيجة:** إجابة عن «What is natural language processing؟» من النص المسحوب، مع **execution log** كامل (verbose).

### ٥. تاني ديمو: إيميلات مخصصة (وكيلين + أداة مخصصة)

- **الوكيل ١:** Sales Representative — بيحلل الـ lead.
- **الوكيل ٢:** Lead Sales Representative — بيكتب الإيميلات.
- **الأدوات:** `DirectoryReadTool`, `FileReadTool`, **`SerperDevTool`** (بحث)، وأداة **مخصصة** (custom tool) اسمها **sentiment analysis tool** مبنية على `BaseTool`.
- **المدخلات:** اسم الشركة، الصناعة، صاحب القرار، المنصب، والحدث (product launch).
- **النتيجة:** إيميل مخصص بيبارك على إطلاق المنتج ويكلم عن قيمة محددة.

**نقطة على الـ Serper:** بيدي **credits مجانية**، ولما تخلص تقدر تستخدم **DuckDuckGo** (مفتوح المصدر).

### ٦. تالت ديمو: تحليل أسهم بـ٤ وكلاء (هيراركي)

| # | الوكيل | المهمة |
|---|---|---|
| ١ | **Data Analyst** | مراقبة بيانات السوق وتحديد الاتجاهات |
| ٢ | **Trading Strategy Developer** | بناء استراتيجية من التحليل |
| ٣ | **Execution Agent** | تنفيذ الاستراتيجية المعتمدة |
| ٤ | **Risk Advisor** | تقييم المخاطر قبل/what بعد التنفيذ |

- **الـ process = hierarchical** + **manager LLM** بيراجع ويوافق.
- **النتيجة:** قرار نهائي (يشتري سهم Apple ولا لأ) + ملف **output.md** فيه التقرير الكامل.

### ٧. ملاحظات تقنية

- التثبيت: `pip install crewai crewai-tools` (+ `tokenizers` في الديمو التالت).
- **`allow_delegation`**: لو `true` بيسمح للوكلاء يفوّضوا الشغل لبعض.
- **`verbose=True`** بيوريك كل خطوة (thought / tool / outcome).

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| الديمو ١ | Wikipedia + TextSearchTool (NLP) |
| الديمو ٢ | ٢ وكلاء + Serper + أداة sentiment مخصصة |
| الديمو ٣ | ٤ وكلاء، hierarchical، سهم Apple |
| الأدوات | Scrape، TextSearch، Directory، FileRead، Serper |

---

## اللي أنا شايفه (رأيي)

- **الفرق بين sequential وhierarchical** هو أهم قرار: التسلسلي أرخص وأسرع، والهرمي أدق لأنه فيه **مراجعة**.
- **الأداة المخصصة (BaseTool)** هي الباب لأي تكامل مش موجود: بتكتب name وdescription و`_run` وخلاص.
- **4 وكلاء على مهمة واحدة** = ٤ أضعاف التوكنز؛ استخدمه لما المهمة تستاهل.
- **`allow_delegation`** مفيد، لكنه ممكن يخلي الوكلاء **يتكلموا أكتر من اللازم** ويزودوا التكلفة.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [مقدمة الكورس وما هو Agentic AI](../../course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) (كورس ٤) · [LangGraph: إيه هو وليه](../../course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) (كورس ٤)
- **نفس المفاهيم في كورسات تانية:**
  - **CrewAI:** [الأطر وMCP والأنظمة متعددة الوكلاء](../../course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) (كورس ٧) · [الوسائط المتعددة والوكلاء وتعددهم](../../course-07-simplilearn-agentic-ai/topics/24-الوسائط-المتعددة-والوكلاء.md) (كورس ٧)
  - **مقارنة الأطر:** [الأطر وMCP والأنظمة متعددة الوكلاء](../../course-07-simplilearn-agentic-ai/topics/10-الأطر-و-mcp-والأنظمة-متعددة-الوكلاء.md) (كورس ٧)

<!-- link-topics:end -->

</div>
