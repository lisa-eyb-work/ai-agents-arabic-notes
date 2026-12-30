#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠١ — JSON والـ nested JSON (موضوع ٠٨ من كورس ٣)
من إعداد أحمد عبدالله

الفكرة من الكورس: JSON في جوهره مفتاح وقيمة جوه أقواس معقوفة،
والقيمة ممكن تكون نص أو رقم أو boolean أو null أو array — وممكن
تكون JSON جوه JSON (nested)، وده شكل ردود الـ APIs الحقيقية.
كل التطبيقات بتتكلم JSON: n8n والموديلات وأي API، فاللي مش فاهمه
مش هيفهم اللي بيعدّي بين النود.

هنا بنقرأ حدث تقويم nested (مثال الكورس)، نمشي في طبقاته، نتحقق
من أنواعه، ونرجّع نبنيه ونطبعه JSON نضيف بالعربي.

التشغيل: python examples/course-03/01_json_nested.py
"""

import json

# نص JSON زي ما بييجي من API بالظبط: string مش dict لسه
RAW = """
{
  "event": {
    "title": "محاضرة برمجة",
    "starts_at": "2026-12-31T18:00:00+02:00",
    "duration_minutes": 120,
    "online": true,
    "location": null,
    "attendees": [
      {"name": "أحمد", "role": "محاضر"},
      {"name": "ندا", "role": "منظمة"}
    ],
    "reminders": [60, 15]
  }
}
"""


def describe(value) -> str:
    """نوع القيمة بلغة JSON، مش بلغة بايثون."""
    if value is None:
        return "null (قيمة فاضية مقصودة، مش صفر)"
    if isinstance(value, bool):
        return "boolean"
    if isinstance(value, (int, float)):
        return "number"
    if isinstance(value, str):
        return "string"
    if isinstance(value, list):
        return f"array ({len(value)} عنصر)"
    if isinstance(value, dict):
        return f"object ({len(value)} مفتاح)"
    return type(value).__name__


def main() -> None:
    print("[وضع ديمو — JSON محلي، من غير شبكة ولا مفتاح API]\n")

    data = json.loads(RAW)  # النص بقى dict بايثون
    event = data["event"]   # أول طبقة nested

    print("=== طبقات الـ JSON وأنواع قيمها ===")
    for key, value in event.items():
        print(f"  {key}: {describe(value)} = {value!r}")

    print("\n=== المشي جوه الـ nested ===")
    print(f"العنوان: {event['title']}")
    print(f"أول حاضر: {event['attendees'][0]['name']} "
          f"({event['attendees'][0]['role']})")
    print(f"المكان: {event['location']} ← null يعني «مش محدد»، مش خطأ")
    print(f"التذكيرات قبل الحدث بـ: {event['reminders']} دقيقة")

    # تعديل وبناء JSON جديد: كده البيانات بتعدّي بين نود ونود
    event["attendees"].append({"name": "بسمة", "role": "حاضرة"})
    event["location"] = "أونلاين"
    outgoing = json.dumps(data, ensure_ascii=False, indent=2)
    print("\n=== JSON بعد التعديل (ensure_ascii=False عشان العربي يفضل عربي) ===")
    print(outgoing)

    # JSON غلط لازم يتلقط برسالة مفهومة، مش يعدّي صامت
    print("\n=== JSON مكسور ===")
    try:
        json.loads('{"name": "أحمد",}')
    except json.JSONDecodeError as exc:
        print(f"  اتمسك: {exc.msg} عند حرف {exc.pos}")

    print("\nالخلاصة: object = مفاتيح وقيم، والقيمة ممكن تكون object تاني.")
    print("اقرأ الطبقات واحدة واحدة، واتأكد من النوع قبل ما تستخدم القيمة.")


if __name__ == "__main__":
    main()
