<div dir="rtl" align="right">

# ٠٤ — LangChain: القوالب والسلاسل والذاكرة

**التوقيت:** ٠٣:٤٠ – ٠٤:٤٠ · **الوحدات:** ٤

---

## الفكرة في سطر

LangChain بيحوّل «برومبت في ملف» لنظام: **قوالب** بتتملى، **سلاسل** بتوصل خطوة بخطوة، و**ذاكرة** بتخلي الموديل يفتكر.

---

## اللي اتقال بالتفصيل

**ليه LangChain:** بيوحّد التعامل مع موديلات مختلفة، ويضيف أدوات (بحث ويب، APIs)، وذاكرة، وسلاسل، من غير ما تكتب التوصيل بنفسك.

**قوالب البرومبت:**
- `PromptTemplate` للنص العادي، و`ChatPromptTemplate` للرسايل (system/human/ai).
- `from_template()` بتحوّل نص فيه `{placeholder}` لقالب جاهز، و`format_messages()` بتملاه بالقيم.

**مثال من الكود:** قالب بيستخرج من مراجعة عميل مفاتيح `gift` و`delivery days` و`price` → الموديل بيرجّع JSON منظّم بدل نص حر.

**السلاسل (Chains):**
- `SimpleSequentialChain`: كل خطوة بتاخد مخرجات اللي قبلها.
- `SequentialChain`: بتحدد `input_keys` و`output_keys` لكل خطوة.
- `verbose=True` بيوريك كل خطوة بتعمل إيه.

**مثال الشرح (اسم شركة):** سلسلة أولى تطلب «أفضل اسم شركة لمنتج كذا»، والتانية تاخد الاسم وتكتب وصف ٢٠ كلمة. الطلب واحد، والمخرجات اتنين متسلسلين.

**مثال تاني:** ترجمة مراجعة للإنجليزي في خطوة، وتلخيصها في خطوة تانية (`output_key="English review"`).

**الذاكرة:** `BufferMemory` بتحفظ المحادثة، والرسايل بتتبعت كـ**system / human / ai**، وده اللي بيخلي الموديل يرد على «فاكر اسمي؟».

---

## مثال من الفيديو

كود `SimpleSequentialChain` بيطبع اسم الشركة + وصفها في تشغيل واحد، والـ`verbose` بيوضّح إن كل سلسلة استلمت مخرجات اللي قبلها — مش تخمين.

---

## اللي أنا شايفه (رأيي)

- **السلاسل** هي أول خطوة حقيقية من «برومبت» لـ«تطبيق»، وأول حاجة بتكسّر الناس إنهم مش بيفصلوا `input_keys`/`output_keys`.
- `verbose=True` مش رفاهية: من غيره مش هتعرف أنهي خطوة رجّعت الغلط.
- الذاكرة في LangChain **جوه العملية**، فبتضيع مع restart — وده اللي الكورس حلّه بعدين بـRedis في كورس ٩ عندنا، وبرديسك/JSON هنا في مشروع الوكيل بذاكرة.

---

*الشرح من إعداد أحمد عبدالله، مبني على التفريغ الكامل لفيديو Simplilearn في كورس ٧ — https://youtu.be/CW01eBY9rGk*

<!-- link-topics:start -->

---

## ربط الموضوع ده بباقي الخريطة

*قسم مولّد آليًا من [خريطة المعرفة](../../../knowledge-map/README.md) بـ`knowledge-map/link_topics.py` — من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` وبعدين إعادة تشغيل السكريبت.*

- **قبله — راجع/اقرا الأول:** [الـLLM: توقّع الكلمة والتوكنز ونافذة السياق](02-الـllm-وحدود-السياق.md) (كورس ٧) · [الـFoundation Models واختيار الموديل](../../course-06-ai-engineering-full-course/topics/04-ال-foundation-models-واختيار-الموديل.md) (كورس ٦) · [هندسة الـPrompt: خمس تقنيات](../../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦)
- **نفس المفاهيم في كورسات تانية:**
  - **LangChain: إيه وليه:** [LangChain وRAG](../../course-06-ai-engineering-full-course/topics/05-langchain-و-rag.md) (كورس ٦) · [البدء مع LangChain واختيار الموديل](../../course-04-asadullah-agentic-ai-12h/topics/02-البدء-مع-langchain.md) (كورس ٤)
  - **السلاسل وLCEL:** [السلاسل (Chains)](../../course-06-ai-engineering-full-course/topics/09-السلاسل-chains.md) (كورس ٦) · [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤) · [سلاسل RAG وRouter وSQL](../../course-06-ai-engineering-full-course/topics/10-سلاسل-rag-و-router-و-sql.md) (كورس ٦)
  - **ذاكرة LangChain:** [الذاكرة في LangChain](../../course-06-ai-engineering-full-course/topics/08-الذاكرة-في-langchain.md) (كورس ٦) · [الكوكب ١: الشات بوت من الصفر (الموديل، التاريخ، التوكنز، التكلفة، الستريمنج)](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 13:35 – 2:55:53)
  - **قوالب البرومبت:** [هندسة الـPrompt: خمس تقنيات](../../course-06-ai-engineering-full-course/topics/07-هندسة-ال-prompt.md) (كورس ٦) · [الكوكب ٦: القوالب والمخرجات المنظمة](../../course-01-neonlearn-ai-engineering/README.md) (كورس ١ — 6:18:43 – 6:55:55) · [سلسلة RAG وretriever وLCEL](../../course-04-asadullah-agentic-ai-12h/topics/05-سلسلة-rag-و-lcel.md) (كورس ٤)

<!-- link-topics:end -->

</div>
