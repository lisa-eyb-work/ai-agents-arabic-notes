#!/usr/bin/env python3
"""كورس ٧ — مثال ٣: RAG من الصفر بمحاكاة التضمينات.

الفكرة من موضوع «التضمينات وقواعد المتجهات» (٥) و«RAG وLlamaIndex» (٦):
المستند بيتقطع chunks، كل chunk بيتحول لمتجه (embedding)، والسؤال
بيتحول لمتجه زيه، وبنجيب أقرب chunks بتشابه الكوساين ونرد منها بس.

هنا التضمين محاكاة بمتجهات تكرار كلمات (bag-of-words) بدل موديل حقيقي،
بس خطوات الـ pipeline هي هي: تقطيع ← فهرسة ← استرجاع ← رد بالمصدر،
و«مش موجودة» لما التشابه أقل من عتبة بدل ما نخترع إجابة.

التشغيل (من جذر الريبو):
    python examples/course-07/03_rag_retrieval_simulated.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

import math
import re
from collections import Counter

DOCUMENT = """
سياسة الشحن: الشحن داخل القاهرة والجيزة من يومين لأربعة أيام عمل،
ولباقي المحافظات من أربعة لسبعة أيام. الشحن مجاني للطلبات فوق ألف جنيه.
سياسة الاسترجاع: الاسترجاع خلال أربعة عشر يوم من الاستلام بشرط المنتج
بحالته الأصلية، والفلوس بترجع لنفس وسيلة الدفع خلال خمسة أيام عمل.
الدفع: متاح الدفع عند الاستلام والبطاقات البنكية والمحافظ الإلكترونية.
"""

STOP = {"من", "إلى", "في", "على", "و", "أو", "ل", "ب", "ال", "ما", "هو", "هي"}


def tokens(text: str) -> list[str]:
    return [t for t in re.findall(r"[\w]+", text) if t not in STOP and len(t) > 1]


def chunk(text: str, size: int = 14) -> list[str]:
    """تقطيع بسيط بالكلمات مع تداخل صغير، زي ما أدوات RAG بتعمل."""
    words = text.split()
    step = size - 3
    return [" ".join(words[i : i + size]) for i in range(0, len(words), step)]


def embed(text: str) -> Counter:
    """محاكاة embedding: متجه تكرار كلمات. الحقيقي بيبقى أرقام من موديل."""
    return Counter(tokens(text))


def cosine(a: Counter, b: Counter) -> float:
    common = set(a) & set(b)
    dot = sum(a[w] * b[w] for w in common)
    norm = math.sqrt(sum(v * v for v in a.values())) * math.sqrt(sum(v * v for v in b.values()))
    return dot / norm if norm else 0.0


def main() -> None:
    print("=== وضع ديمو — RAG بمحاكاة، من غير مفتاح API ===")
    print("الفكرة: قطّع ← فهرس ← استرجع الأقرب ← رد من المصدر بس.\n")
    chunks = chunk(DOCUMENT)
    index = [embed(c) for c in chunks]
    print(f"المستند اتقطع {len(chunks)} chunks واتفهرس.\n")

    for question in ["الشحن بياخد كام يوم؟", "الاسترجاع خلال قد إيه؟", "عندكم فروع بره مصر؟"]:
        q = embed(question)
        ranked = sorted(((cosine(q, vec), i) for i, vec in enumerate(index)), reverse=True)
        score, best = ranked[0]
        print(f"سؤال: {question}")
        print(f"  أقرب chunk: #{best} بتشابه {score:.2f}")
        if score < 0.15:  # عتبة: تحتها الرد الصح «مش موجودة» مش تخمين
            print("  الرد: مش موجودة في المستند.\n")
        else:
            print(f"  الرد من المصدر: {chunks[best]}\n")
    print("الدرس: جودة RAG بتتحدد بالتقطيع والاسترجاع قبل الموديل نفسه.")


if __name__ == "__main__":
    main()
