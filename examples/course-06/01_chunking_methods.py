#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠١ — طرق التقطيع الستة (موضوع ٠٦ من كورس ٦)
من إعداد أحمد عبدالله

الفكرة من الكورس: جودة الـ RAG بتتحدد من فين بتخزن وإزاي بتقطّع.
طرق التقطيع: character (بيقطع في نص الكلمة)، word (ممكن يقطع في نص
الجملة)، sentence (للإيميلات والمحادثات)، paragraph (للمستندات
المنظمة)، overlapping (بيتستخدم فوق أي طريقة عشان يحفظ السياق على
الحدود — الطرق مش بدائل)، وsemantic (بيعتمد على بنية المستند).

هنا بنطبق خمس طرق على نفس النص بـ stdlib ونقارن النتايج بعينك.

التشغيل: python examples/course-06/01_chunking_methods.py
"""

import re

TEXT = """سياسة الشغل عن بعد بتسمح بيومين من البيت كل أسبوع. الطلب بيتقدم قبلها بيوم على الأقل من نظام الموارد البشرية.

اجتماع الفريق الأسبوعي يوم الاثنين الساعة عشرة. كل عضو بيشارك تحديث قصير عن شغله والعوائق اللي واجهته.

بدل المواصلات بيتصرف آخر الشهر مع المرتب. المصروفات فوق ألف جنيه محتاجة موافقة مسبقة من المدير المباشر."""


def by_character(text: str, size: int = 80) -> list[str]:
    """تقطيع بالحروف: بسيط، بس بيقطع في نص الكلمة والسياق بيضيع."""
    flat = " ".join(text.split())
    return [flat[i:i + size] for i in range(0, len(flat), size)]


def by_word(text: str, size: int = 12) -> list[str]:
    """تقطيع بالكلمات: أحسن من الحرف، بس ممكن يقطع في نص الجملة."""
    words = text.split()
    return [" ".join(words[i:i + size]) for i in range(0, len(words), size)]


def by_sentence(text: str, sentences_per_chunk: int = 2) -> list[str]:
    """تقطيع بالجمل: كل قطعة جمل كاملة — ينفع للإيميلات والمحادثات."""
    sentences = [s.strip() for s in re.split(r"(?<=[.؟!])\s+", " ".join(text.split())) if s.strip()]
    return [" ".join(sentences[i:i + sentences_per_chunk])
            for i in range(0, len(sentences), sentences_per_chunk)]


def by_paragraph(text: str) -> list[str]:
    """تقطيع بالفقرات: بيعتمد على تنسيق المستند نفسه."""
    return [p.strip() for p in text.split("\n\n") if p.strip()]


def with_overlap(chunks_words: list[str], size: int = 12, overlap: int = 4) -> list[str]:
    """Overlapping فوق التقطيع بالكلمات: كل قطعة بتبدأ قبل آخر اللي قبلها
    بـ overlap كلمة، فالمعنى اللي على الحد ما بيضيعش — تمنه تكرار."""
    return [" ".join(chunks_words[i:i + size])
            for i in range(0, len(chunks_words), size - overlap)]


def show(name: str, chunks: list[str], note: str) -> None:
    print(f"\n=== {name} — {len(chunks)} قطعة ({note}) ===")
    for i, chunk in enumerate(chunks, start=1):
        preview = chunk if len(chunk) <= 95 else chunk[:95] + "…"
        print(f"  [{i}] {preview}")


def main() -> None:
    print("[وضع ديمو — تقطيع بـ stdlib على نص ثابت]")
    print(f"النص: {len(TEXT.split())} كلمة، {len(by_paragraph(TEXT))} فقرات")

    show("Character-based", by_character(TEXT), "لاحظ القطع في نص الكلمات")
    show("Word-based", by_word(TEXT), "كلمات سليمة، جمل ممكن تتقطع")
    show("Sentence-based", by_sentence(TEXT), "جمل كاملة في كل قطعة")
    show("Paragraph-based", by_paragraph(TEXT), "قطعة لكل فقرة")
    show("Word + Overlapping", with_overlap(TEXT.split()),
         "آخر ٤ كلمات من كل قطعة بيتكرروا في أول اللي بعدها")

    print("\nالخلاصة: مفيش طريقة صح مطلقة — الاختيار حسب شكل مستندك،")
    print("والـ overlap طبقة فوق أي طريقة، مش بديل عنها. والقطعة اللي")
    print("بتتسترجع هي اللي الموديل بيجاوب منها، فالتقطيع قرار جودة.")


if __name__ == "__main__":
    main()
