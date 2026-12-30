<div dir="rtl" align="right" style="background:#ffffff;color:#111111">

# مرحلة ٨ — LangGraph: التحكم الكامل

*من إعداد أحمد عبدالله*

**الهدف:** تبني تدفق بحالة وفروع واستئناف، وتفهم اللي بيحصل جوه الـgraph.

## أهم المفاهيم

| المفهوم | يعني إيه |
|---|---|
| [K35 — ليه graph + state](../knowledge-map/concepts.md#k35--ليه-graph--state) | لما التدفق بيبقى فيه فروع ودورات وحالة مشتركة، الـgraph بيبقى أوضح من سلسلة خطية. |
| [K36 — الحالة والـreducers والتوجيه الشرطي](../knowledge-map/concepts.md#k36--الحالة-والـreducers-والتوجيه-الشرطي) | state بيمشي بين الـnodes، والـreducer بيحدد الدمج، والـconditional edge بيوجّه حسب القيمة. |
| [K37 — Tool calling وToolNode](../knowledge-map/concepts.md#k37--tool-calling-وtoolnode) | ربط الأدوات بالموديل بـbind_tools وتنفيذها في node مخصصة، مع مسار رجوع للنتيجة. |
| [K38 — التنفيذ المتوازي](../knowledge-map/concepts.md#k38--التنفيذ-المتوازي) | أكتر من فرع بيشتغل في نفس الوقت على نفس الحالة، والنتايج بتتجمّع. |
| [K39 — الـCheckpointing وtime travel](../knowledge-map/concepts.md#k39--الـcheckpointing-وtime-travel) | حفظ الحالة عند كل خطوة عشان تقدر ترجع، تستأنف، وتفحص تاريخ التنفيذ. |
| [K40 — الـSubgraph](../knowledge-map/concepts.md#k40--الـsubgraph) | graph جوه graph: تقسيم النظام لوحدات ليها حالتها، بتتوصّل بالنظام الكبير. |
| [K41 — الـSend API وmap-reduce](../knowledge-map/concepts.md#k41--الـsend-api-وmap-reduce) | توزيع ديناميكي: عدد العمال بيتحدد وقت التشغيل، والنتايج بتتجمّع — أساس map-reduce. |

## قواعد عملية

- الـgraph لما فيه فروع ودورات وحالة مشتركة؛ غير كده السلسلة أبسط.
- الـstate صريح والـreducer بيحدد الدمج — حدّده قبل ما عقدتين يكتبوا في نفس المفتاح.
- الأدوات بتتنفذ في ToolNode وترجع نتيجتها للحالة، والموديل يقرر الخطوة الجاية.
- الـcheckpointing بيخليك توقف لموافقة، تستأنف، وتفحص تاريخ التنفيذ.
- Send API للتوزيع الديناميكي لما عدد العمال بيتحدد وقت التشغيل.

## أخطاء شائعة

- بناء graph لمهمة خطية ودفع تكلفة التصميم من غير مكسب.
- حالة ضخمة فيها كل حاجة، فكل عقدة تقرا وتكتب في كل حاجة.
- حلقة من غير شرط إنهاء أو سقف خطوات فتلف وتاكل ميزانية.

## القراءة الأكمل

- [LangGraph: إيه هو وليه](../courses/course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md)
- [أول graph: الحالة والتوجيه الشرطي](../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md)
- [Tool Calling وToolNode](../courses/course-04-asadullah-agentic-ai-12h/topics/16-tool-calling-و-toolnode.md)
- [التنفيذ المتوازي](../courses/course-04-asadullah-agentic-ai-12h/topics/17-التنفيذ-المتوازي.md)
- [الذاكرة في LangGraph: checkpointer وstore](../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md)
- [الستريمنج والـSubgraph](../courses/course-04-asadullah-agentic-ai-12h/topics/21-الستريمنج-والـsubgraph.md)
- [Send API والتوجيه الديناميكي](../courses/course-04-asadullah-agentic-ai-12h/topics/22-send-api-والتوجيه-الديناميكي.md)
- [كتالوج المفاهيم](../knowledge-map/concepts.md) · [مسار التعلم](../knowledge-map/learning-path.md) · [كل المراحل](README.md)

---

*من إعداد أحمد عبدالله*

</div>
