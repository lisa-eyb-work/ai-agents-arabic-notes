#!/usr/bin/env python3
"""كورس ٩ — مثال ٣: ذاكرة شات في Redis + راوتر وكلاء (بمحاكاة).

الفكرة من موضوع «خدمة الشات» (٥) و«الرسائل والإدخال وذاكرة Redis» (٩)
و«العنوان ووكيل البحث والعرض» (١٠): كل محادثة ليها قائمة رسائل في Redis
بمفتاح chat:<id>:messages، الوكيل بيقرأ آخر N رسالة بس (نافذة ذاكرة)
عشان السياق ما ينفجرش، والراوتر بيختار الوكيل المتخصص حسب نية الرسالة،
والعنوان بيتولد تلقائيًا من أول رسالة.

المحاكاة: قوائم بايثون مكان Redis lists، وتصنيف نية بقواعد بدل LLM.

التشغيل (من جذر الريبو):
    python examples/course-09/03_chat_memory_redis.py

من إعداد أحمد عبدالله — وضع ديمو: stdlib بس، من غير مفتاح API.
"""

from __future__ import annotations

WINDOW = 4  # نافذة الذاكرة: آخر ٤ رسائل بس اللي بتروح للموديل

# محاكاة Redis: مفتاح لكل محادثة، القيمة قائمة رسائل (RPUSH / LRANGE)
redis_lists: dict[str, list[dict]] = {}


def push_message(chat_id: str, role: str, content: str) -> None:
    redis_lists.setdefault(f"chat:{chat_id}:messages", []).append(
        {"role": role, "content": content}
    )


def memory_window(chat_id: str) -> list[dict]:
    return redis_lists.get(f"chat:{chat_id}:messages", [])[-WINDOW:]


# الراوتر: نية الرسالة ← الوكيل المتخصص (في الكورس ده نود في LangGraph)
AGENTS = [
    ("search-agent", ["ابحث", "أخبار", "سعر", "النهارده"]),
    ("code-agent", ["كود", "برمج", "خطأ", "function"]),
    ("image-agent", ["صورة", "ارسم", "تصميم"]),
]


def route(message: str) -> str:
    for agent, keywords in AGENTS:
        if any(k in message for k in keywords):
            return agent
    return "chat-agent"  # الافتراضي للمحادثة العامة


def auto_title(first_message: str) -> str:
    """عنوان تلقائي من أول رسالة، زي ما الواجهة بتعرضه في السايدبار."""
    words = first_message.split()[:5]
    return " ".join(words) + ("…" if len(first_message.split()) > 5 else "")


def main() -> None:
    print("=== وضع ديمو — محاكاة ذاكرة Redis وراوتر، من غير مفتاح ===")
    print("الفكرة: ذاكرة لكل محادثة بنافذة محدودة + وكيل متخصص لكل نية.\n")
    chat_id = "c100"
    conversation = [
        "أهلًا، أنا بشتغل على مشروع متجر إلكتروني",
        "ابحث لي عن أخبار أسعار الشحن النهارده",
        "وعندي خطأ في كود الدفع، الـ function مش شغالة",
        "ارسم لي صورة لوجو للمتجر",
        "تمام، فاكر أنا بشتغل على إيه؟",
    ]
    print(f"عنوان المحادثة التلقائي: «{auto_title(conversation[0])}»\n")
    for message in conversation:
        agent = route(message)
        push_message(chat_id, "user", message)
        window = memory_window(chat_id)
        print(f"رسالة: {message}")
        print(f"  الراوتر اختار: {agent} | الذاكرة اللي شايفها: {len(window)} رسائل")
        push_message(chat_id, "assistant", f"(رد {agent})")
    total = len(redis_lists[f"chat:{chat_id}:messages"])
    print(f"\nالمخزن كله {total} رسالة، بس الموديل بيشوف آخر {WINDOW} بس.")
    print("الدرس: الذاكرة مش «ابعت كل حاجة» — نافذة محسوبة لكل محادثة.")


if __name__ == "__main__":
    main()
