<div dir="rtl" align="right" style="background:#ffffff;color:#111111">

# مرحلة ٦ — الاسترجاع المتقدم وLlamaIndex

*من إعداد أحمد عبدالله*

**الهدف:** تحسّن جودة اللي بيترجع، وتستخدم إطار متخصص في الفهرسة.

## أهم المفاهيم

| المفهوم | يعني إيه |
|---|---|
| [K21 — الاسترجاع المتقدم](../knowledge-map/concepts.md#k21--الاسترجاع-المتقدم) | تحسين اللي بيترجع: تنويع النتائج (MMR)، تفكيك السؤال المركّب، وإعادة الترتيب. |
| [K22 — LlamaIndex](../knowledge-map/concepts.md#k22--llamaindex) | إطار متخصص في الفهرسة والاسترجاع: فهارس تتحول لـquery engines وأدوات للوكيل. |

## قواعد عملية

- قيس جودة الاسترجاع لوحدها قبل ما تحكم على الإجابة النهائية.
- MMR بينوّع النتايج بدل تكرار نفس المقطع بصيغ مختلفة.
- السؤال المركّب فكّكه لأسئلة فرعية واسترجع لكل واحد.
- LlamaIndex متخصص فهرسة واسترجاع؛ الفهرس بيتحول لـquery engine أو أداة للوكيل.

## أخطاء شائعة

- رفع top-k على طول فالسياق يزحم والموديل يتشتت.
- إضافة طبقات تحسين قبل قياس الخط الأساسي البسيط.
- استرجاع من غير إعادة ترتيب لما النتايج الأولى ضعيفة الصلة.

## القراءة الأكمل

- [LangChain وRAG وLlamaIndex (موسّعة)](../courses/course-07-simplilearn-agentic-ai/topics/23-langchain-و-rag-و-llamaindex.md)
- [RAG وLlamaIndex](../courses/course-07-simplilearn-agentic-ai/topics/06-rag-و-llamaindex.md)
- [كتالوج المفاهيم](../knowledge-map/concepts.md) · [مسار التعلم](../knowledge-map/learning-path.md) · [كل المراحل](README.md)

---

*من إعداد أحمد عبدالله*

</div>
