#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٣ — Human in the Loop: interrupt وresume (موضوع ١٩ من كورس ٤)
من إعداد أحمد عبدالله

الفكرة من الكورس: التحقق من حالة أوردر عملية عادية تنفع تلقائيًا،
لكن استرجاع فلوس مهمة حرجة لازم موافقة بشرية. الـ interrupt بيوقف
تنفيذ الـ graph عند الخطوة الحساسة وبيبعت طلب المراجعة للإنسان،
والحالة بتتحفظ في الـ checkpointer، والاستئناف بـ Command(resume=...)
مع نفس thread_id بيكمّل من نفس النقطة — النود اللي خلصت ما بتتعادش.
الحماية هنا في بنية الـ graph، مش في الـ prompt.

هنا محاكاة stdlib لنفس النمط: تنفيذ بيقف قبل الاسترجاع، وبعدين
بنستأنف مرتين — مرة بموافقة ومرة برفض — من نفس الـ checkpoint.

التشغيل: python examples/course-04/03_interrupt_resume_refund.py
"""

import copy


class Interrupt(Exception):
    """محاكاة interrupt(): وقف التنفيذ وابعت طلب مراجعة للإنسان."""

    def __init__(self, payload: dict) -> None:
        self.payload = payload


class Checkpointer:
    def __init__(self) -> None:
        self.saved: dict[str, dict] = {}

    def save(self, thread_id: str, state: dict) -> None:
        self.saved[thread_id] = copy.deepcopy(state)

    def load(self, thread_id: str) -> dict:
        return copy.deepcopy(self.saved[thread_id])


def check_order_node(state: dict) -> dict:
    """خطوة عادية: قراءة حالة أوردر — تنفع من غير موافقة."""
    print(f"  node [check_order]: الأوردر {state['order_id']} حالته: تم التسليم")
    return {**state, "order_status": "تم التسليم", "step": "refund"}


def refund_node(state: dict, resume_value: str | None) -> dict:
    """خطوة حرجة: أول مرة بتقف بـ interrupt، وبعد الاستئناف بتقرر."""
    if resume_value is None:
        raise Interrupt({
            "question": "موافق على الاسترجاع ده؟",
            "order_id": state["order_id"],
            "amount_egp": state["amount_egp"],
        })
    if resume_value == "approve":
        print(f"  node [refund]: اتنفذ استرجاع {state['amount_egp']} جنيه ✓")
        return {**state, "refund_status": "تم الاسترجاع", "step": "done"}
    print("  node [refund]: الإنسان رفض — مفيش أي تحويل حصل")
    return {**state, "refund_status": "مرفوض من الإنسان", "step": "done"}


def run_until_interrupt(saver: Checkpointer, thread_id: str, state: dict) -> dict:
    """تشغيل لحد نقطة الوقوف، وحفظ الحالة في الـ checkpoint."""
    state = check_order_node(state)
    try:
        return refund_node(state, resume_value=None)
    except Interrupt as stop:
        saver.save(thread_id, state)
        print(f"  ⏸ interrupt: {stop.payload}")
        print(f"  الحالة اتحفظت في checkpoint لـ thread={thread_id}، "
              "والتنفيذ مستني قرار الإنسان (بلا حد زمني).")
        return state


def resume(saver: Checkpointer, thread_id: str, decision: str) -> dict:
    """محاكاة Command(resume=decision) بنفس thread_id."""
    state = saver.load(thread_id)
    print(f"  ▶ resume بقرار: {decision} (من الـ checkpoint، "
          "check_order ما اتعادتش)")
    return refund_node(state, resume_value=decision)


def main() -> None:
    print("[وضع ديمو — محاكاة interrupt/resume بـ stdlib]\n")
    saver = Checkpointer()
    initial = {"order_id": "ORD-1042", "amount_egp": 750, "step": "check"}

    print("=== السيناريو الأول: الإنسان يوافق ===")
    run_until_interrupt(saver, "thread-approve", dict(initial))
    final = resume(saver, "thread-approve", "approve")
    print(f"  الحالة النهائية: {final}\n")

    print("=== السيناريو الثاني: الإنسان يرفض ===")
    run_until_interrupt(saver, "thread-reject", dict(initial))
    final = resume(saver, "thread-reject", "reject")
    print(f"  الحالة النهائية: {final}")

    print("\nالخلاصة: مطلوبين اتنين — checkpointer يحفظ الحالة، وthread_id")
    print("يستأنف نفس التنفيذ. والخطوة الحرجة مش قادرة تكمل من غير قرار بشري.")


if __name__ == "__main__":
    main()
