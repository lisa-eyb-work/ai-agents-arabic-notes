#!/usr/bin/env python3
"""كورس ١٠ — مثال ١: التسعير على القيمة مش على الوقت.

الفكرة من موضوع «بيع الأنظمة والتسعير» (١٥) و«الأخطاء والنيش والتسعير» (٧):
الغلط الشائع تسعّر على ساعات البناء. الصح: تسعّر على الفلوس اللي النظام
بيعملها أو بيوفّرها للعميل. مثال الكورس: موظف استقبال صوتي بيمنع
مكالمات فايتة بعد ساعات العمل — قيمته = مكالمات فايتة × قيمة المكالمة.

الحاسبة هنا بتقارن التسعيرين على نفس العميل، وبتوريك إزاي اختيار النيش
نفسه حسابي: قيمة الـ lead العالية هي اللي تخلي الصفقة تستاهل.

التشغيل (من جذر الريبو):
    python examples/course-10/01_value_pricing.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
الأرقام أمثلة توضيحية، راجع أسعار السوق قبل أي عرض حقيقي.
"""

from __future__ import annotations


def value_price(missed_calls: int, call_value: int, capture_rate: float, share: float) -> dict:
    """قيمة النظام شهريًا، وسعر مقترح كنسبة منها (مش من ساعاتك)."""
    monthly_value = missed_calls * call_value * capture_rate
    return {
        "monthly_value": monthly_value,
        "setup_fee": monthly_value * share * 3,      # إعداد ≈ ٣ شهور من حصتك
        "monthly_retainer": monthly_value * share,   # اشتراك شهري = حصتك من القيمة
        "payback_months": (monthly_value * share * 3) / monthly_value if monthly_value else 0,
    }


def main() -> None:
    print("=== وضع ديمو — حاسبة تسعير على القيمة، من غير مفتاح ===")
    print("الفكرة: سعّر على فلوس العميل اللي بتتولد، مش على ساعاتك.\n")

    # عميل الكورس: عيادة/مكتب بيخسر مكالمات بعد ساعات العمل
    missed, call_value = 60, 150  # ٦٠ مكالمة فايتة شهريًا × ١٥٠ دولار قيمة المكالمة
    result = value_price(missed, call_value, capture_rate=0.7, share=0.15)
    print(f"مكالمات فايتة: {missed}/شهر × قيمة {call_value}$ × التقاط ٧٠٪")
    print(f"  القيمة الشهرية للعميل: {result['monthly_value']:,.0f}$")
    print(f"  سعر الإعداد المقترح:   {result['setup_fee']:,.0f}$")
    print(f"  الاشتراك الشهري:       {result['monthly_retainer']:,.0f}$")
    print(f"  العميل يرجّع فلوسه في: {result['payback_months']:.1f} شهر\n")

    hours, hourly = 20, 50
    print(f"التسعير على الوقت: {hours} ساعة × {hourly}$ = {hours * hourly:,}$ مرة واحدة وخلاص.")
    print("الفرق ده هو اللي الكورس بيسميه بيع النتيجة مش الخدمة.\n")

    print("اختيار النيش حسابي — نفس النظام، قيمة lead مختلفة:")
    for niche, lead_value in [("مطعم صغير", 20), ("عيادة أسنان", 150), ("مكتب محاماة", 500)]:
        r = value_price(60, lead_value, 0.7, 0.15)
        print(f"  {niche:14} قيمة lead {lead_value:4}$ ← اشتراك شهري ممكن {r['monthly_retainer']:,.0f}$")
    print("\nالدرس: كل ما قيمة الـ lead تعلى، نفس الشغل يستاهل أضعاف.")


if __name__ == "__main__":
    main()
