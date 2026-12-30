#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٣ — workflow: trigger ونود وبيانات بتعدّي بينهم (موضوع ٠٦ من كورس ٣)
من إعداد أحمد عبدالله

الفكرة من الكورس: كل workflow بيبدأ بحاجة بتشغّله (trigger: مواعيد،
فورم، webhook، حدث)، وبعدها نود بتنفّذ على بيانات — action node
بتعمل حاجة، data node بتظبط البيانات، وشرط بيوجّه المسار. والدرس
الأهم: إنت بتشوف جدول على الشاشة، لكن الـ workflow مش بيشوف الشاشة؛
لازم البيانات تبقى واصلة له فعلًا، وبتعدّي من نود لنود كـ JSON.

هنا محاكاة stdlib لشكل n8n: فورم trigger بيستقبل طلبات، وكل طلب
item JSON بيعدّي على نود تحقق، نود تحويل، شرط أولوية، ونود فعل
أخيرة — وكل نود بتطبع اللي وصلها واللي طلع منها.

التشغيل: python examples/course-03/03_workflow_trigger_nodes.py
"""

import json

# بيانات الفورم اللي «وصلت» للـ trigger — في الحقيقي دي POST من صفحة فورم
FORM_SUBMISSIONS = [
    {"name": "سارة", "email": "sara@example.com", "budget": 8000, "message": "عايزة موقع لعيادة"},
    {"name": "كريم", "email": "karim@example.com", "budget": 1500, "message": "عايز لوجو"},
    {"name": "من غير إيميل", "email": "", "budget": 5000, "message": "استفسار"},
]


def node_validate(item: dict) -> dict | None:
    """Data node: تحقق — item ناقص بيقف هنا وما يكملش لباقي النود."""
    if not item.get("email"):
        print(f"    [تحقق] اترفض: مفيش إيميل ({item['name']})")
        return None
    print(f"    [تحقق] عدّى: {item['name']}")
    return item


def node_enrich(item: dict) -> dict:
    """Data node: بيضيف حقول محسوبة — البيانات بتكبر وهي ماشية."""
    item = dict(item)
    item["priority"] = "عالية" if item["budget"] >= 5000 else "عادية"
    item["source"] = "form-trigger"
    print(f"    [تحويل] أضفنا priority={item['priority']} وsource={item['source']}")
    return item


def node_action(item: dict) -> dict:
    """Action node: الفعل الأخير — هنا طباعة بدل إرسال إيميل حقيقي."""
    if item["priority"] == "عالية":
        action = f"تنبيه فوري للفريق + رد ترحيبي لـ {item['email']}"
    else:
        action = f"رد تلقائي عادي لـ {item['email']} ودخول قائمة المتابعة"
    print(f"    [فعل] {action}")
    return {**item, "action_taken": action}


# ترتيب النود = أسلاك الـ workflow
WORKFLOW = [node_validate, node_enrich, node_action]


def run_workflow(trigger_name: str, items: list[dict]) -> list[dict]:
    print(f"\n=== trigger اشتغل: {trigger_name} ({len(items)} item) ===")
    results = []
    for index, item in enumerate(items, start=1):
        print(f"  item {index}: {json.dumps(item, ensure_ascii=False)}")
        current: dict | None = item
        for node in WORKFLOW:
            if current is None:
                break  # item اترفض: باقي النود ما بتشتغلش عليه
            current = node(current)
        if current is not None:
            results.append(current)
    return results


def main() -> None:
    print("[وضع ديمو — محاكاة workflow بـ stdlib، من غير n8n ولا شبكة]")
    print("التريجرز اللي الكورس بيعددها: Schedule بمواعيد، Form،")
    print("Webhook بلينك بيتنادى من بره، وEmail/App event. هنا فورم.")

    results = run_workflow("form-trigger", FORM_SUBMISSIONS)

    print(f"\n=== مخرج الـ workflow النهائي ({len(results)} item كمل للآخر) ===")
    print(json.dumps(results, ensure_ascii=False, indent=2))

    print("\nالخلاصة: trigger بيشغّل، والبيانات JSON بتعدّي نود ورا نود،")
    print("وكل نود بتقرأ اللي قبلها كتبته فعلًا — مش اللي على الشاشة.")


if __name__ == "__main__":
    main()
