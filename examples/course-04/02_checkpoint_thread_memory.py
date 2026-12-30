#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٢ — الذاكرة: checkpointer وthread_id وstore (موضوع ١٨ من كورس ٤)
من إعداد أحمد عبدالله

الفكرة من الكورس: الذاكرة قصيرة المدى في LangGraph هي checkpointing —
حفظ حالة الـ graph بعد كل تنفيذ، زي حفظ اللعبة. المحور هو thread_id:
نفس الـ ID يعني نفس المحادثة وبيتحمّل آخر checkpoint ويندمج مع
الجديد، وID مختلف يعني محادثة منفصلة تمامًا. والذاكرة طويلة المدى
store منفصلة مربوطة بـ user_id وبتفضل بين المحادثات.

هنا محاكاة stdlib: checkpointer عبارة عن dict، ووكيل ديمو بيفتكر
اسمك جوه نفس الـ thread وينساه في thread تاني — نفس تجربة الكورس.

التشغيل: python examples/course-04/02_checkpoint_thread_memory.py
"""


class InMemorySaver:
    """محاكاة checkpointer في الرام: آخر حالة لكل thread_id."""

    def __init__(self) -> None:
        self.checkpoints: dict[str, dict] = {}

    def load(self, thread_id: str) -> dict:
        # نسخة عشان التعديل ما يبوّظش المحفوظ
        saved = self.checkpoints.get(thread_id, {"messages": []})
        return {"messages": list(saved["messages"])}

    def save(self, thread_id: str, state: dict) -> None:
        self.checkpoints[thread_id] = {"messages": list(state["messages"])}
        print(f"    [checkpoint] اتحفظت حالة thread={thread_id} "
              f"({len(state['messages'])} رسالة)")


class InMemoryStore:
    """ذاكرة طويلة المدى: namespace + key لكل user_id، عبر المحادثات."""

    def __init__(self) -> None:
        self.data: dict[tuple[str, str], dict] = {}

    def put(self, namespace: str, key: str, value: dict) -> None:
        self.data[(namespace, key)] = value

    def get(self, namespace: str, key: str) -> dict | None:
        return self.data.get((namespace, key))


def agent_reply(state: dict, user_text: str) -> str:
    """وكيل ديمو: بيستخرج الاسم من التاريخ المحفوظ في الحالة."""
    if user_text.startswith("اسمي "):
        return f"أهلًا {user_text.removeprefix('اسمي ')}، حفظت اسمك."
    if "اسمي إيه" in user_text:
        for message in state["messages"]:
            if message["role"] == "user" and message["content"].startswith("اسمي "):
                return f"اسمك {message['content'].removeprefix('اسمي ')}."
        return "لسه ما قلتليش اسمك في المحادثة دي."
    return "تمام."


def invoke(saver: InMemorySaver, thread_id: str, user_text: str) -> None:
    """نفس شكل الكورس: config فيه thread_id، والحالة بتتحمّل وتتحفظ."""
    state = saver.load(thread_id)
    reply = agent_reply(state, user_text)
    state["messages"].append({"role": "user", "content": user_text})
    state["messages"].append({"role": "assistant", "content": reply})
    print(f"  [{thread_id}] إنت: {user_text}")
    print(f"  [{thread_id}] الوكيل: {reply}")
    saver.save(thread_id, state)


def main() -> None:
    print("[وضع ديمو — محاكاة checkpointer/store بـ stdlib]\n")
    saver = InMemorySaver()

    print("=== نفس الـ thread: الوكيل بيفتكر ===")
    invoke(saver, "customer-01", "اسمي أحمد")
    invoke(saver, "customer-01", "اسمي إيه؟")

    print("\n=== thread مختلف: محادثة منفصلة، ما يعرفش الاسم ===")
    invoke(saver, "customer-02", "اسمي إيه؟")

    print("\n=== رجوع لنفس الـ thread: الذاكرة لسه موجودة ===")
    invoke(saver, "customer-01", "اسمي إيه؟")

    print("\n=== الذاكرة طويلة المدى: store مربوط بـ user_id ===")
    store = InMemoryStore()
    store.put("users", "ahmed", {"name": "أحمد", "city": "أسوان",
                                  "preference": "ردود قصيرة"})
    print(f"  store[users/ahmed] = {store.get('users', 'ahmed')}")
    print("  دي بتفضل بين المحادثات والجلسات، عكس checkpoint الـ thread.")

    print("\nالخلاصة: قصيرة المدى = checkpoint لكل thread_id (حفظ اللعبة)،")
    print("وطويلة المدى = store لكل user_id بمعلومات قابلة لإعادة الاستخدام.")


if __name__ == "__main__":
    main()
