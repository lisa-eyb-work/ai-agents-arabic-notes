#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٢ — إضافة أدوات للوكيل وحلقة التنفيذ (فيديو ٧ من كورس ٢)
من إعداد أحمد عبدالله

الفكرة من الفيديو: الوكيل من غير أدوات بيجاوب من ذاكرة الموديل
القديمة. لما تضيف أداة، الوكيل بيقرر لوحده امتى يستخدمها — بس بشرط
جوهري: الأدوات لازم تبقى مذكورة في الـ instructions، لأن أداة مش
معرّفة هناك = أداة مش مستخدمة.

هنا محاكاة stdlib لحلقة الوكيل: «الموديل» سيناريو ديمو بيختار الأداة
اللي بعدها، والأدوات نفسها حقيقية وبتنفّذ فعلًا على بيانات ديمو.
فيه حد أقصى للخطوات (تحكم ومنطق)، وخطأ الأداة بيرجع كنص ERROR
للوكيل يتعامل معاه بدل ما البرنامج يقع (استرجاع من الأخطاء).

التشغيل: python examples/course-02/02_agent_tools_loop.py
"""

# الـ instructions بتسمّي الأدوات صراحة — ده شرط استخدامها
INSTRUCTIONS = """
إنت Travel Agent. عندك أداتين:
- get_weather(city): حالة الجو المتوقعة في مدينة.
- get_hotel_price(city, nights): سعر إقامة تقريبي لعدد ليالي.
استخدم الأدوات لأي رقم أو معلومة بتتغير، وما تخمّنش من عندك.
"""

WEATHER = {"أسوان": "مشمس ٣٤ درجة", "دهب": "رياح خفيفة ٢٩ درجة"}
HOTEL_NIGHT = {"أسوان": 1200, "دهب": 1500}


def get_weather(city: str) -> str:
    if city not in WEATHER:
        raise KeyError(f"مفيش بيانات جو لـ {city}")
    return WEATHER[city]


def get_hotel_price(city: str, nights: int) -> str:
    if city not in HOTEL_NIGHT:
        raise KeyError(f"مفيش أسعار فنادق لـ {city}")
    return f"{HOTEL_NIGHT[city] * nights} جنيه لـ {nights} ليالي في {city}"


TOOLS = {"get_weather": get_weather, "get_hotel_price": get_hotel_price}


def run_tool(name: str, **kwargs) -> str:
    """تنفيذ الأداة: الخطأ بيرجع كنتيجة للوكيل، مش استثناء يوقف الكل."""
    try:
        return TOOLS[name](**kwargs)
    except Exception as exc:  # noqa: BLE001 — مقصود: الوكيل يشوف الخطأ ويتصرف
        return f"ERROR: {exc}"


def demo_model_decisions(question: str) -> list[tuple[str, dict]]:
    """محاكاة قرارات الموديل: في الحقيقي الموديل هو اللي بيختار الأداة
    ووسائطها من الـ instructions ووصف كل أداة."""
    if "أسوان" in question:
        return [("get_weather", {"city": "أسوان"}),
                ("get_hotel_price", {"city": "أسوان", "nights": 3})]
    if "الغردقة" in question:  # مدينة مش في البيانات: هنشوف معالجة الخطأ
        return [("get_weather", {"city": "الغردقة"})]
    return []


def run_agent(question: str, max_steps: int = 5) -> None:
    print(f"\nسؤال المستخدم: {question}")
    observations = []
    for step, (tool, args) in enumerate(demo_model_decisions(question), start=1):
        if step > max_steps:  # حد الخطوات: الوكيل ما يلفش للأبد
            print("  وصلنا لحد الخطوات الأقصى، وقفنا.")
            break
        result = run_tool(tool, **args)
        print(f"  خطوة {step}: الوكيل نادى {tool}({args}) ← {result}")
        observations.append(result)

    if not observations:
        print("  الوكيل: مش محتاج أدوات للسؤال ده، هجاوب مباشرة.")
    elif any(o.startswith("ERROR") for o in observations):
        print("  الوكيل: البيانات دي مش متاحة عندي دلوقتي، "
              "جرّب مدينة تانية أو اسألني عن أسوان ودهب.")
    else:
        print(f"  الوكيل: الجو {observations[0]}، والإقامة {observations[1]}.")


def main() -> None:
    print("[وضع ديمو — قرارات موديل محاكاة، والأدوات بتنفّذ فعليًا]")
    print("الـ instructions:")
    print(INSTRUCTIONS.strip())

    run_agent("رايح أسوان ٣ ليالي، الجو والإقامة أخبارهم إيه؟")
    run_agent("الجو في الغردقة عامل إيه؟")     # أداة هتغلط والوكيل هيتعامل
    run_agent("يعني إيه وكيل ذكاء اصطناعي؟")  # من غير أدوات

    print("\nالخلاصة: أدوات معرّفة في الـ instructions + حلقة بحد خطوات +")
    print("خطأ بيرجع للوكيل كنتيجة يتصرف على أساسها، مش كراش.")


if __name__ == "__main__":
    main()
