#!/usr/bin/env python3
"""مثال ٥ — كوتيشن: الموديل بيقرر، والأداة بتحسب.

الفكرة من فيديوهات ٢ و٧ و١٤: أي رقم ليه إجابة واحدة صحيحة يتحسب بأداة،
مش بالموديل. وهنا كمان بنتحقق إن الرقم اللي في الرد **جاي من الأداة فعلًا**.

بيشتغل في وضعين:
  • مفتاح موجود  → حلقة أدوات كاملة مع الموديل (tool calling).
  • مفيش مفتاح   → وضع الديمو: نفس الخطوات، بس قرار «الموديل» محاكاة مكتوبة،
                   والحساب بيتعمل بنفس دالة الأداة الحقيقية.

التشغيل (من جذر الريبو):
    python examples/sales/05_quotation.py
    python examples/sales/05_quotation.py "٣٠ مشارك، ٤ أيام، أون سايت"
"""

from __future__ import annotations

import ast
import json
import operator
import os
import re
import sys

# أسعار المثال — **غيّرها بأسعارك**. مش أسعار سوق ولا منسوبة لأي حد.
TIERS = [(1, 10, 450), (11, 20, 400), (21, 40, 350), (41, 10_000, 300)]
ON_SITE_MULTIPLIER = 1.25  # فرض تصميم من عندنا: الأون سايت أغلى ٢٥٪

DEFAULT_REQUEST = "محتاجين ٢٥ مشارك، ٥ أيام، أونلاين. السعر كام والعربون؟"

SYSTEM = """إنت مساعد أسعار لمركز تدريب.
أي حساب سعر لازم يتم بأداة calculate_quote. ممنوع تحسب بنفسك.
بعد نتيجة الأداة، اكتب رد قصير فيه: سعر المشارك في اليوم، الإجمالي، والعربون (٥٠٪)."""

TOOL = {
    "type": "function",
    "function": {
        "name": "calculate_quote",
        "description": "احسب سعر ورشة من عدد المشاركين وعدد الأيام وصيغة التقديم. استخدمها لأي حساب؛ ممنوع تحسب بنفسك.",
        "parameters": {
            "type": "object",
            "properties": {
                "participants": {"type": "integer", "description": "عدد المشاركين"},
                "days": {"type": "integer", "description": "عدد أيام الورشة"},
                "on_site": {"type": "boolean", "description": "أون سايت؟ الافتراضي false (أونلاين)"},
            },
            "required": ["participants", "days"],
        },
    },
}

PROVIDERS = [
    {"name": "groq", "key_env": "GROQ_API_KEY", "base_url": "https://api.groq.com/openai/v1",
     "model": "openai/gpt-oss-120b"},
    {"name": "gemini", "key_env": "GEMINI_API_KEY",
     "base_url": "https://generativelanguage.googleapis.com/v1beta/openai/",
     "model": "gemini-3.8-flash"},
    {"name": "openrouter", "key_env": "OPENROUTER_API_KEY", "base_url": "https://openrouter.ai/api/v1",
     "model": ""},
]

_OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def _eval(node):
    if isinstance(node, ast.Expression):
        return _eval(node.body)
    if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
        return node.value
    if isinstance(node, ast.BinOp) and type(node.op) in _OPS:
        return _OPS[type(node.op)](_eval(node.left), _eval(node.right))
    raise ValueError("تعبير غير مدعوم")


def safe_calc(expr: str) -> float:
    return _eval(ast.parse(str(expr), mode="eval"))


def calculate_quote(participants: int, days: int, on_site: bool = False) -> dict:
    """الأداة الحقيقية — نفس الدالة بتستخدمها في الديمو وفي الموديل."""
    rate = next((r for lo, hi, r in TIERS if lo <= participants <= hi), None)
    if rate is None:
        raise ValueError("عدد المشاركين خارج الشرائح المتاحة")
    total = safe_calc(f"{rate}*{participants}*{days}")
    if on_site:
        total = safe_calc(f"{total}*{ON_SITE_MULTIPLIER}")
    return {
        "rate_per_participant_per_day": rate,
        "participants": participants,
        "days": days,
        "on_site": on_site,
        "total": round(total, 2),
        "deposit_50_percent": round(total / 2, 2),
    }


def pick_provider():
    for p in PROVIDERS:
        if os.environ.get(p["key_env"], "").strip():
            model = os.environ.get(f"{p['name'].upper()}_MODEL", "").strip() or p["model"]
            if not model:
                print(f"{p['name']}: حدد {p['name'].upper()}_MODEL (موديل آخره :free).", file=sys.stderr)
                raise SystemExit(2)
            return p, model
    return None, None


def parse_request(text: str) -> tuple[int, int, bool]:
    """استخراج الأرقام من الطلب — للديمو بس (الموديل هو اللي بيعملها في الوضع الحقيقي)."""
    nums = [int(n) for n in re.findall(r"\d+", text)]
    participants = nums[0] if nums else 25
    days = nums[1] if len(nums) > 1 else 5
    on_site = "سايت" in text and "أونلاين" not in text and "اونلاين" not in text
    return participants, days, on_site


def run_demo(request: str) -> int:
    print("(ديمو — مفيش مفتاح API، قرار الموديل محاكاة، والحساب من نفس دالة الأداة)\n")
    participants, days, on_site = parse_request(request)
    call = {"name": "calculate_quote", "arguments": {"participants": participants, "days": days, "on_site": on_site}}
    print("١) قرار الموديل (محاكاة):", json.dumps(call, ensure_ascii=False))
    result = calculate_quote(**call["arguments"])
    print("٢) نتيجة الأداة:", json.dumps(result, ensure_ascii=False))
    print(f"\n٣) الرد: سعر المشارك في اليوم {result['rate_per_participant_per_day']}، "
          f"الإجمالي {result['total']}، والعربون {result['deposit_50_percent']}.")
    return 0


def run_live(request: str) -> int:
    provider, model = pick_provider()
    try:
        from openai import OpenAI
    except ImportError:
        print("باكدج openai مش متثبت:  pip install -r examples/requirements.txt", file=sys.stderr)
        return 2

    client = OpenAI(api_key=os.environ[provider["key_env"]].strip(), base_url=provider["base_url"])
    messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": request}]
    last = None

    for step in range(1, 4):  # حد أقصى للمحاولات — عشان ما نلفّش للأبد
        resp = client.chat.completions.create(
            model=model, messages=messages, tools=[TOOL], tool_choice="auto", temperature=0.1
        )
        msg = resp.choices[0].message

        if not msg.tool_calls:
            answer = msg.content or ""
            print(f"\nرد الموديل (خطوة {step}):\n{answer}")
            if last is None:
                print("\nتحذير: الرد جه من غير ما ينادي الأداة — راجع الـ instructions.")
            elif str(last["total"]) not in answer:
                print("\nتحذير: الإجمالي في الرد مش مطابق لنتيجة الأداة.")
            return 0

        messages.append({"role": "assistant", "content": msg.content,
                         "tool_calls": [tc.model_dump() for tc in msg.tool_calls]})
        for call in msg.tool_calls:
            args = json.loads(call.function.arguments or "{}")
            print(f"الأداة اتنادات (خطوة {step}):", json.dumps(args, ensure_ascii=False))
            try:
                last = calculate_quote(**args)
                payload = json.dumps(last, ensure_ascii=False)
            except Exception as exc:
                payload = json.dumps({"error": str(exc)}, ensure_ascii=False)
            print("نتيجة الأداة:", payload)
            messages.append({"role": "tool", "tool_call_id": call.id, "content": payload})

    print("\nالموديل ما وصلش لرد نهائي في الحد المسموح من المحاولات.")
    return 1


def main() -> int:
    request = " ".join(sys.argv[1:]).strip() or DEFAULT_REQUEST
    print(f"طلب العميل: {request}\n")
    if pick_provider()[0]:
        return run_live(request)
    return run_demo(request)


if __name__ == "__main__":
    raise SystemExit(main())
