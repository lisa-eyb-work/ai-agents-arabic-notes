#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٢ — API client بمحاكاة: endpoints وأكواد حالة ومفتاح
(مواضيع ٠٩ و١٠ من كورس ٣)
من إعداد أحمد عبدالله

الفكرة من الكورس بتشبيه المطعم: المنيو هي الـ documentation، الويتر
هو الـ API request، المطبخ هو السيرفر، والطبق اللي بيوصلك هو
الـ response. وكل عملية ليها endpoint (عنوان فريد)، ولو طلبت عنوان
مش موجود تاخد 404 — وده معناه «راجع اسم العنوان» مش «السيرفر وقع».
والمفتاح بيتبعت مع كل طلب عشان الخدمة تعرف مين بيطلب وتحسب على مين.

هنا سيرفر وهمي في الذاكرة بنفس قواعد الكورس (مثال Cat Facts:
‎/fact و/facts)، وعميل بيبعت طلبات وبيتعامل مع 200 و401 و404،
وبعدين حساب تكلفة توكنز زي فصل التكلفة.

التشغيل: python examples/course-03/02_api_client_mock.py
"""

import json

FACTS = [
    "القطط بتنام حوالي ٧٠٪ من عمرها.",
    "القطة عندها ٣٢ عضلة في كل ودن.",
    "أقدم قطة أليفة معروفة عمرها حوالي ٩٥٠٠ سنة.",
]
VALID_KEY = "demo-key-123"  # مفتاح ديمو للتوضيح، مش سر حقيقي


def mock_server(method: str, path: str, headers: dict) -> tuple[int, dict]:
    """محاكاة السيرفر (المطبخ): بيرد بكود حالة وجسم JSON."""
    # المصادقة الأول: من غير مفتاح صح مفيش خدمة
    if headers.get("Authorization") != f"Bearer {VALID_KEY}":
        return 401, {"error": "مفتاح API ناقص أو غلط"}
    if method == "GET" and path == "/fact":
        return 200, {"fact": FACTS[0]}
    if method == "GET" and path == "/facts":
        return 200, {"facts": FACTS}
    # أي عنوان تاني مش في المنيو
    return 404, {"error": f"الـ endpoint {path} مش موجود — راجع الـ docs"}


def api_get(path: str, api_key: str | None) -> None:
    """العميل (الكاستمر): بيبني الطلب وبيقرأ كود الحالة قبل الجسم."""
    headers = {"Authorization": f"Bearer {api_key}"} if api_key else {}
    status, body = mock_server("GET", path, headers)
    print(f"\nGET {path}  (مفتاح: {'موجود' if api_key else 'مش موجود'})")
    print(f"  كود الحالة: {status}")
    print(f"  الجسم: {json.dumps(body, ensure_ascii=False)}")
    if status == 200:
        print("  ← نجح: استخدم البيانات")
    elif status == 401:
        print("  ← مشكلة مصادقة: راجع المفتاح، مش العنوان")
    elif status == 404:
        print("  ← العنوان مش في المنيو: راجع اسم الـ endpoint في الـ docs")


def main() -> None:
    print("[وضع ديمو — سيرفر وهمي في الذاكرة، من غير شبكة ولا مفتاح حقيقي]")

    api_get("/fact", VALID_KEY)     # 200: endpoint موجود ومفتاح صح
    api_get("/facts", VALID_KEY)    # 200: endpoint تاني لنفس الخدمة
    api_get("/fact", None)          # 401: من غير مفتاح
    api_get("/search-two", VALID_KEY)  # 404: عنوان مش موجود أصلًا

    # من فصل التكلفة: الـ API بيتحاسب بالتوكن، مش اشتراك ثابت
    print("\n=== تكلفة الـ API بالتوكن (أرقام الكورس وقت التسجيل، بتتغير) ===")
    input_tokens, output_tokens = 10_000, 2_000
    price_in, price_out = 2.0, 10.0  # دولار لكل مليون توكن، زي ما اتقال في الفيديو
    cost = input_tokens / 1e6 * price_in + output_tokens / 1e6 * price_out
    print(f"طلب فيه {input_tokens} توكن دخل و{output_tokens} توكن خرج")
    print(f"التكلفة = ${cost:.4f} — وبتزيد مع كل زائر وكل رسالة،")
    print("عشان كده اشتراك الواجهة الشخصي ما بيغطيش استخدام موقعك.")

    print("\nالخلاصة: اقرأ المنيو (docs)، اطلب من الـ endpoint الصح،")
    print("ابعت المفتاح مع كل طلب، واقرأ كود الحالة قبل ما تصدق الجسم.")


if __name__ == "__main__":
    main()
