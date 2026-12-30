#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠١ — الـ Embeddings والبحث الدلالي (الكوكب ٣ من كورس ١)
من إعداد أحمد عبدالله

الفكرة من الكورس: النص بيتحول لڤيكتور أرقام، والمعنى بيبقى مسافة —
الكلام القريب في المعنى بيبقى قريب في الفضاء ده، وبنقيس القرب
بـ cosine similarity ونرجّع أقرب جملة للسؤال.

في الكورس ده بيحصل بموديل all-MiniLM-L6-v2 من sentence-transformers.
هنا بنحاكيه بـ stdlib بس: ڤيكتور من عدّ الكلمات (bag-of-words) بعد
تطبيع بسيط (شيل علامات الترقيم وتوحيد بعض الصيغ). المحاكاة دي
بتطابق الكلمات مش المعنى العميق، فهي للفهم بس — الموديل الحقيقي
بيفهم إن «عايز أنام» قريبة من «حاسس بتعب» حتى من غير كلمة مشتركة.

التشغيل: python examples/course-01/01_embeddings_cosine.py
"""

import math
import re
from collections import Counter

# جمل قاعدة المعرفة الصغيرة اللي هندوّر فيها
SENTENCES = [
    "القطة نايمة على الكنبة طول اليوم",
    "الكلب بيجري ورا الكورة في الجنينة",
    "حجز الطيران لأسوان أرخص لو حجزت بدري",
    "أسعار تذاكر القطر بتزيد في المواسم",
    "القهوة التركي بتتعمل على نار هادية",
    "الشاي بالنعناع أحلى بعد الأكل",
]

# توحيد صيغ بسيط: كلمات مختلفة بس نفس المعنى تقريبًا في الديمو ده
SYNONYMS = {"تذكرة": "تذاكر", "طيارة": "طيران", "سفر": "طيران", "رخيصة": "أرخص", "أحجز": "حجز", "حجزت": "حجز"}


def tokenize(text: str) -> list[str]:
    """نقطّع النص كلمات ونوحّد الصيغ المعروفة."""
    words = re.findall(r"[\w\u0600-\u06FF]+", text.lower())
    # شيل «ال» التعريف عشان «الطيران» و«طيران» يبقوا نفس البعد
    words = [w[2:] if w.startswith("ال") and len(w) > 3 else w for w in words]
    return [SYNONYMS.get(w, w) for w in words]


def embed(text: str, vocab: list[str]) -> list[float]:
    """محاكاة الـ embedding: ڤيكتور عدّ كلمات على أبعاد القاموس."""
    counts = Counter(tokenize(text))
    return [float(counts.get(word, 0)) for word in vocab]


def cosine(a: list[float], b: list[float]) -> float:
    """تشابه الكوساين: ١ = نفس الاتجاه تمامًا، صفر = مالهمش علاقة."""
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return dot / (norm_a * norm_b)


def main() -> None:
    print("[وضع ديمو — محاكاة embeddings بـ stdlib، من غير موديل ولا مفتاح API]")
    print("الفكرة: نحوّل كل جملة لڤيكتور، ونقيس قربها من السؤال بالكوساين.\n")

    # القاموس = كل الكلمات اللي ظهرت في الجمل (أبعاد الفضاء)
    vocab = sorted({w for s in SENTENCES for w in tokenize(s)})
    print(f"عدد الجمل: {len(SENTENCES)} | أبعاد الڤيكتور (كلمات القاموس): {len(vocab)}")

    vectors = [embed(s, vocab) for s in SENTENCES]
    nonzero = {vocab[i]: v for i, v in enumerate(vectors[0]) if v}
    print(f"مثال ڤيكتور أول جملة (الأبعاد غير الصفرية بس): {nonzero}\n")

    questions = [
        "إزاي أحجز تذكرة طيارة رخيصة؟",
        "القطة فين؟",
        "أعمل قهوة إزاي؟",
    ]
    for question in questions:
        q_vec = embed(question, vocab)
        scored = sorted(
            ((cosine(q_vec, v), s) for v, s in zip(vectors, SENTENCES)),
            reverse=True,
        )
        print(f"سؤال: {question}")
        for score, sentence in scored[:3]:
            print(f"  {score:.3f}  {sentence}")
        print(f"  ← الأقرب: {scored[0][1]}\n")

    print("الخلاصة: البحث بالمعنى = ڤيكتور للسؤال + أقرب ڤيكتورات ليه.")
    print("في الحقيقي الموديل (MiniLM مثلًا) بيطلّع الڤيكتور من المعنى،")
    print("مش من عدّ الكلمات، فبيلاقي القرب حتى لو الألفاظ مختلفة خالص.")


if __name__ == "__main__":
    main()
