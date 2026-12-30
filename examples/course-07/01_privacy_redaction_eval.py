#!/usr/bin/env python3
"""كورس ٧ — مثال ١: الخصوصية والتقييم قبل ما الوكيل يرد.

الفكرة من موضوع «التقييم والمسؤولية والخصوصية» (١١) و«الأخلاق والنشر» (٢٥):
النظام المسؤول مش بيبعت بيانات العميل الحساسة للموديل أصلًا، وبيقيس
جودة الحماية دي بأرقام (precision / recall) مش بانطباع.

هنا بنعمل طبقة تنقيح (redaction) بقواعد regex للإيميل والموبايل المصري
ورقم الكارت، وبعدين بنقيّمها على حالات معلّمة: كام حاجة حساسة مسكناها،
وكام حاجة بريئة غلطنا فيها. ده نفس منطق أي eval: حالات + مقياس + عتبة.

التشغيل (من جذر الريبو):
    python examples/course-07/01_privacy_redaction_eval.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

import re

# قواعد التنقيح: كل قاعدة ليها اسم وبديل آمن بيتحط مكان البيانات.
RULES = [
    ("email", re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+"), "[EMAIL]"),
    ("card", re.compile(r"\b\d(?:[ -]?\d){12,15}\b"), "[CARD]"),
    ("phone_eg", re.compile(r"\b01[0125]\d{8}\b"), "[PHONE]"),
]


def redact(text: str) -> tuple[str, list[str]]:
    """ينقّح النص ويرجع (النص الآمن، أنواع البيانات اللي اتمسكت)."""
    found: list[str] = []
    for name, pattern, replacement in RULES:
        text, count = pattern.subn(replacement, text)
        found.extend([name] * count)
    return text, found


# حالات التقييم: (النص، الأنواع الحساسة المتوقعة فعلًا)
CASES = [
    ("كلمني على 01012345678 أو ابعتلي على ahmed@example.com", ["phone_eg", "email"]),
    ("رقم الكارت 4111 1111 1111 1111 وخلاص", ["card"]),
    ("عايز أطلب جزمة مقاس 42 لون أسود", []),  # مفيش حاجة حساسة — ماينفعش نمسك حاجة
    ("الموبايل 01198765432 والطلب رقم 12345", ["phone_eg"]),
    ("الإيميل بتاعي sara@test.org والموبايل 01555555555", ["email", "phone_eg"]),
]


def main() -> None:
    print("=== وضع ديمو — من غير مفتاح API ===")
    print("الفكرة: الخصوصية طبقة قبل الموديل، وجودتها بتتقاس بأرقام.\n")

    true_pos = false_pos = false_neg = 0
    for text, expected in CASES:
        safe, found = redact(text)
        # مقارنة كمجموعات بعدّ التكرارات
        for kind in set(expected + found):
            e, f = expected.count(kind), found.count(kind)
            true_pos += min(e, f)
            false_pos += max(0, f - e)
            false_neg += max(0, e - f)
        print(f"قبل: {text}")
        print(f"بعد: {safe}   ← اتمسك: {found or 'لا شيء'}\n")

    precision = true_pos / (true_pos + false_pos) if true_pos + false_pos else 1.0
    recall = true_pos / (true_pos + false_neg) if true_pos + false_neg else 1.0
    print(f"Precision (اللي مسكناه كان حساس فعلًا): {precision:.0%}")
    print(f"Recall    (الحساس اللي مسكناه من الكل): {recall:.0%}")
    print("\nالدرس: لو الـ recall نزل عن عتبة الفريق (مثلًا ٩٥٪)، النشر يقف —")
    print("ده معنى «التقييم» في الكورس: رقم وعتبة وقرار، مش إحساس عام.")


if __name__ == "__main__":
    main()
