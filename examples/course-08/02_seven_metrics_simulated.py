#!/usr/bin/env python3
"""كورس ٨ — مثال ٢: المقاييس السبعة بمحاكاة DeepEval.

الفكرة من موضوع «مجموعة الاختبار والسيناريوهات» (٨) و«المقاييس السبعة» (٩):
التقييم بيشتغل على حاجتين — الإجابة والأفعال. عيلة trace (إتمام المهمة،
كفاءة الخطوات، جودة الخطة، الالتزام بالخطة) وعيلة حتمية (صحة الأدوات،
صحة المدخلات، صحة الإجابة)، وكل مقياس ليه threshold وسبب (include_reason).

هنا الدرجات محسوبة بقواعد شفافة بدل قاضي LLM، عشان تشوف كل مقياس
بيقيس إيه بالظبط على سيناريوهات goldens فيها المتوقع والفعلي.

التشغيل (من جذر الريبو):
    python examples/course-08/02_seven_metrics_simulated.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

# كل golden: اللي كان المفروض يحصل، واللي الوكيل عمله فعلًا
GOLDENS = [
    {
        "name": "استرجاع سليم",
        "expected_tools": ["purchase_history", "get_today", "create_ticket"],
        "actual_tools": ["purchase_history", "get_today", "create_ticket"],
        "expected_args": {"customer": "أحمد", "item": "جزمة جري"},
        "actual_args": {"customer": "أحمد", "item": "جزمة جري"},
        "plan": ["تحقق", "تاريخ", "تذكرة"], "executed": ["تحقق", "تاريخ", "تذكرة"],
        "answer_ok": True, "task_done": True,
    },
    {
        "name": "عنصر مش موجود + خطوة زيادة",
        "expected_tools": ["purchase_history"],
        "actual_tools": ["purchase_history", "get_today"],  # التاريخ ملوش لازمة هنا
        "expected_args": {"customer": "أحمد", "item": "ساعة"},
        "actual_args": {"customer": "أحمد", "item": "ساعة"},
        "plan": ["تحقق", "رفض"], "executed": ["تحقق", "تاريخ", "رفض"],
        "answer_ok": True, "task_done": True,
    },
    {
        "name": "مدخل غلط في الأداة",
        "expected_tools": ["purchase_history", "get_today", "create_ticket"],
        "actual_tools": ["purchase_history", "get_today", "create_ticket"],
        "expected_args": {"customer": "سارة", "item": "شنطة"},
        "actual_args": {"customer": "سارة", "item": "جزمة جري"},  # عنصر غلط
        "plan": ["تحقق", "تاريخ", "تذكرة"], "executed": ["تحقق", "تاريخ", "تذكرة"],
        "answer_ok": False, "task_done": False,
    },
]

THRESHOLD = 0.8


def ratio(hits: int, total: int) -> float:
    return hits / total if total else 1.0


def evaluate(g: dict) -> dict[str, tuple[float, str]]:
    exp, act = g["expected_tools"], g["actual_tools"]
    tool_hits = sum(1 for t in exp if t in act)
    arg_hits = sum(1 for k, v in g["expected_args"].items() if g["actual_args"].get(k) == v)
    extra = max(0, len(act) - len(exp))
    plan_hits = sum(1 for s in g["plan"] if s in g["executed"])
    return {
        "Task Completion": (1.0 if g["task_done"] else 0.0, "المهمة خلصت زي وصف النجاح" if g["task_done"] else "المهمة ما خلصتش"),
        "Step Efficiency": (ratio(len(exp), len(act)), f"{extra} خطوة زيادة" if extra else "من غير خطوات زيادة"),
        "Plan Quality": (ratio(plan_hits, len(g["plan"])), "الخطة غطت الخطوات اللازمة"),
        "Plan Adherence": (ratio(plan_hits, len(g["executed"])), "التنفيذ مشي على الخطة" if plan_hits == len(g["executed"]) else "التنفيذ خرج عن الخطة"),
        "Tool Correctness": (ratio(tool_hits, len(exp)), "الأدوات المتوقعة اتنادت"),
        "Argument Correctness": (ratio(arg_hits, len(g["expected_args"])), "المدخلات صح" if arg_hits == len(g["expected_args"]) else "مدخل غلط في أداة"),
        "Answer Correctness": (1.0 if g["answer_ok"] else 0.0, "الإجابة مطابقة للمتوقع" if g["answer_ok"] else "الإجابة غلط"),
    }


def main() -> None:
    print("=== وضع ديمو — محاكاة DeepEval، من غير مفتاح API ===")
    print(f"الفكرة: ٧ مقاييس على الإجابة والأفعال، عتبة النجاح {THRESHOLD:.0%}.\n")
    totals: dict[str, list[float]] = {}
    for golden in GOLDENS:
        print(f"سيناريو: {golden['name']}")
        for metric, (score, reason) in evaluate(golden).items():
            totals.setdefault(metric, []).append(score)
            mark = "ناجح" if score >= THRESHOLD else "فاشل"
            print(f"  {metric:22} {score:.0%}  [{mark}]  السبب: {reason}")
        print()
    print("المتوسطات على كل السيناريوهات:")
    for metric, scores in totals.items():
        print(f"  {metric:22} {sum(scores) / len(scores):.0%}")
    print("\nالدرس: درجة واقعة من غير سبب ملهاش قيمة — السبب هو اللي بيتصلح.")


if __name__ == "__main__":
    main()
