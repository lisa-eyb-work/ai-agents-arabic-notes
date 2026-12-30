#!/usr/bin/env python3
"""كورس ١٠ — مثال ٢: Speed-to-Lead — الرد في ثواني من الفورم.

الفكرة من موضوع «Speed-to-Lead» (١٢): lead بيسيب بياناته في فورم، وكل
دقيقة تأخير بتقلل فرصة إنه يرد ويحجز. النظام: إشعار فوري من الفورم،
اتصال/رسالة في ثواني، أسئلة تأهيل، وحجز موعد — بدل ما حد يفتكر يكلمه
بعد ساعات.

المحاكاة: خط أنابيب lead بمراحل وتوقيتات، ونموذج بسيط لاحتمالية الرد
حسب زمن الاستجابة، ومقارنة «وكيل فوري» مقابل «متابعة يدوية بعد ٣ ساعات»
على نفس عدد الـ leads عشان تشوف الفرق بالأرقام.

التشغيل (من جذر الريبو):
    python examples/course-10/02_speed_to_lead.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
نسب الاحتمالية نموذج توضيحي للفكرة، مش إحصائية سوق.
"""

from __future__ import annotations

import math


def reply_probability(delay_minutes: float) -> float:
    """نموذج اضمحلال توضيحي: الرد السريع بيكسب، والتأخير بيقتل الفرصة."""
    return 0.85 * math.exp(-delay_minutes / 45) + 0.05


def pipeline(lead: dict, delay_minutes: float) -> list[str]:
    """مراحل النظام زي الكورس: فورم ← تواصل ← تأهيل ← حجز."""
    steps = [
        f"فورم وصل: {lead['name']} ({lead['service']})",
        f"تواصل بعد {delay_minutes:g} دقيقة من رقم محلي",
        "أسئلة تأهيل: الخدمة، التوقيت، الميزانية",
    ]
    if reply_probability(delay_minutes) >= 0.5:
        steps.append("حجز موعد في التقويم + تأكيد للعميل")
    else:
        steps.append("مفيش رد — دخل متابعة لاحقة (غالبًا ضاع)")
    return steps


def main() -> None:
    print("=== وضع ديمو — محاكاة Speed-to-Lead، من غير مفتاح ===")
    print("الفكرة: السرعة نفسها هي المنتج — ثواني بدل ساعات.\n")

    lead = {"name": "عميل تجريبي", "service": "استشارة"}
    for label, delay in [("وكيل فوري", 0.5), ("متابعة يدوية", 180)]:
        print(f"— {label} (تأخير {delay:g} دقيقة، احتمال رد {reply_probability(delay):.0%}):")
        for step in pipeline(lead, delay):
            print(f"   • {step}")
        print()

    leads = 100
    fast = leads * reply_probability(0.5)
    slow = leads * reply_probability(180)
    print(f"على {leads} lead شهريًا: فوري ≈ {fast:.0f} رد، يدوي متأخر ≈ {slow:.0f} رد.")
    print(f"الفرق ≈ {fast - slow:.0f} فرصة حجز زيادة من نفس الإعلانات.")
    print("\nالدرس: بتبيع «الرد في أقل من ٥ دقايق وحجوزات أكتر»، مش «وكيل».")
    print("ونصيحة الكورس: رقم محلي للعميل بيزوّد نسبة الرد.")


if __name__ == "__main__":
    main()
