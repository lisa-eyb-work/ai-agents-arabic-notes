#!/usr/bin/env python3
"""كورس ١٠ — مثال ٣: حسابات البيزنس — هدف شهري من غير عجلة فرقعة.

الفكرة من موضوع «حسابات البيزنس» (١٦) و«التسعير وخطة ٧ أيام» (١٩)
و«المنتجة ١٢ مرحلة» (٢١): الدخل المستقر بييجي من اشتراكات متكررة لعدد
عملاء محدود بسعر صح، مش من مشاريع جديدة كل شهر (hamster wheel).
الحسبة: عملاء × اشتراك = إيراد متكرر، ولازم تحسب التسرب (churn) وقيمة
العميل على عمره (LTV) وطاقتك الاستيعابية قبل ما تعد بأي رقم.

التشغيل (من جذر الريبو):
    python examples/course-10/03_business_math.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
الأرقام أمثلة توضيحية من منطق الكورس، مش وعود دخل.
"""

from __future__ import annotations


def scenario(clients: int, retainer: int, setup: int, churn: float, hours_per_client: float) -> dict:
    mrr = clients * retainer
    lifetime_months = 1 / churn if churn else 0
    ltv = setup + retainer * lifetime_months
    return {
        "mrr": mrr,
        "ltv": ltv,
        "lifetime": lifetime_months,
        "hours": clients * hours_per_client,
        "new_needed": clients * churn,  # عملاء جداد شهريًا لتعويض التسرب بس
    }


def main() -> None:
    print("=== وضع ديمو — حسابات بيزنس، من غير مفتاح ===")
    print("الفكرة: اشتراكات متكررة × عملاء قليلين بسعر قيمة = دخل مستقر.\n")

    target = 30_000
    print(f"هدف الكورس الشهري: {target:,}$ — بيتحقق إزاي؟")
    for retainer in (500, 1_500, 3_000):
        print(f"  اشتراك {retainer:,}$ ← محتاج {target // retainer} عميل بس")
    print()

    s = scenario(clients=10, retainer=3_000, setup=5_000, churn=0.05, hours_per_client=4)
    print("سيناريو: ١٠ عملاء × ٣٠٠٠$ اشتراك + ٥٠٠٠$ إعداد، تسرب ٥٪ شهريًا")
    print(f"  إيراد متكرر شهري (MRR): {s['mrr']:,}$")
    print(f"  عمر العميل المتوقع: {s['lifetime']:.0f} شهر ← قيمة العميل (LTV): {s['ltv']:,.0f}$")
    print(f"  تعويض التسرب: {s['new_needed']:.1f} عميل جديد/شهر عشان تفضل ثابت")
    print(f"  عبء التشغيل: {s['hours']:.0f} ساعة/شهر لو الخدمة منتجة (productised)\n")

    print("قارن بعجلة الفرقعة: مشاريع مرة واحدة من غير اشتراك =")
    print("تبدأ من صفر كل شهر، وطاقتك هي السقف. الاشتراك بيحوّل الشغل لأصل.")
    print("\nالدرس: منتج الخدمة في مراحل ثابتة، وسعّر على القيمة،")
    print("واحسب churn وLTV قبل ما تحسب الإيراد.")


if __name__ == "__main__":
    main()
