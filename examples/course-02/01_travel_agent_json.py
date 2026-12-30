#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠١ — أول وكيل: Travel Agent بيطلّع JSON منظم (فيديو ٦ من كورس ٢)
من إعداد أحمد عبدالله

الفكرة من الفيديو: أول وكيل في السلسلة وكيل تخطيط وبحث (Planning /
Research) مش وكيل تنفيذ — بياخد وجهتك وميزانيتك ويرجّع خطة سفرة في
شكل JSON منظم. والدرس الأهم: عرّف شكل الـ output الأول، وبعدها ابني
الوكيل، واتحقق من الحقول قبل ما تستخدمها.

هنا الموديل متستبدل بمخطط ديمو حتمي (قواعد مقروءة) عشان المثال
يشتغل من غير مفتاح، لكن الهيكل هو نفسه: instructions بتعرّف الدور
وشكل المخرج، ودالة تحقق بترفض أي خطة ناقصة أو بره الميزانية.

التشغيل: python examples/course-02/01_travel_agent_json.py
"""

import json

# الـ instructions: الدور + حدوده + شكل المخرج بالظبط
INSTRUCTIONS = """
إنت Travel Agent للتخطيط والبحث بس: بتقترح خطة، ومش بتحجز ولا بتدفع.
المخرج JSON فيه: destination, days, budget_egp, total_egp, itinerary
وكل يوم في itinerary فيه: day, activity, estimated_cost_egp.
المجموع لازم ما يعدّيش الميزانية.
"""

# أسعار ديمو ثابتة (في الحقيقي دي كانت هتيجي من أداة بحث — فيديو ٧)
DAILY_COSTS = {"أسوان": 900, "الأقصر": 850, "دهب": 1100, "الإسكندرية": 700}
ACTIVITIES = {
    "أسوان": ["معبد فيلة وجزيرة النباتات", "القرية النوبية", "السد العالي ومتحف النوبة"],
    "الأقصر": ["معبد الكرنك", "وادي الملوك", "معبد حتشبسوت"],
    "دهب": ["البلو هول", "محمية أبو جالوم", "لاجونا"],
    "الإسكندرية": ["قلعة قايتباي", "مكتبة الإسكندرية", "المنتزه"],
}


def plan_trip(destination: str, days: int, budget_egp: int) -> dict:
    """محاكاة الموديل: بيبني خطة من القواعد بدل التوليد."""
    if destination not in DAILY_COSTS:
        raise ValueError(f"وجهة مش مدعومة في الديمو: {destination}")
    daily = DAILY_COSTS[destination]
    itinerary = []
    for day in range(1, days + 1):
        activity = ACTIVITIES[destination][(day - 1) % len(ACTIVITIES[destination])]
        itinerary.append({
            "day": day,
            "activity": activity,
            "estimated_cost_egp": daily,
        })
    return {
        "destination": destination,
        "days": days,
        "budget_egp": budget_egp,
        "total_egp": daily * days,
        "itinerary": itinerary,
    }


def validate_plan(plan: dict) -> list[str]:
    """التحقق من الـ output قبل الاستخدام — مكوّن أساسي من السبعة."""
    errors = []
    for field in ("destination", "days", "budget_egp", "total_egp", "itinerary"):
        if field not in plan:
            errors.append(f"حقل ناقص: {field}")
    if errors:
        return errors
    if len(plan["itinerary"]) != plan["days"]:
        errors.append("عدد أيام الخطة مش قد عدد الأيام المطلوب")
    summed = sum(d["estimated_cost_egp"] for d in plan["itinerary"])
    if summed != plan["total_egp"]:
        errors.append(f"المجموع المعلن {plan['total_egp']} مش قد مجموع الأيام {summed}")
    if plan["total_egp"] > plan["budget_egp"]:
        errors.append(f"الخطة عدّت الميزانية: {plan['total_egp']} > {plan['budget_egp']}")
    return errors


def run(destination: str, days: int, budget_egp: int) -> None:
    print(f"\nطلب: {destination}، {days} أيام، ميزانية {budget_egp} جنيه")
    plan = plan_trip(destination, days, budget_egp)
    print(json.dumps(plan, ensure_ascii=False, indent=2))
    errors = validate_plan(plan)
    if errors:
        print("التحقق رفض الخطة:")
        for error in errors:
            print(f"  - {error}")
    else:
        print("التحقق: الخطة سليمة وجوه الميزانية ✓")


def main() -> None:
    print("[وضع ديمو — مخطط بقواعد بدل موديل، من غير مفتاح API]")
    print("الـ instructions اللي بتعرّف الوكيل وشكل مخرجه:")
    print(INSTRUCTIONS.strip())

    run("أسوان", days=3, budget_egp=4000)      # خطة سليمة
    run("دهب", days=5, budget_egp=3000)        # هتعدي الميزانية والتحقق هيرفضها

    print("\nالخلاصة: الديزاين قبل الكود — دور واضح، شكل output معرّف،")
    print("وتحقق بيوقف أي نتيجة غلط قبل ما توصل للمستخدم.")


if __name__ == "__main__":
    main()
