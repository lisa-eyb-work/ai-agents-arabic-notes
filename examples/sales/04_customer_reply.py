#!/usr/bin/env python3
"""مثال ٤ — رد على عميل بمعرفة من ملف، مش من دماغ الموديل.

الفكرة من فيديو ١٣: المعرفة في ملف، والوكيل بيجاوب منها **بس**.
ولو السؤال مش مغطى، بيقول إن المعلومة مش موجودة ويحوّل — مش يخمّن.

بيشتغل في وضعين:
  • مفتاح موجود  → الموديل بيجاوب من نص المعرفة.
  • مفيش مفتاح   → وضع الديمو: بحث محلي بالكلمات المفتاحية في نفس الملف،
                   وبيقول في أول سطر إنه ديمو.

التشغيل (من جذر الريبو):
    python examples/sales/04_customer_reply.py
    python examples/sales/04_customer_reply.py "لو ألغيت قبل ٣ أيام هخسر فلوسي؟"
"""

from __future__ import annotations

import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
KNOWLEDGE = ROOT / "examples" / "sales" / "data" / "knowledge.md"

DEFAULT_QUESTION = "لو ألغيت قبل الورشة بـ٣ أيام، هخسر الفلوس؟ وهل في شهادة؟"

SYSTEM = """إنت مساعد خدمة عملاء لمركز تدريب.
جاوب **من المعلومات المتاحة بس**. ممنوع تستخدم أي معلومة من برّه.
لو السؤال مش مغطى، اكتب بالحرف: «المعلومة دي مش موجودة عندي، هحوّلك لفريق الدعم.»
جاوب في ٣ سطور كحد أقصى، بنفس لغة السؤال."""

TOPICS = {
    "الإلغاء": ("إلغاء", "ألغي", "هخسر", "استرداد", "رصيد"),
    "الدفع": ("دفع", "مقدم", "عربون", "تحويل", "محفظة"),
    "المدة والتسليم": ("مدة", "ساعات", "أونلاين", "اونلاين", "سايت"),
    "الشهادة": ("شهادة", "شهاده", "شهادات"),
    "الأسعار": ("سعر", "أسعار", "اسعار", "تكلفة", "كام"),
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


def load_knowledge() -> str:
    if not KNOWLEDGE.exists():
        print(f"ملف المعرفة مش موجود: {KNOWLEDGE}", file=sys.stderr)
        raise SystemExit(2)
    return KNOWLEDGE.read_text(encoding="utf-8")


def sections(text: str) -> dict[str, str]:
    out: dict[str, str] = {}
    current = ""
    for line in text.splitlines():
        if line.startswith("## "):
            current = line[3:].strip()
            out[current] = ""
        elif current:
            out[current] += line + "\n"
    return out


def pick_provider():
    for p in PROVIDERS:
        if os.environ.get(p["key_env"], "").strip():
            model = os.environ.get(f"{p['name'].upper()}_MODEL", "").strip() or p["model"]
            if not model:
                print(f"{p['name']}: حدد {p['name'].upper()}_MODEL (موديل آخره :free).", file=sys.stderr)
                raise SystemExit(2)
            return p, model
    return None, None


def demo_answer(question: str, kb: str) -> str:
    """بحث محلي: بيرتّب الأقسام بعدد الكلمات المطابقة، وبياخد أقوى قسمين."""
    secs = sections(kb)
    scored = []
    for name, words in TOPICS.items():
        score = sum(1 for w in words if w in question)
        if score and name in secs:
            scored.append((score, name))
    if not scored:
        return "المعلومة دي مش موجودة عندي، هحوّلك لفريق الدعم."
    scored.sort(reverse=True)
    parts = [line.strip()[2:].strip() for _, name in scored[:2] for line in secs[name].splitlines()
             if line.strip().startswith("- ")]
    return "من المعلومات المتاحة:\n" + "\n".join(f"- {p}" for p in parts[:4])


def live_answer(question: str, kb: str) -> str:
    provider, model = pick_provider()
    try:
        from openai import OpenAI
    except ImportError:
        print("باكدج openai مش متثبت:  pip install -r examples/requirements.txt", file=sys.stderr)
        raise SystemExit(2)

    client = OpenAI(api_key=os.environ[provider["key_env"]].strip(), base_url=provider["base_url"])
    resp = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": f"المعلومات المتاحة:\n{kb}\n\nسؤال العميل: {question}"},
        ],
        temperature=0.1,
    )
    return (resp.choices[0].message.content or "").strip()


def main() -> int:
    question = " ".join(sys.argv[1:]).strip() or DEFAULT_QUESTION
    kb = load_knowledge()

    print(f"سؤال العميل: {question}\n")

    if pick_provider()[0]:
        print("الرد (موديل حقيقي):\n" + live_answer(question, kb))
    else:
        print("(ديمو — مفيش مفتاح API، الرد من بحث محلي في الملف، مش من موديل)\n")
        print("الرد (ديمو):\n" + demo_answer(question, kb))

    print("\nالمصدر: examples/sales/data/knowledge.md — الوكيل مش مسموح له يجاوب من برّه.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
