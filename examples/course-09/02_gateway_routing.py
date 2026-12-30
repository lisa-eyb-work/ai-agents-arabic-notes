#!/usr/bin/env python3
"""كورس ٩ — مثال ٢: الـ Gateway بيوزّع على الميكروسيرفس.

الفكرة من موضوع «نظرة على المشروع» (١) و«الهيكل والميكروسيرفس والgateway» (٢):
الواجهة بتكلم عنوان واحد بس (الـ gateway)، وهو بيوجّه كل مسار لخدمته
(auth / chat / agent)، وبيتحقق من السيشن قبل ما يعدّي الطلب، وبيمرر
هوية المستخدم للخدمة الداخلية في هيدر بدل ما كل خدمة تعيد التحقق.

المحاكاة هنا: جدول توجيه + خدمات وهمية بترجع ردود ثابتة، عشان تشوف
القرارات: توجيه صح، 401 من غير سيشن، 404 لمسار مش معروف، 502 لو
خدمة واقعة — والـ gateway ما بيوقعش الباقي معاه.

التشغيل (من جذر الريبو):
    python examples/course-09/02_gateway_routing.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

# جدول التوجيه: بادئة المسار ← الخدمة الداخلية وعنوانها
ROUTES = {
    "/api/auth": ("auth-service", "http://localhost:4001"),
    "/api/chat": ("chat-service", "http://localhost:4002"),
    "/api/agent": ("agent-service", "http://localhost:4003"),
}
PUBLIC = {"/api/auth/login", "/api/auth/callback"}  # مسارات من غير سيشن
DOWN = {"agent-service"}  # خدمة واقعة عشان نشوف 502


def gateway(method: str, path: str, session_user: str | None) -> tuple[int, str]:
    prefix = next((p for p in ROUTES if path.startswith(p)), None)
    if prefix is None:
        return 404, "مسار مش معروف عند الـ gateway"
    service, address = ROUTES[prefix]
    if path not in PUBLIC and not session_user:
        return 401, "مفيش سيشن — الطلب ما وصلش للخدمة أصلًا"
    if service in DOWN:
        return 502, f"{service} مش بترد — باقي الخدمات شغالة عادي"
    # الهوية بتتمرر في هيدر داخلي، الخدمة ما بتعيدش فحص الكوكي
    header = f"x-user-id: {session_user}" if session_user else "من غير هوية (مسار عام)"
    return 200, f"→ {service} ({address}{path[len(prefix):] or '/'}) [{header}]"


def main() -> None:
    print("=== وضع ديمو — محاكاة gateway، من غير خوادم ولا مفتاح ===")
    print("الفكرة: عنوان واحد للواجهة، توجيه + حماية + تمرير هوية.\n")
    requests = [
        ("GET", "/api/auth/login", None),          # عام: يعدي من غير سيشن
        ("GET", "/api/chat/list", "u1"),           # محمي وبسيشن: يعدي بهوية
        ("GET", "/api/chat/list", None),           # محمي من غير سيشن: 401
        ("POST", "/api/agent/run", "u1"),          # خدمة واقعة: 502 بس
        ("GET", "/api/payments", "u1"),            # مسار مش موجود: 404
        ("GET", "/api/auth/me", "u1"),
    ]
    for method, path, user in requests:
        status, detail = gateway(method, path, user)
        print(f"{method:4} {path:18} مستخدم={user or '—':3} → {status}  {detail}")
    print("\nالدرس: الحدود بين الخدمات هي الدرس — مين بيكلم مين وبأنهي هيدر.")


if __name__ == "__main__":
    main()
