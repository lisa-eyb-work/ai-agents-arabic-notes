#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
مثال ٠٢ — السلاسل Chains: توصيل المهام ببعضها (موضوع ٠٩ من كورس ٦)
من إعداد أحمد عبدالله

الفكرة من الكورس: الـ chain توصيل خطوتين أو أكتر بحيث مخرج خطوة
يبقى مدخل اللي بعدها، فالمهمة المركبة (اكتب outline → اكتب المقال)
تتعمل بنداء واحد. أبسط سلسلة LLM Chain = prompt template + LLM،
والتوصيل في LangChain بيبقى بـ pipe: ‏prompt | llm، وسلسلة ورا
سلسلة: ‏chain_one | chain_two. وفيه Router Chain بيوجّه السؤال
للسلسلة المناسبة.

هنا محاكاة stdlib بنفس الشكل: كلاس Runnable بيدعم |، وقالب prompt،
و«موديل» ديمو بقواعد، وسلسلة تسلسلية outline → بوست، وراوتر بيفرّق
بين سؤال حسابي وسؤال عام.

التشغيل: python examples/course-06/02_chains_sequential_router.py
"""

import ast
import operator


class Runnable:
    """وحدة قابلة للتوصيل بالـ pipe زي LangChain: a | b يعني مخرج a يدخل b."""

    def __init__(self, fn, name: str) -> None:
        self.fn, self.name = fn, name

    def invoke(self, value):
        return self.fn(value)

    def __or__(self, other: "Runnable") -> "Runnable":
        return Runnable(lambda v: other.invoke(self.invoke(v)),
                        f"{self.name} | {other.name}")


def prompt_template(template: str) -> Runnable:
    """قالب prompt: بيملأ {المتغيرات} من قاموس المدخلات."""
    return Runnable(lambda values: template.format(**values),
                    f"prompt({template[:24]}…)")


def demo_llm(rules: list[tuple[str, str]]) -> Runnable:
    """محاكاة الموديل: أول قاعدة كلمتها المفتاحية في الـ prompt بتكسب،
    و{prompt} في الرد بتستبدل بنص الـ prompt نفسه (عشان التسلسل يبان)."""
    def respond(prompt: str) -> str:
        for keyword, reply in rules:
            if keyword in prompt:
                return reply.replace("{prompt}", prompt)
        return f"رد عام على: {prompt}"
    return Runnable(respond, "llm(ديمو)")


def safe_math(expression: str) -> float:
    """حساب آمن بـ ast بدل eval — سلسلة الحساب في الكورس (MathChain)."""
    ops = {ast.Add: operator.add, ast.Sub: operator.sub,
           ast.Mult: operator.mul, ast.Div: operator.truediv}
    def evaluate(node):
        if isinstance(node, ast.Expression):
            return evaluate(node.body)
        if isinstance(node, ast.Constant):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in ops:
            return ops[type(node.op)](evaluate(node.left), evaluate(node.right))
        raise ValueError("تعبير مش مدعوم")
    return evaluate(ast.parse(expression, mode="eval"))


def main() -> None:
    print("[وضع ديمو — محاكاة LangChain chains بـ stdlib، من غير مفتاح]\n")

    # ١) Single chain: prompt | llm — مثال الكورس: اسم شركة لمنتج
    name_chain = prompt_template("اعمل اسم شركة مضحك لمنتج {product}") | demo_llm([
        ("سفر", "«طيّارة على الماشي» — اسم يليق بمنتج سفر"),
        ("تنس", "«كورة بره الملعب» — اسم يليق بمنتج تنس"),
    ])
    print("=== Single Chain: prompt | llm ===")
    for product in ("سفر", "تنس"):
        print(f"  invoke(product={product}) ← {name_chain.invoke({'product': product})}")

    # ٢) Sequential chain: outline ثم بوست من الـ outline، بنداء واحد
    outline_chain = prompt_template("اكتب outline بسيط عن {topic}") | demo_llm([
        ("outline", "outline: ١) يعني إيه وكيل ٢) مكوناته ٣) مثال عملي"),
    ])
    # السلسلة التانية بتاخد مخرج الأولى كنص وتبني عليه
    post_chain = Runnable(
        lambda outline: f"بوست مبني على [{outline}]: الوكيل هدف وأدوات وذاكرة…",
        "post-from-outline",
    )
    full_chain = outline_chain | post_chain
    print("\n=== Simple Sequential Chain: chain_one | chain_two ===")
    print(f"  invoke(topic=وكلاء الذكاء الاصطناعي) ←\n  {full_chain.invoke({'topic': 'وكلاء الذكاء الاصطناعي'})}")

    # ٣) Router chain: السؤال الحسابي لسلسلة الحساب، وغيره للعام
    math_chain = Runnable(lambda q: f"النتيجة: {safe_math(q.split(':', 1)[1].strip())}",
                          "math-chain")
    general_chain = Runnable(lambda q: f"رد عام على: {q}", "general-chain")

    def router(question: str) -> str:
        chain = math_chain if question.startswith("احسب:") else general_chain
        print(f"  الراوتر اختار: {chain.name}")
        return chain.invoke(question)

    print("\n=== Router Chain ===")
    for question in ("احسب: 12 * 8 + 4", "يعني إيه RAG؟"):
        print(f"  سؤال: {question}")
        print(f"  ← {router(question)}")

    print("\nالخلاصة: chain = مخرج خطوة مدخل اللي بعدها، والـ pipe بيوصّل،")
    print("والراوتر بيختار السلسلة حسب نوع السؤال — كل ده بنداء invoke واحد.")


if __name__ == "__main__":
    main()
