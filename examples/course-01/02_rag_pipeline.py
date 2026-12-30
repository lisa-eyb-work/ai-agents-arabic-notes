#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٢ — خط RAG كامل مبسّط (الكوكب ٤ من كورس ١)
من إعداد أحمد عبدالله

الفكرة من الكورس: الموديل مش عارف دوكمنتس شركتك، فبدل ما تبعت
الملف كله (غالي وبيضيّع الموديل)، بتقطّعه قطع صغيرة، تحوّل كل قطعة
لڤيكتور وتخزنها، ولما ييجي سؤال تسترجع أقرب قطع وتحطها في الـ prompt
وتطلب من الموديل يجاوب منها بس.

هنا الخط كله بمحاكاة stdlib: تقطيع بكلمات مع overlap، ڤيكتور عدّ
كلمات، «قاعدة ڤيكتور» عبارة عن dict بـ IDs ثابتة (حل مشكلة التكرار
اللي الكورس بيشرحها: تشغيل السكربت مرتين ما يكررش القطع)، واسترجاع
top-k، وبناء prompt، وإجابة ديمو مستخرجة من القطع. وفيه قاعدة مهمة
الكورس ما اشترطهاش صراحة: لو مفيش قطعة قريبة كفاية، نقول «مش موجودة»
بدل ما الموديل يكمّل من معرفته العامة ويبقى الـ RAG ديكور.

التشغيل: python examples/course-01/02_rag_pipeline.py
"""

import hashlib
import math
import re
from collections import Counter

# قاعدة معرفة صغيرة: دليل داخلي لشركة وهمية
DOCUMENT = """
سياسة الإجازات: كل موظف ليه ٢١ يوم إجازة سنوية مدفوعة.
طلب الإجازة بيتقدم قبلها بأسبوع على الأقل من نظام الموارد البشرية.
الإجازة المرضية محتاجة تقرير طبي لو زادت عن يومين.
سياسة الشغل عن بعد: يومين في الأسبوع من البيت بعد فترة التجربة.
اجتماع الفريق الأسبوعي يوم الاثنين الساعة عشرة الصبح.
بدل المواصلات بيتصرف آخر كل شهر مع المرتب.
المصروفات اللي فوق ألف جنيه محتاجة موافقة المدير قبل الشراء.
""".strip()


def tokenize(text: str) -> list[str]:
    return re.findall(r"[\w\u0600-\u06FF]+", text.lower())


def chunk_text(text: str, size: int = 14, overlap: int = 4) -> list[str]:
    """تقطيع بالكلمات مع overlap — زي chunk size/overlap في الكورس
    (هناك ١١٠ توكن وoverlap ١٠؛ هنا أرقام صغيرة عشان الديمو يبان)."""
    words = text.split()
    chunks, start = [], 0
    while start < len(words):
        chunks.append(" ".join(words[start:start + size]))
        start += size - overlap
    return chunks


class VectorStore:
    """محاكاة Chroma: تخزين ڤيكتور + نص + metadata، بـ ID ثابت لكل قطعة."""

    def __init__(self) -> None:
        self.rows: dict[str, dict] = {}  # id -> {text, vector, metadata}
        self.vocab: list[str] = []

    def _embed(self, text: str) -> list[float]:
        counts = Counter(tokenize(text))
        return [float(counts.get(w, 0)) for w in self.vocab]

    def add(self, chunks: list[str], source: str) -> int:
        # القاموس بيتبني من كل القطع الأول عشان الأبعاد تبقى ثابتة
        self.vocab = sorted({w for c in chunks for w in tokenize(c)})
        added = 0
        for i, chunk in enumerate(chunks):
            # ID ثابت من محتوى القطعة: الإضافة التانية تحديث مش تكرار
            chunk_id = hashlib.md5(chunk.encode("utf-8")).hexdigest()[:10]
            if chunk_id not in self.rows:
                added += 1
            self.rows[chunk_id] = {
                "text": chunk,
                "vector": self._embed(chunk),
                "metadata": {"source": source, "chunk": i},
            }
        return added

    def search(self, question: str, k: int = 2) -> list[tuple[float, dict]]:
        q = self._embed(question)
        q_norm = math.sqrt(sum(x * x for x in q)) or 1.0

        def score(vec: list[float]) -> float:
            norm = math.sqrt(sum(x * x for x in vec)) or 1.0
            return sum(a * b for a, b in zip(q, vec)) / (q_norm * norm)

        ranked = sorted(
            ((score(r["vector"]), r) for r in self.rows.values()),
            key=lambda pair: pair[0], reverse=True,
        )
        return ranked[:k]


def answer(store: VectorStore, question: str) -> None:
    print(f"\nسؤال: {question}")
    hits = store.search(question, k=2)
    for score, row in hits:
        print(f"  استرجاع [{score:.3f}] ({row['metadata']}): {row['text']}")

    # عتبة: لو أقرب قطعة بعيدة، الإجابة الصح «مش موجودة في الدليل»
    if not hits or hits[0][0] < 0.15:
        print("  الإجابة: المعلومة دي مش موجودة في الدليل الداخلي.")
        return

    context = "\n".join(row["text"] for _, row in hits)
    prompt = (
        "جاوب من السياق ده بس، ولو الإجابة مش فيه قول إنها مش موجودة.\n"
        f"السياق:\n{context}\nالسؤال: {question}"
    )
    print("  الـ prompt اللي كان هيتبعت للموديل:")
    for line in prompt.splitlines():
        print(f"    | {line}")
    # إجابة الديمو: استخراج من أقرب قطعة بدل توليد موديل حقيقي
    print(f"  الإجابة (ديمو، من أقرب قطعة): {hits[0][1]['text']}")


def main() -> None:
    print("[وضع ديمو — RAG بمحاكاة stdlib، من غير موديل ولا مفتاح API]")
    chunks = chunk_text(DOCUMENT)
    print(f"الدوكمنت اتقطع {len(chunks)} قطعة (size=14 كلمة، overlap=4):")
    for i, chunk in enumerate(chunks):
        print(f"  قطعة {i}: {chunk}")

    store = VectorStore()
    print(f"\nأول إضافة: {store.add(chunks, 'دليل-الموظفين')} قطعة جديدة")
    print(f"إضافة تانية لنفس القطع: {store.add(chunks, 'دليل-الموظفين')} جديدة "
          "(الـ IDs الثابتة منعت التكرار)")

    answer(store, "كام يوم إجازة سنوية ليا؟")
    answer(store, "أقدر أشتغل من البيت كام يوم؟")
    answer(store, "إيه سعر سهم الشركة النهاردة؟")

    print("\nالخلاصة: تقطيع → ڤيكتورز بـ IDs ثابتة → استرجاع أقرب قطع →")
    print("prompt بالسياق → إجابة منه بس، و«مش موجودة» لما مفيش قرب كفاية.")


if __name__ == "__main__":
    main()
