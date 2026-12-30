#!/usr/bin/env python3
"""كورس ٩ — مثال ١: سيشن في Redis بمحاكاة (login / logout / middleware).

الفكرة من موضوع «تسجيل الدخول والسيشن» (٣) و«Redis والسيشن والحماية» (٤):
بعد تسجيل الدخول، السيشن بتتخزن في Redis بمفتاح session:<id> وTTL،
والكوكي شايلة الـ id بس. الـ auth middleware بيقرأ السيشن من Redis في
كل طلب، وتسجيل الخروج بيمسح المفتاح فالكوكي تبقى بلا قيمة فورًا.

هنا Redis محاكاة بكلاس صغير بنفس العمليات (SETEX / GET / DEL) وساعة
وهمية عشان تشوف انتهاء الـ TTL من غير ما تستنى.

التشغيل (من جذر الريبو):
    python examples/course-09/01_redis_session_simulated.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

import json
import secrets


class FakeRedis:
    """محاكاة Redis: تخزين بمفتاح وقيمة ووقت انتهاء (TTL)."""

    def __init__(self) -> None:
        self.store: dict[str, tuple[str, float]] = {}
        self.now = 0.0  # ساعة وهمية بالثواني

    def setex(self, key: str, ttl_seconds: int, value: str) -> None:
        self.store[key] = (value, self.now + ttl_seconds)

    def get(self, key: str) -> str | None:
        item = self.store.get(key)
        if item is None or item[1] <= self.now:  # انتهى الـ TTL = مش موجود
            self.store.pop(key, None)
            return None
        return item[0]

    def delete(self, key: str) -> None:
        self.store.pop(key, None)


redis = FakeRedis()
SESSION_TTL = 7 * 24 * 3600  # أسبوع، زي ما الكورس بيظبطها


def login(user: dict) -> str:
    """تسجيل الدخول: سيشن جديدة في Redis، والكوكي شايلة الـ id بس."""
    session_id = secrets.token_hex(8)
    redis.setex(f"session:{session_id}", SESSION_TTL, json.dumps(user, ensure_ascii=False))
    return session_id


def auth_middleware(session_id: str | None) -> tuple[int, dict]:
    """الـ middleware اللي في الـ gateway: مفيش سيشن = 401."""
    raw = redis.get(f"session:{session_id}") if session_id else None
    if raw is None:
        return 401, {"error": "مش مسجل دخول"}
    return 200, {"user": json.loads(raw)}  # ده رد /api/me


def logout(session_id: str) -> None:
    redis.delete(f"session:{session_id}")


def main() -> None:
    print("=== وضع ديمو — محاكاة Redis، من غير خادم ولا مفتاح ===")
    print("الفكرة: السيشن في Redis بـ TTL، والكوكي مجرد مفتاح.\n")

    sid = login({"id": "u1", "name": "أحمد", "email": "ahmed@example.com"})
    print(f"١. تسجيل دخول → كوكي session={sid}")
    print(f"٢. GET /api/me بالكوكي → {auth_middleware(sid)}")
    print(f"٣. GET /api/me من غير كوكي → {auth_middleware(None)}")

    redis.now += SESSION_TTL + 1  # عدّى أسبوع
    print(f"٤. بعد انتهاء الـ TTL → {auth_middleware(sid)}")

    sid2 = login({"id": "u1", "name": "أحمد", "email": "ahmed@example.com"})
    logout(sid2)
    print(f"٥. تسجيل خروج ثم طلب بنفس الكوكي → {auth_middleware(sid2)}")
    print("\nالدرس: مسح مفتاح واحد في Redis بيقفل الجلسة فورًا على كل الأجهزة.")


if __name__ == "__main__":
    main()
