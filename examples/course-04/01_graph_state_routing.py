#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠١ — أول graph: حالة ونود وتوجيه شرطي (موضوع ١٥ من كورس ٤)
من إعداد أحمد عبدالله

الفكرة من الكورس: في LangGraph مدخلات المستخدم عبارة عن state —
بيانات مشتركة بين كل النود. النود دالة بايثون عادية بتقرأ الحالة
وبترجّع تحديث جزئي بس (الحقول اللي رجعت هي اللي بتتحدث)، والـ edge
هي الوصلة، والـ conditional edge بتختار النود الجاي حسب قيمة في
الحالة. المثال نفسه بتاع الكورس: دعم عملاء بيصنّف السؤال billing
ولا general ويوجّهه.

هنا محاكاة stdlib صغيرة بنفس الشكل: StateGraph وadd_node وadd_edge
وadd_conditional_edges وcompile وinvoke — من غير مكتبة LangGraph.

التشغيل: python examples/course-04/01_graph_state_routing.py
"""

from typing import Callable

START, END = "__start__", "__end__"


class StateGraph:
    """محاكاة مصغرة: نود + وصلات عادية وشرطية على حالة مشتركة."""

    def __init__(self) -> None:
        self.nodes: dict[str, Callable[[dict], dict]] = {}
        self.edges: dict[str, str] = {}
        self.conditional: dict[str, Callable[[dict], str]] = {}

    def add_node(self, name: str, fn: Callable[[dict], dict]) -> None:
        self.nodes[name] = fn

    def add_edge(self, src: str, dst: str) -> None:
        self.edges[src] = dst

    def add_conditional_edges(self, src: str, router: Callable[[dict], str]) -> None:
        self.conditional[src] = router

    def compile(self) -> "StateGraph":
        return self  # في الحقيقي compile بيجهّز الـ graph وبيتحقق منه

    def invoke(self, state: dict) -> dict:
        current = self.edges[START]
        while current != END:
            update = self.nodes[current](state)
            state = {**state, **update}  # تحديث جزئي: الباقي زي ما هو
            print(f"  node [{current}] رجّع {update}")
            if current in self.conditional:
                current = self.conditional[current](state)
                print(f"  conditional edge وجّهت لـ [{current}]")
            else:
                current = self.edges[current]
        return state


# النود: دوال عادية بتاخد الحالة وترجّع تحديث جزئي
def classify_query(state: dict) -> dict:
    query = state["customer_query"].lower()
    billing_words = ("payment", "refund", "فاتورة", "استرجاع", "دفع")
    category = "billing" if any(w in query for w in billing_words) else "general"
    return {"category": category}


def billing_support(state: dict) -> dict:
    return {"response": "قسم الفواتير: هنراجع عملية الدفع ونرد عليك خلال يوم عمل."}


def general_support(state: dict) -> dict:
    return {"response": "الدعم العام: أهلًا بيك، إزاي نقدر نساعدك؟"}


def route_by_category(state: dict) -> str:
    """دالة التوجيه: بتقرأ الحالة وبتختار النود الجاي."""
    return "billing" if state["category"] == "billing" else "general"


def build_graph() -> StateGraph:
    graph = StateGraph()
    graph.add_node("classify", classify_query)
    graph.add_node("billing", billing_support)
    graph.add_node("general", general_support)
    graph.add_edge(START, "classify")
    graph.add_conditional_edges("classify", route_by_category)
    graph.add_edge("billing", END)
    graph.add_edge("general", END)
    return graph.compile()


def main() -> None:
    print("[وضع ديمو — محاكاة LangGraph بـ stdlib، من غير مكتبات ولا مفتاح]")
    print("الحالة: customer_query + category + response\n")
    graph = build_graph()

    for query in ("عايز استرجاع لآخر عملية دفع", "مواعيد الشغل إيه؟"):
        print(f"invoke: {query}")
        final = graph.invoke({"customer_query": query})
        print(f"  الحالة النهائية: {final}\n")

    print("الخلاصة: النود بتحدّث حتة من الحالة، والتوجيه الشرطي بيختار")
    print("المسار من قيمة في الحالة — ده هيكل أي graph بعد كده.")


if __name__ == "__main__":
    main()
