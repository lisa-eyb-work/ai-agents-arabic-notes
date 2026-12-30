#!/usr/bin/env python3
"""كورس ٨ — مثال ١: وكيل استرجاع بأدوات منفصلة (قلب مشروع الكورس).

الفكرة من موضوع «المشروع: وكيل استرجاع» (٥) و«الأدوات والوكيل والذاكرة» (٧):
الاسترجاع بيتفتح بتذكرة مش بفلوس — الفلوس بترجع بإيد إنسان. وفصل
الأدوات (تاريخ لوحده، حساب لوحده، تذكرة لوحدها) بيدي الوكيل حرية
القرار وبيخلي كل خطوة قابلة للتقييم لوحدها.

هنا «الوكيل» قواعد حتمية بدل LLM، بس الأدوات والعقد هما هما: تحقق من
العميل، تحقق إن العنصر اشتراه فعلًا، تحقق إن الشراء قبل ٣٠ يوم،
وبعدها تذكرة أو رفض بسبب واضح.

التشغيل (من جذر الريبو):
    python examples/course-08/01_refund_agent_tools.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

from datetime import date, timedelta

TODAY = date(2026, 12, 30)  # تاريخ ثابت عشان الديمو يطلع نفس النتيجة كل مرة

# --- الأدوات: كل أداة مسؤولة عن حاجة واحدة بس ---
PURCHASES = {
    "أحمد": [("جزمة جري", TODAY - timedelta(days=10), 1800)],
    "سارة": [("شنطة", TODAY - timedelta(days=45), 950)],
}
_tickets = 0


def tool_get_today() -> date:
    return TODAY


def tool_purchase_history(customer: str) -> list[tuple[str, date, int]]:
    return PURCHASES.get(customer, [])


def tool_create_ticket(customer: str, item: str, amount: int) -> str:
    global _tickets
    _tickets += 1
    return f"TKT-{_tickets:03d} ({customer} — {item} — {amount} جنيه، بانتظار اعتماد إنسان)"


# --- الوكيل: بيقرر ترتيب الأدوات، وبيسجل trace عشان التقييم بعد كده ---
def refund_agent(customer: str | None, item: str) -> dict:
    trace: list[str] = []
    if not customer:
        return {"answer": "محتاج اسمك الأول عشان أراجع مشترياتك.", "trace": trace}
    trace.append("purchase_history")
    history = tool_purchase_history(customer)
    match = next((p for p in history if p[0] == item), None)
    if match is None:
        return {"answer": f"«{item}» مش في مشتريات {customer}، فمفيش استرجاع.", "trace": trace}
    trace.append("get_today")
    age = (tool_get_today() - match[1]).days
    if age > 30:
        return {"answer": f"الشراء من {age} يوم، وسياسة الاسترجاع ٣٠ يوم — مرفوض.", "trace": trace}
    trace.append("create_ticket")
    ticket = tool_create_ticket(customer, item, match[2])
    return {"answer": f"اتفتحت تذكرة استرجاع {ticket}.", "trace": trace}


def main() -> None:
    print("=== وضع ديمو — وكيل استرجاع بقواعد، من غير مفتاح API ===")
    print("الفكرة: أدوات منفصلة + تذكرة مش فلوس + trace لكل قرار.\n")
    scenarios = [
        (None, "جزمة جري"),        # من غير اسم: يطلب الاسم، ما يناديش أي أداة
        ("أحمد", "جزمة جري"),      # حالة سليمة: تذكرة
        ("أحمد", "ساعة"),           # عنصر ما اشتراهوش: رفض من غير أداة تاريخ
        ("سارة", "شنطة"),          # عدى ٣٠ يوم: رفض بسبب
        ("خالد", "جزمة جري"),      # عميل مش موجود
    ]
    for customer, item in scenarios:
        result = refund_agent(customer, item)
        print(f"طلب: عميل={customer or '—'} عنصر={item}")
        print(f"  الأدوات: {result['trace'] or 'لا شيء'}")
        print(f"  الرد: {result['answer']}\n")
    print("الدرس: الـ trace ده هو اللي المقاييس السبعة في المثال الجاي بتقيّمه.")


if __name__ == "__main__":
    main()
