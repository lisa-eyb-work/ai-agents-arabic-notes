<div dir="rtl" align="right" style="background:#ffffff;color:#111111">

# مرحلة ٧ — حلقة الوكيل والتحكم والأمان

*من إعداد أحمد عبدالله*

**الهدف:** تشغّل الحلقة، وتحط حدود قبل الفعل، وتخلي الوكيل يفتكر.

## أهم المفاهيم

| المفهوم | يعني إيه |
|---|---|
| [K12 — الأخلاق والمسؤولية والخصوصية](../knowledge-map/concepts.md#k12--الأخلاق-والمسؤولية-والخصوصية) | مبادئ واضحة + تنفيذ صارم: وصول على أساس الحاجة، موافقة مستنيرة، وامتثال. |
| [K28 — create_agent والـharness](../knowledge-map/concepts.md#k28--create_agent-والـharness) | غلاف بيدير الحلقة: موديل + أدوات + حالة، مع توزيع الرسائل وتنفيذ الأدوات. |
| [K67 — المخرجات المنظمة](../knowledge-map/concepts.md#k67--المخرجات-المنظمة) | تخلي الموديل يرجّع بيانات بشكل محدد (سكيما) بدل نص حر، فتتعامل معاها كود. |
| [K29 — الـMiddleware](../knowledge-map/concepts.md#k29--الـmiddleware) | طبقة بتتحقن حوالين الوكيل أو الموديل أو الـtool call لتغيير السلوك من غير لمس الكود الأساسي. |
| [K30 — الـGuardrails](../knowledge-map/concepts.md#k30--الـguardrails) | تلات نقاط حماية (مدخل، فعل، مخرج) بنوعين: قواعد حتمية وموديل بيقيّم المعنى. |
| [K31 — Human-in-the-loop](../knowledge-map/concepts.md#k31--human-in-the-loop) | الوكيل بيقف عند نقطة حرجة ويستنى موافقة بشرية قبل ما ينفّذ فعل حسّاس. |
| [K32 — الذاكرة في أنظمة الوكلاء](../knowledge-map/concepts.md#k32--الذاكرة-في-أنظمة-الوكلاء) | ذاكرة قصيرة مربوطة بالـthread (المحادثة) وطويلة مربوطة بالمستخدم، ومحتاجة مخزن دائم مش الرام. |
| [K33 — الـRuntime وهندسة السياق في الوكيل](../knowledge-map/concepts.md#k33--الـruntime-وهندسة-السياق-في-الوكيل) | بيانات لازم تكون متاحة وقت التنفيذ (مستخدم، صلاحيات، سياق) وإدارة اللي بيدخل نافذة السياق. |
| [K34 — الستريمنج ومعالجة الأخطاء](../knowledge-map/concepts.md#k34--الستريمنج-ومعالجة-الأخطاء) | بث الأحداث للمستخدم أول بأول، ومعالجة فشل الأدوات والموديل من غير ما الحلقة تقع. |

## قواعد عملية

- الحلقة جاهزة في `create_agent`، والـmiddleware بيعدّل السلوك حوالين الوكيل من غير لمس قلبه.
- Guardrails في ٣ نقاط: مدخل، فعل، مخرج — قواعد حتمية زائد موديل بيقيّم المعنى.
- الفعل الحساس يقف لموافقة بشرية (human-in-the-loop) قبل التنفيذ، مش بعده.
- ذاكرة المحادثة مربوطة بالـthread وذاكرة المستخدم بالمستخدم، ومحتاجة مخزن دائم مش الرام.
- الستريمنج ومعالجة فشل الأدوات جزء من التجربة، مش كماليات.

## أخطاء شائعة

- حماية بالبرومبت بس («من فضلك ما تعملش كذا») من غير تحقق في الكود.
- صلاحيات أدوات أوسع من الحاجة، فغلطة واحدة تبقى كارثة.
- ذاكرة في الرام بتضيع مع أول إعادة تشغيل للخادم.

## القراءة الأكمل

- [التقييم والمسؤولية والخصوصية](../courses/course-07-simplilearn-agentic-ai/topics/11-التقييم-والمسؤولية-والخصوصية.md)
- [الوكلاء في LangChain: create_agent](../courses/course-04-asadullah-agentic-ai-12h/topics/06-الوكلاء-في-langchain.md)
- [الكوكب ٦: القوالب والمخرجات المنظمة](../courses/course-01-neonlearn-ai-engineering/README.md)
- [الـMiddleware](../courses/course-04-asadullah-agentic-ai-12h/topics/08-الـmiddleware.md)
- [الـGuardrails](../courses/course-04-asadullah-agentic-ai-12h/topics/10-الـguardrails.md)
- [interrupt وresume](../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md)
- [الذاكرة في LangGraph: checkpointer وstore](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md)
- [الـRuntime وهندسة السياق](../courses/course-04-asadullah-agentic-ai-12h/topics/12-الـruntime-وهندسة-السياق.md)
- [الستريمنج والـSubgraph](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md)
- [كتالوج المفاهيم](../knowledge-map/concepts.md) · [مسار التعلم](../knowledge-map/learning-path.md) · [كل المراحل](README.md)

---

*من إعداد أحمد عبدالله*

</div>
