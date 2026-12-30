<div dir="rtl" align="right" style="background:#ffffff;color:#111111">

# مرحلة ١١ — من السكربت للمنتج

*من إعداد أحمد عبدالله*

**الهدف:** تحوّل الوكيل لخدمة منشورة بواجهة ومصادقة وأتمتة.

## أهم المفاهيم

| المفهوم | يعني إيه |
|---|---|
| [K58 — من السكربت للنشر](../knowledge-map/concepts.md#k58--من-السكربت-للنشر) | الموديل في سكربت مش منتج؛ لما تحطه ورا API وتنشره في صورة، يبقى خدمة. |
| [K59 — الميكروسيرفس والـGateway](../knowledge-map/concepts.md#k59--الميكروسيرفس-والـgateway) | خدمات منفصلة ورا بوابة واحدة بتوجّه الطلبات وتتحقق من الهوية قبل ما توصل. |
| [K60 — المصادقة والسيشن](../knowledge-map/concepts.md#k60--المصادقة-والسيشن) | تسجيل بجوجل، تحقق من التوكن في الباك إند، وسيشن في Redis مربوطة بكوكي httpOnly. |
| [K61 — الشات والواجهة](../knowledge-map/concepts.md#k61--الشات-والواجهة) | واجهة محادثة بحالة مركزية (Redux)، رسائل من الـAPI، وعرض ماركداون وكود. |
| [K62 — n8n وZapier والربط بين الأدوات](../knowledge-map/concepts.md#k62--n8n-وzapier-والربط-بين-الأدوات) | ربط نموذج أو فورم أو أداة بغير كود: trigger → خطوات → فعل في نظام تاني. |
| [K63 — منصات بناء الوكلاء](../knowledge-map/concepts.md#k63--منصات-بناء-الوكلاء) | بناء وكيل شات أو فويس على منصة جاهزة: prompt، معرفة، أدوات، رقم تليفون، وتجربة حقيقية. |
| [K42 — LangGraph في خدمة إنتاجية](../knowledge-map/concepts.md#k42--langgraph-في-خدمة-إنتاجية) | graph جوه ميكروسيرفس: راوتر بيوزّع على وكلاء متخصصين، وموديل لكل وكيل، وحفظ في قاعدة بيانات. |

## قواعد عملية

- الموديل في سكربت مش منتج؛ ورا API منشور بصورة يبقى خدمة.
- خدمات منفصلة ورا Gateway واحد بيوجّه ويتحقق من الهوية قبل ما الطلب يوصل.
- التحقق من التوكن في الباك إند، والسيشن في Redis مربوطة بكوكي httpOnly.
- n8n والمنصات الجاهزة للأتمتة السريعة وربط الأدوات؛ الكود لما المنطق أو الأمان يطلب.
- الـgraph في خدمة حقيقية: راوتر بيوزّع على متخصصين وحفظ في قاعدة بيانات.

## أخطاء شائعة

- نشر من غير مصادقة أو بصلاحيات مفتوحة «لحد ما نخلص».
- بناء منتج كامل على no-code وبعدين الاصطدام بسقف المنصة.
- واجهة شات من غير إدارة حالة واضحة فالرسايل تتلخبط مع الـAPI.

## القراءة الأكمل

- [LLM APIs وFastAPI](../courses/course-07-simplilearn-agentic-ai/topics/22-llm-apis-و-fastapi.md)
- [الهيكل والميكروسيرفس والـGateway](../courses/course-09-multi-agent-platform-mern/topics/02-الهيكل-والميكروسيرفس-والgateway.md)
- [تسجيل الدخول بجوجل والسيشن](../courses/course-09-multi-agent-platform-mern/topics/03-تسجيل-الدخول-والسيشن.md)
- [خدمة الشات وRedux Toolkit](../courses/course-09-multi-agent-platform-mern/topics/05-خدمة-الشات.md)
- [مشاريع: RAG وn8n/Zapier وFastAPI](../courses/course-07-simplilearn-agentic-ai/topics/12-مشاريع-وأتمتة-و-fastapi.md)
- [Voice Agent لمكتب محامين (Retell)](../courses/course-10-selling-ai-agents/topics/11-voice-agent-لمكتب-محامين.md)
- [تنفيذ الـGraph والراوتر والموديلات](../courses/course-09-multi-agent-platform-mern/topics/07-تنفيذ-ال-graph.md)
- [كتالوج المفاهيم](../knowledge-map/concepts.md) · [مسار التعلم](../knowledge-map/learning-path.md) · [كل المراحل](README.md)

---

*من إعداد أحمد عبدالله*

</div>
