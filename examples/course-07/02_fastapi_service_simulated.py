#!/usr/bin/env python3
"""كورس ٧ — مثال ٢: من سكربت لخدمة FastAPI (بمحاكاة).

الفكرة من موضوع «مشاريع وأتمتة وFastAPI» (١٢) و«LLM APIs وFastAPI» (٢٢):
الوكيل في الإنتاج مش سكربت بيشتغل مرة، هو خدمة HTTP: routes، تحقق من
المدخلات (validation)، وأكواد حالة صح (200 / 404 / 422).

المثال ده بيحاكي نفس العقد من غير ما يثبّت FastAPI: راوتر صغير بـ
decorators زي FastAPI بالظبط في الشكل، و«الموديل» رد ديمو ثابت.
لما تنقل لFastAPI الحقيقي، اللي هيتغير هو الاستيراد بس — شكل الكود ثابت.

التشغيل (من جذر الريبو):
    python examples/course-07/02_fastapi_service_simulated.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

import json
import re

# --- راوتر محاكاة: نفس فكرة @app.get / @app.post في FastAPI ---
ROUTES: list[tuple[str, re.Pattern, object]] = []


def route(method: str, path: str):
    pattern = re.compile("^" + re.sub(r"\{(\w+)\}", r"(?P<\1>[^/]+)", path) + "$")

    def decorator(func):
        ROUTES.append((method, pattern, func))
        return func

    return decorator


def handle(method: str, path: str, body: dict | None = None) -> tuple[int, dict]:
    """يوزّع الطلب على الـ handler المناسب ويرجع (status, json)."""
    for route_method, pattern, func in ROUTES:
        match = pattern.match(path)
        if match and route_method == method:
            return func(body=body or {}, **match.groupdict())
    return 404, {"detail": "Not Found"}


# --- الخدمة نفسها: وكيل رد على أسئلة منتج (رد ديمو بدل LLM) ---
KNOWLEDGE = {"الشحن": "الشحن من ٢ لـ ٤ أيام عمل.", "الاسترجاع": "الاسترجاع خلال ١٤ يوم."}


@route("GET", "/health")
def health(body: dict) -> tuple[int, dict]:
    return 200, {"status": "ok", "mode": "demo"}


@route("POST", "/ask")
def ask(body: dict) -> tuple[int, dict]:
    question = body.get("question")
    # الـ validation اللي FastAPI + Pydantic بيعملوه تلقائيًا: 422 لو المدخل ناقص
    if not isinstance(question, str) or not question.strip():
        return 422, {"detail": "حقل question مطلوب ولازم يكون نص مش فاضي"}
    for topic, answer in KNOWLEDGE.items():
        if topic in question:
            return 200, {"answer": answer, "source": topic}
    return 200, {"answer": "مش موجودة في قاعدة المعرفة.", "source": None}


@route("GET", "/orders/{order_id}")
def order_status(body: dict, order_id: str) -> tuple[int, dict]:
    orders = {"1001": "اتشحن", "1002": "بيتجهز"}
    if order_id not in orders:
        return 404, {"detail": f"الأوردر {order_id} مش موجود"}
    return 200, {"order_id": order_id, "status": orders[order_id]}


def main() -> None:
    print("=== وضع ديمو — محاكاة FastAPI من غير تثبيت ولا مفتاح ===")
    print("الفكرة: الخدمة عقد واضح — routes + validation + أكواد حالة.\n")
    requests = [
        ("GET", "/health", None),
        ("POST", "/ask", {"question": "الشحن بياخد قد إيه؟"}),
        ("POST", "/ask", {"question": "عندكم فروع في أسوان؟"}),
        ("POST", "/ask", {}),                       # مدخل ناقص → 422
        ("GET", "/orders/1001", None),
        ("GET", "/orders/9999", None),              # مش موجود → 404
        ("DELETE", "/ask", None),                   # method غلط → 404
    ]
    for method, path, body in requests:
        status, payload = handle(method, path, body)
        print(f"{method:6} {path:16} → {status}  {json.dumps(payload, ensure_ascii=False)}")
    print("\nالدرس: جرّب العقد ده الأول بمحاكاة، وبعدين انقله FastAPI زي ما هو.")


if __name__ == "__main__":
    main()
