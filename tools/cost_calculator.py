# -*- coding: utf-8 -*-
"""
حاسبة تكلفة تقديرية للوكيل.

بتاخد: عدد المحادثات شهريًا، عدد الرسائل في المحادثة، متوسط التوكنز داخل/خارج،
وسعر المليون توكن (داخل/خارج) — وبتطلع التكلفة الشهرية وتكلفة المحادثة الواحدة.

تنبيه مهم: الأسعار الافتراضية **أسعار مثال** (تاريخها مكتوب تحت) ومش أسعار حقيقية.
غيّرها بأسعار الموديل اللي بتستخدمه من صفحة الأسعار الرسمية للمزوّد.

التشغيل:
    python3 tools/cost_calculator.py
    python3 tools/cost_calculator.py --conversations 1000 --turns 6 \
        --input-tokens 800 --output-tokens 300 --price-in 0.15 --price-out 0.60
    python3 tools/cost_calculator.py --json
"""

import argparse
import json
import sys

# أسعار مثال فقط — مش أسعار حقيقية، ولا منسوبة لأي مزوّد.
# تاريخ ضبطها: ديسمبر ٢٠٢٥. غيّرها من صفحة الأسعار الرسمية.
EXAMPLE_PRICES_DATE = "ديسمبر ٢٠٢٥"


def compute(args):
    tokens_in = args.conversations * args.turns * args.input_tokens
    tokens_out = args.conversations * args.turns * args.output_tokens
    cost_in = tokens_in / 1_000_000 * args.price_in
    cost_out = tokens_out / 1_000_000 * args.price_out
    total = cost_in + cost_out
    per_conversation = total / args.conversations if args.conversations else 0
    return {
        "conversations": args.conversations,
        "turns": args.turns,
        "tokens_in": tokens_in,
        "tokens_out": tokens_out,
        "tokens_total": tokens_in + tokens_out,
        "cost_in": round(cost_in, 4),
        "cost_out": round(cost_out, 4),
        "total": round(total, 4),
        "per_conversation": round(per_conversation, 6),
        "price_in": args.price_in,
        "price_out": args.price_out,
        "prices_note": f"أسعار مثال ({EXAMPLE_PRICES_DATE}) — غيّرها بأسعار الموديل اللي بتستخدمه",
    }


def main(argv=None):
    p = argparse.ArgumentParser(
        description="حاسبة تكلفة تقديرية (الأسعار الافتراضية أمثلة، مش أسعار حقيقية)")
    p.add_argument("--conversations", type=int, default=1000, help="عدد المحادثات في الشهر")
    p.add_argument("--turns", type=int, default=6, help="عدد الرسائل (ذهاب وعودة) في المحادثة")
    p.add_argument("--input-tokens", type=int, default=800, help="متوسط التوكنز الداخلة في الرسالة")
    p.add_argument("--output-tokens", type=int, default=300, help="متوسط التوكنز الخارجة في الرسالة")
    p.add_argument("--price-in", type=float, default=0.15, help="سعر المليون توكن داخل (مثال)")
    p.add_argument("--price-out", type=float, default=0.60, help="سعر المليون توكن خارج (مثال)")
    p.add_argument("--json", action="store_true", help="اطبع النتيجة JSON")
    args = p.parse_args(argv)

    if args.conversations <= 0 or args.turns <= 0:
        print("عدد المحادثات والرسائل لازم يكون أكبر من صفر.", file=sys.stderr)
        return 2

    r = compute(args)
    if args.json:
        print(json.dumps(r, ensure_ascii=False, indent=2))
        return 0

    print("=" * 52)
    print("حاسبة تكلفة تقديرية للوكيل")
    print("=" * 52)
    print(f"محادثات/شهر:            {r['conversations']:,}")
    print(f"رسائل/محادثة:           {r['turns']:,}")
    print(f"توكنز داخل/رسالة:       {args.input_tokens:,}")
    print(f"توكنز خارج/رسالة:       {args.output_tokens:,}")
    print("-" * 52)
    print(f"إجمالي توكنز داخل:      {r['tokens_in']:,}")
    print(f"إجمالي توكنز خارج:      {r['tokens_out']:,}")
    print(f"إجمالي توكنز الشهر:     {r['tokens_total']:,}")
    print("-" * 52)
    print(f"سعر المليون داخل:       {r['price_in']}")
    print(f"سعر المليون خارج:       {r['price_out']}")
    print(f"تكلفة الداخل:           {r['cost_in']}")
    print(f"تكلفة الخارج:           {r['cost_out']}")
    print(f"الإجمالي الشهري:        {r['total']}")
    print(f"تكلفة المحادثة الواحدة: {r['per_conversation']}")
    print("-" * 52)
    print(f"ملاحظة: {r['prices_note']}.")
    print("التقدير ده مش بيشمل: استدعاءات الأدوات، الـ guardrails، أو الـ retries.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
