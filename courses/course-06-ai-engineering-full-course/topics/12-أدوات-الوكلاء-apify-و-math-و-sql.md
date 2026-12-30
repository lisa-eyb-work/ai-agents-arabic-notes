<div dir="rtl" align="right">

# ١٢ — أدوات الوكلاء: Apify والماث وقاعدة البيانات

**الفيديو:** Tech With Mala · **التوقيت:** ١٠:٠٤ – ١٠:٥٨ · **الفصول:** Web Scraping with Apify · AI Agents with Math Tools · SQL Agent with LangChain & SQLAlchemy

---

## الفكرة في سطر

الوكيل بيفضل «بيكلم» لحد ما تدي له **أدوات**. الفصل ده بيدي الوكلاء تلات أدوات: **سكرابينج (Apify)**، **حساب (Math)**، و**قاعدة بيانات (SQL)** — وكل واحدة بتغيّر نوع الإجابات اللي بيقدر يقدمها.

---

## اللي اتقال بالتفصيل

### ١. Apify: سكرابينج كأداة

- **Apify** منصة فيها **Actors** (برامج سحابية جاهزة): TikTok data، Instagram، **Google Maps extractor**، website content crawler…
- بتديك **credits مجانية** قبل الشراء.
- **الـ token:** Settings → API & integrations → **personal API token**.

**الكود:**

```python
from langchain_apify import ApifyWrapper
wrapper = ApifyWrapper()
loader = wrapper.call_actor(actor_id="apify/website-content-crawler",
                            run_input={"startUrls":[{"url": site}]})
index = VectorstoreIndexCreator().from_loaders([loader])
```

- النتيجة: **RAG على الموقع** — تسأل عن أي حاجة فيه ويرد، ومعاه **المصدر**.

### ٢. أدوات الحساب: LLMMathChain كأداة للوكيل

- بنى **tool** اسمها `calculator` من `LLMMathChain.run` ووصفها: «مفيدة للإجابة على أسئلة الرياضيات».
- الوكيل: **`initialize_agent`** بـ **`AgentType.ZERO_SHOT_REACT_DESCRIPTION`** + الأدوات في **list**.
- **التجربة ١:** «What is 4.5 * 2.1 to the power of 2.2؟» → حسبها صح.
- **التجربة ٢:** مسألة تفاح (Mary عندها ٤ تفاحات، Tom جاب صناديق فيها ٨…) → حسبها صح.

### ٣. حدود الأداة الواحدة (درس مهم)

- سأل سؤال **عام** (مش رياضي) → **error**: «Variable node object is not callable. Please try again with a valid numerical expression».
- **السبب:** الوكيل عنده أداة **رياضيات بس**، فحاول يستخدمها في كل حاجة.
- **الحل:** أضاف **أداة تانية** (`LLMChain` كأداة عامة) وضافها للـ list → بقى يجاوب على الأسئلة العامة والرياضية.

### ٤. SQL Agent: الكلام يبقى استعلام

**الأدوات:** `SQLAlchemy` + `SQLDatabase` + `create_sql_agent`.

**خطوات الديمو:**

1. **SQLite** (قاعدة مفتوحة المصدر) في الذاكرة.
2. تعريف جدول `stocks` بأعمدة: `stock_ticker`, `price`, `date` (+ `id`).
3. **`metadata.create_all(engine)`** لإنشاء الجدول.
4. إدخال **١٠ صفوف** (ABC وXYZ بأسعار وتواريخ).
5. `SQLDatabaseChain` + `create_sql_agent` بـ `agent_type = ZERO_SHOT_REACT_DESCRIPTION` و`max_iterations = 3`.

**السؤال:** «إيه النسبة بين سعر ABC يوم ٣ و٤ يناير، ونفس الحاجة لـ XYZ، واضربهم؟»
**اللي حصل:** الوكيل كتب **SQL** بنفسه:

```sql
SELECT price FROM stocks
WHERE stock_ticker = 'ABC' AND date IN ('2025-01-03','2025-01-04')
ORDER BY date ASC;
```

وبعدها حسب النسبة والضرب.

### ٥. تتبع التكلفة

- استخدم **`get_openai_callback`** لمعرفة **عدد التوكنز والتكلفة** لكل استدعاء — خطوة مهمة في أي تطبيق إنتاجي.

---

## أمثلة من الفيديو نفسه

| العنصر | القيمة |
|---|---|
| الـ Actor | website-content-crawler |
| سؤال الرياضيات | 4.5 × 2.1^2.2 |
| مسألة التفاح | ٤ + ٢٫٥ صندوق × ٨ |
| قاعدة البيانات | SQLite (stocks، ١٠ صفوف) |
| max_iterations | ٣ |

---

## اللي أنا شايفه (رأيي)

- **«الوكيل بيحاول يستخدم الأداة الوحيدة اللي عنده»** درس عملي: لو الوكيل بيرد غلط، شوف **الأدوات** مش الـ prompt.
- **Apify + RAG** أسرع طريقة تخلي وكيل يعرف موقع كامل، لكن تكلفة الـ actors بتحسب بالـ runs.
- **SQL agent** لازم يتشغّل على **مستخدم قراءة فقط**، وإلا ممكن يعمل تعديل بالغلط.
- **`get_openai_callback`** أداة بسيطة بتوريك التكلفة الحقيقية — استخدمها من أول يوم.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Tech With Mala في كورس ٦ — https://youtu.be/QPMqFh-kn3g*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [LangChain وRAG](05-langchain-و-rag.md) (كورس ٦) · [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](../../course-07-simplilearn-agentic-ai/topics/02-الـllm-وحدود-السياق.md) (كورس ٧)
- **نفس المفاهيم في كورسات تانية:**
  - **الأدوات (tools):** [الأدوات في LangChain وإيه هو RAG](../../course-04-asadullah-agentic-ai-12h/topics/03-الأدوات-وما-هو-rag.md) (كورس ٤) · [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [إضافة أدوات للوكيل](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) (كورس ٢) · [أدوات في n8n (أسعار، بيانات، APIs)](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) (كورس ٢) · و٤ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)
  - **تشريح الوكيل:** [مقدمة الكورس وما هو Agentic AI](../../course-04-asadullah-agentic-ai-12h/topics/01-مقدمة-وما-هو-agentic-ai.md) (كورس ٤) · [الكوكب ٥: الوكيل (create_agent، تلات طرق، وكيل بحث، MCP)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 5:26:02 – 6:18:43) · [يعني إيه AI Agent؟](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) (كورس ٢) · [٧ مكونات أساسية لتصميم AI Agent](../../course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) (كورس ٢) · و٩ تانيين في [كتالوج المفاهيم](../../../knowledge-map/concepts.md)

<!-- link-topics:end -->

</div>
