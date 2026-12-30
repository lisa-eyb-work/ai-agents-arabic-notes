<div dir="rtl" align="right">

# أمثلة كورس ٤ — Agentic AI الكامل (Asadullah AI)

أمثلة عملية من جزء LangGraph في [كورس ٤](../../courses/course-04-asadullah-agentic-ai-12h/README.md): الحالة والتوجيه، الذاكرة بالـ checkpoint، والموافقة البشرية بالـ interrupt. كل مثال ملف بايثون واحد بيشتغل **من غير مفتاح API ومن غير أي مكتبة خارجية** (stdlib بس) — محاكاة صغيرة بنفس شكل LangGraph وأسمائه، عشان تشوف الهيكل شغال قبل ما تثبّت المكتبة.

من إعداد أحمد عبدالله.

## الأمثلة

| المثال | الفكرة من الكورس | الشرح في الكورس | أمر التشغيل |
|---|---|---|---|
| [01_graph_state_routing.py](01_graph_state_routing.py) | أول graph: حالة مشتركة، نود بترجّع تحديث جزئي، وconditional edge بيوجّه حسب التصنيف (billing/general) | [موضوع ١٥ — أول graph: الحالة والتوجيه](../../courses/course-04-asadullah-agentic-ai-12h/topics/15-أول-graph-والحالة-والتوجيه.md) · [موضوع ١٤ — LangGraph مقدمة](../../courses/course-04-asadullah-agentic-ai-12h/topics/14-langgraph-مقدمة.md) | `python examples/course-04/01_graph_state_routing.py` |
| [02_checkpoint_thread_memory.py](02_checkpoint_thread_memory.py) | الذاكرة قصيرة المدى checkpointing لكل thread_id (حفظ اللعبة)، والطويلة store لكل user_id | [موضوع ١٨ — الذاكرة في LangGraph](../../courses/course-04-asadullah-agentic-ai-12h/topics/18-الذاكرة-في-langgraph.md) | `python examples/course-04/02_checkpoint_thread_memory.py` |
| [03_interrupt_resume_refund.py](03_interrupt_resume_refund.py) | Human in the Loop: interrupt قبل استرجاع فلوس، حفظ الحالة، واستئناف بقرار موافقة أو رفض من نفس الـ checkpoint | [موضوع ١٩ — interrupt وresume](../../courses/course-04-asadullah-agentic-ai-12h/topics/19-interrupt-و-resume.md) · [موضوع ٠٩ — human-in-the-loop](../../courses/course-04-asadullah-agentic-ai-12h/topics/09-human-in-the-loop.md) | `python examples/course-04/03_interrupt_resume_refund.py` |

## إزاي تشغّل؟

من **جذر الريبو**:

```bash
python examples/course-04/01_graph_state_routing.py
python examples/course-04/02_checkpoint_thread_memory.py
python examples/course-04/03_interrupt_resume_refund.py
```

مفيش تثبيت ولا مفاتيح: المحاكاة بتقلّد واجهة LangGraph (`add_node` و`add_edge` و`add_conditional_edges` و`compile` و`invoke` و`thread_id` و`interrupt`/`resume`) بكود stdlib مقروء، فالانتقال للمكتبة الحقيقية بعدها بيبقى تغيير استيراد وتخزين إنتاجي (Postgres أو Redis بدل الرام)، مش تغيير مفاهيم.

</div>
