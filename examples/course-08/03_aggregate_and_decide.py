#!/usr/bin/env python3
"""كورس ٨ — مثال ٣: تجميع المقاييس وقرارات مبنية على الأرقام.

الفكرة من موضوع «تجميع المقاييس والقرارات» (١٠) و«حالات الفشل والتقييم» (٣):
الدرجات لوحدها ما بتعملش حاجة؛ القيمة في التجميع (متوسط + نسبة نجاح
لكل مقياس) وبعده قرار محدد: تعديل أداة، إعادة تعريف مقياس، نقل تحقق
لمكانه، أو تصليح prompt. وأهم درس: درجة واطية مش معناها الوكيل غلط —
ممكن المقياس نفسه هو الغلط ولازم يتراجع يدويًا الأول.

التشغيل (من جذر الريبو):
    python examples/course-08/03_aggregate_and_decide.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

# نتائج تشغيل تقييم كامل (محاكاة لأرقام شبه اللي في الكورس)
RESULTS = {
    "Task Completion": [1.0, 1.0, 0.9, 1.0, 0.85, 1.0, 0.4],
    "Step Efficiency": [1.0, 0.5, 1.0, 1.0, 0.5, 1.0, 1.0],
    "Plan Quality": [0.4, 0.3, 0.5, 0.4, 0.35, 0.45, 0.4],
    "Plan Adherence": [0.9, 0.85, 0.9, 0.95, 0.85, 0.9, 0.9],
    "Tool Correctness": [1.0] * 7,
    "Argument Correctness": [1.0, 1.0, 0.5, 1.0, 1.0, 1.0, 1.0],
    "Answer Correctness": [0.95, 0.9, 0.85, 0.9, 0.8, 0.95, 0.6],
}
THRESHOLD = 0.8


def decide(metric: str, avg: float, pass_rate: float) -> str:
    """قواعد قرار صريحة: كل نمط أرقام ليه إجراء، مش انطباع."""
    if metric == "Plan Quality" and avg < 0.5:
        return "راجع المقياس يدويًا الأول — في الكورس الوكيل كان صح والمقياس غلط"
    if metric == "Step Efficiency" and pass_rate < 0.8:
        return "عدّل أداة التاريخ: ما تتناداش إلا لو العنصر موجود فعلًا"
    if metric == "Argument Correctness" and pass_rate < 1.0:
        return "انقل التحقق من المدخلات لطبقة الأداة نفسها (validation)"
    if pass_rate == 1.0 and avg >= 0.85:
        return "سليم — سيبه وركّز على غيره"
    return "صلّح الـ prompt وراجع الحالات الفاشلة حالة حالة"


def main() -> None:
    print("=== وضع ديمو — تجميع وقرارات، من غير مفتاح API ===")
    print("الفكرة: أرقام مجمعة ← قرار محدد لكل مقياس.\n")
    print(f"{'المقياس':24} {'المتوسط':>8} {'نسبة النجاح':>12}  القرار")
    print("-" * 100)
    for metric, scores in RESULTS.items():
        avg = sum(scores) / len(scores)
        pass_rate = sum(1 for s in scores if s >= THRESHOLD) / len(scores)
        print(f"{metric:24} {avg:>7.0%} {pass_rate:>11.0%}  {decide(metric, avg, pass_rate)}")
    print("\nالدرس الأخير من الكورس: التقييم فرامل التحسين الذاتي —")
    print("من غيره أي «تحسين» ممكن يكون تدهور وانت مش شايف.")


if __name__ == "__main__":
    main()
