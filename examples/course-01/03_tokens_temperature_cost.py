#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٣ — التوكنز والتكلفة وtemperature (الكوكب ١ من كورس ١)
من إعداد أحمد عبدالله

تلات أفكار من أول كوكب في الكورس:
١. التوكن مش كلمة بالظبط، والتقسيم بيختلف من موديل لموديل، ولازم
   تعدّ توكنز الدخل (prompt_tokens) والخرج (completion_tokens) منفصلين
   لأن سعرهم مختلف.
٢. التكلفة بتتحسب من الـ usage اللي راجع في الاستجابة.
٣. الموديل بيحسب احتمال لكل توكن جاي وبيختار واحد؛ temperature قريبة
   من صفر = اختيار الأكثر احتمالًا دايمًا (ثبات)، وكل ما تعلى يزيد
   التنويع والعشوائية.

هنا محاكاة stdlib: تقدير توكنز تقريبي، حاسبة تكلفة بأسعار افتراضية
(راجع صفحة أسعار المزوّد الحالية قبل أي حساب حقيقي)، وسحب عيّنات
من توزيع احتمالات بدرجات حرارة مختلفة بـ seed ثابت عشان النتيجة
تتكرر زي ما هي كل مرة.

التشغيل: python examples/course-01/03_tokens_temperature_cost.py
"""

import math
import random

# أسعار افتراضية للتوضيح بس (دولار لكل مليون توكن) — مش أسعار مزوّد حقيقي
PRICE_INPUT_PER_M = 0.20
PRICE_OUTPUT_PER_M = 0.80


def estimate_tokens(text: str) -> int:
    """تقدير تقريبي قبل الطلب: الكورس بيستخدم tiktoken لموديلات OpenAI،
    وهنا قاعدة إبهام: حوالي ٤ حروف للتوكن في الإنجليزي، والعربي أطول."""
    arabic_chars = sum(1 for ch in text if "\u0600" <= ch <= "\u06FF")
    other_chars = len(text) - arabic_chars
    return max(1, round(arabic_chars / 2 + other_chars / 4))


def cost(prompt_tokens: int, completion_tokens: int) -> float:
    return (prompt_tokens * PRICE_INPUT_PER_M
            + completion_tokens * PRICE_OUTPUT_PER_M) / 1_000_000


def sample_next_word(probabilities: dict[str, float], temperature: float,
                     rng: random.Random) -> str:
    """محاكاة اختيار التوكن الجاي: temperature بتعدّل حدّة التوزيع."""
    if temperature <= 0.01:  # صفر تقريبًا = الأكثر احتمالًا دايمًا
        return max(probabilities, key=probabilities.get)
    # رفع الاحتمالات لأس ١/temperature: حرارة قليلة تزوّد حدّة الفرق،
    # وحرارة عالية تسطّح التوزيع فالاختيارات تتنوّع
    weights = {w: p ** (1.0 / temperature) for w, p in probabilities.items()}
    total = sum(weights.values())
    roll = rng.random() * total
    cumulative = 0.0
    for word, weight in weights.items():
        cumulative += weight
        if roll <= cumulative:
            return word
    return next(iter(weights))


def main() -> None:
    print("[وضع ديمو — محاكاة stdlib، من غير موديل ولا مفتاح API]\n")

    # ١+٢) التوكنز والتكلفة
    prompt = "اشرح لي يعني إيه RAG في سطرين وبمثال من شركة صغيرة."
    reply = "RAG يعني الموديل يجاوب من مستنداتك: بيسترجع الجزء المفيد الأول وبعدين يولّد الإجابة منه."
    p_tokens, c_tokens = estimate_tokens(prompt), estimate_tokens(reply)
    print("=== التوكنز والتكلفة (تقدير قبل الطلب) ===")
    print(f"الـ prompt: {prompt}")
    print(f"  prompt_tokens ≈ {p_tokens}")
    print(f"الرد المتوقع: {reply}")
    print(f"  completion_tokens ≈ {c_tokens}")
    print(f"التكلفة التقديرية: ${cost(p_tokens, c_tokens):.6f} "
          f"(دخل ${PRICE_INPUT_PER_M}/مليون، خرج ${PRICE_OUTPUT_PER_M}/مليون — أسعار افتراضية)")
    print(f"لو نفس الطلب اتعمل ١٠ آلاف مرة: ${cost(p_tokens, c_tokens) * 10_000:.2f}")
    print("في الحقيقي الرقم الدقيق بييجي من usage في الاستجابة بعد الطلب.\n")

    # ٣) temperature
    print("=== temperature: «أنا تعبان وعايز...» ===")
    probabilities = {"أنام": 0.55, "أرتاح": 0.25, "أخرج": 0.12, "أشتغل": 0.08}
    print("توزيع الاحتمالات:", probabilities)
    for temperature in (0.0, 0.7, 1.5):
        rng = random.Random(42)  # seed ثابت: نفس النتيجة كل تشغيل
        picks = [sample_next_word(probabilities, temperature, rng)
                 for _ in range(10)]
        print(f"temperature={temperature}: {picks}")

    print("\nالخلاصة: صفر = ثبات ينفع للتصنيف واستخراج البيانات،")
    print("وقيمة متوسطة = تنويع ينفع للكتابة. وأغلب المطورين بيظبطوا")
    print("temperature ويسيبوا top_p زي ما هي، زي ما الكورس بيقول.")


if __name__ == "__main__":
    main()
