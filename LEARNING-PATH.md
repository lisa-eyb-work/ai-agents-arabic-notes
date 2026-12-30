<div dir="rtl" align="right">

# مسارات التعلّم — على قد وقتك

الريبو فيه ٩ كورسات (٣٠ فيديو، حوالي ١٤١ ساعة، ١٥٥ موضوع). مش لازم تخلصهم كلهم عشان تبدأ، والصفحة دي هي **البداية السريعة**: تلات مسارات من كورس سارة غانم (١٨ فيديو، حوالي ساعتين ونص) على قد وقتك، وكل مسار بيقولك **إيه اللي تتخطاه** و**إيه اللي لازم تعمله بإيدك**.

ولو عايز تمشي في الكورسات التسعة كلها، الترتيب الصح المبني على المتطلبات في [knowledge-map/learning-path.md](knowledge-map/learning-path.md) — ١٤ مرحلة، وكل مرحلة بتقولك تقرأ من أنهي كورس وأنهي نسخة أكمل. ولو عايز الترتيب ده متحول لجدول أسبوعي على قد هدفك، [خطط الدراسة](study-plans/README.md) فيها أربع مسارات: مبتدئ وباني وكلاء ومن غير كود وبيع. المسارات اللي تحت دي هي أول خطوة قبل المسار الكامل، مش بديل عنه.

---

## المسار الأول: عندك ساعة واحدة

**الهدف:** تفهم يعني إيه وكيل، وإيه اللي بيفرّقه عن شات بوت، وتعرف تصمم واحد على الورق.

| الترتيب | الفيديو | ليه |
|---|---|---|
| ١ | [١٨ — المصطلحات](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) | نص ساعة قراءة تظبط المفاهيم: Gen AI / Agentic / RAG / LLM |
| ٢ | [١ — يعني إيه AI Agent](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) | الوكيل = هدف + تخطيط + أدوات + ذاكرة |
| ٣ | [٢ — الـ٧ مكونات](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) | خريطة التصميم اللي هتستخدمها في كل حاجة بعد كده |

**تتخطى إيه:** كل الفيديوهات العملية (٣–١٧). مش محتاجهم في ساعة.

**تطبّق إيه بإيدك:** افتح [templates/chat-agent-system-prompt.md](templates/chat-agent-system-prompt.md) واملا الدور والهدف والأدوات والخطوات لمشروع عندك في دماغك. النص ده لوحده هو ٧٠٪ من التصميم.

**هتطلع عارف:** ليه مش كل مشكلة محتاجة وكيل، وإيه اللي لازم يبقى موجود قبل ما تكتب سطر كود.

---

## المسار التاني: عندك يوم

**الهدف:** تبني وكيل شغال بالكود، ويبقى فيه أدوات وذاكرة وحماية.

**الصبح — الأساس والبناء (٣ ساعات):**

| الترتيب | الفيديو |
|---|---|
| ١ | [١ — يعني إيه AI Agent](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) |
| ٢ | [٢ — الـ٧ مكونات](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) |
| ٣ | [٣ — تجهيز البيئة](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) |
| ٤ | [٤ — تثبيت المكتبات](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/04-تثبيت-المكتبات.md) |
| ٥ | [٥ — مفتاح OpenAI](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) |
| ٦ | [٦ — أول وكيل](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) |
| ٧ | [٧ — إضافة أدوات](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) |

**بعد الضهر — الحماية والذاكرة (ساعتين):**

| الترتيب | الفيديو |
|---|---|
| ٨ | [٩ — Guardrails](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) |
| ٩ | [١٠ — الذاكرة](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) |

**تتخطى إيه:** [٨ — وكلاء متعددين](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) وكل محور n8n (١١–١٧). دول الطبقة اللي بعد كده.

**تطبّق إيه بإيدك:**
1. وكيل واحد بسيط بيرجّع JSON منظم، وتتحقق من الحقول قبل الاستخدام.
2. ضيف له أداة واحدة (حاسبة أو بحث) وخلّي الحساب في الكود مش في الموديل.
3. ضيف حارس إنبوت واحد (فلتر كلمات مفتاحية على الأقل).
4. ضيف ذاكرة في ملف/داتابيز، وجرب تسأل سؤالين متتاليين يعتمدوا على بعض.

**هتطلع عارف:** إزاي تبني وكيل من الصفر، وإيه اللي بيفضل ناقص قبل البرودكشن.

---

## المسار التالت: عندك أسبوع

**الهدف:** تفهم الاتنين — الكود وn8n — وتعرف تختار بينهم، وتطلع بمشروع صغير شغال.

| اليوم | التركيز | الفيديوهات |
|---|---|---|
| ١ | المفاهيم | [١٨](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/18-genai-agentic-rag.md) · [١](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/01-يعني-ايه-ai-agent.md) · [٢](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/02-سبع-مكونات-اساسية.md) + [glossary](glossary.md) |
| ٢ | بيئة وبناء | [٣](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/03-تجهيز-بيئة-التطوير.md) · [٤](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/04-تثبيت-المكتبات.md) · [٥](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/05-مفتاح-openai-api.md) · [٦](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/06-اول-وكيل-بالبايثون.md) |
| ٣ | أدوات ووكلاء متعددين | [٧](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/07-اضافة-ادوات-لوكيل-البايثون.md) · [٨](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/08-وكلاء-متعددين.md) |
| ٤ | حماية وذاكرة | [٩](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/09-حماية-الوكيل-جواردريلز.md) · [١٠](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/10-الذاكرة-والوكيل-النهائي.md) |
| ٥ | n8n: البداية والتحكم | [١١](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) · [١٢](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) |
| ٦ | n8n: معرفة وأدوات واختبار | [١٣](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/13-قاعدة-معرفة.md) · [١٤](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) · [١٥](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/15-اختبار-الوكيل.md) |
| ٧ | n8n: حماية وجاهزية + مشروع | [١٦](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) · [١٧](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md) |

**تتخطى إيه:** مفيش حاجة. لو وقتك ضيق، اليوم السابع هو اللي تقراه بس مش هتطبقه.

**تطبّق إيه بإيدك:** مشروع واحد صغير من أول لآخر — وكيل بيرد على أسئلة من مستنداتك، بأداة واحدة وحارس إنبوت وذاكرة، ومجرّب في شات حقيقي. ده اللي بيثبت إنك فهمت، مش عدد الفيديوهات.

**هتطلع عارف:** إزاي تختار بين الكود وn8n لمشروع معين، وإيه اللي بيفرق بين ديمو وحاجة تتحط للناس.

---

## إزاي تختار المسار؟

- **عايز تفهم بس** → ساعة.
- **عايز تبني بنفسك** → يوم.
- **شغلك هيبقى ده** → أسبوع.

ولو إنت جاي من n8n أو شغال بأدوات no-code: اقرأ المحور الأول كله، بعدين [١١](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/11-وكيل-مبيعات-على-n8n.md) → [١٢](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/12-التحكم-في-التصرف-instructions.md) → [١٤](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/14-ادوات-في-n8n.md) → [١٦](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/16-جواردريلز-في-n8n.md) → [١٧](courses/course-02-sarah-ghanem-ai-agents-from-scratch/videos/17-جاهز-للبرودكشن.md). الكود هيفيدك بعدين لما تحتاج حاجة مش موجودة في الأداة.

---

## بعد الأسبوع: تكمل منين؟

مسار الأسبوع بيخلّصك في أساس كورس سارة غانم. اللي بعده على حسب هدفك، وكل اختيار فيهم مربوط بمراحل [مسار خريطة المعرفة](knowledge-map/learning-path.md):

| هدفك | روح لـ | ليه |
|---|---|---|
| أساس هندسي كامل من الصفر (transformer، RAG، LangGraph) | [كورس ١ — neonlearn](courses/course-01-neonlearn-ai-engineering/README.md) ثم [كورس ٦ — Tech With Mala](courses/course-06-ai-engineering-full-course/README.md) | نفس الأرضية بعمق أكبر، وكورس ٦ أكترهم ترتيبًا |
| بناء وكلاء بالكود بجد (LangChain، LangGraph، ذاكرة، guardrails) | [كورس ٤ — Asadullah AI](courses/course-04-asadullah-agentic-ai-12h/README.md) | ٢٧ موضوع، وأعمق تغطية عملية في الريبو |
| شغل no-code وn8n وأدوات جاهزة | [كورس ٣ — Mayank](courses/course-03-mayank-agentic-ai-2027/README.md) | JSON وAPIs وMCP وn8n من الصفر |
| خريطة واسعة للمجال كله | [كورس ٧ — Simplilearn](courses/course-07-simplilearn-agentic-ai/README.md) | فيديوهين، ٦٤ ساعة، من الأساسيات للرياضيات للنشر |
| تقييم وقياس جودة الوكيل | [كورس ٨ — التقييم والتحسين الذاتي](courses/course-08-eval-self-improvement/README.md) | ليه التقييم سقف التحسين، ونظام DeepEval فعلي |
| منصة كاملة بميكروسيرفس وواجهة | [كورس ٩ — MERN + LangGraph](courses/course-09-multi-agent-platform-mern/README.md) | تطبيق إنتاجي: Redis وGateway وشات |
| بيع الوكلاء لعملاء | [كورس ١٠ — بيع وبناء وكلاء الـ AI](courses/course-10-selling-ai-agents/README.md) | أول عميل، تسعير، منتجة، قنوات جلب عملاء |

---

## حاجات بتوفر وقت

- **متحفظش.** [glossary.md](glossary.md) مفتوح جنبك، وكل مصطلح فيه لينك للفيديو اللي شرحه.
- **اقرا المحور قبل الفيديو** لو مستعجل: ملفات [topics/](topics/) فيها خلاصة محاور كورس سارة غانم والقواعد العملية، و[knowledge-map/concepts.md](knowledge-map/concepts.md) فيه نفس الفكرة عبر الكورسات التسعة.
- **ابدأ بالقوالب** بدل ما تبدأ من صفحة بيضا: [templates/](templates/).
- **لو حاجة مش شغالة**، شوف [TROUBLESHOOTING.md](TROUBLESHOOTING.md) قبل ما تعيد من الأول.

</div>
