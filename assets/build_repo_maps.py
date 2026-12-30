#!/usr/bin/env python3
"""يولّد خريطتين ذهنيتين SVG عربيتين (RTL) بيشرحوا تنظيم الريبو نفسه.

الاستخدام:
    python3 assets/build_repo_maps.py           # يولّد الخريطتين في assets/
    python3 assets/build_repo_maps.py --check   # يتحقق إن اللي على الديسك مطابق

الناتج:
    - 03-الريبو-متنظم-ازاي.svg: المركز هو الريبو، وستة فروع بمحتواها
      ومساراتها الفعلية، عشان الزائر يعرف كل محتوى مكانه فين.
    - 04-تتنقل-ازاي-حسب-هدفك.svg: ستة مسارات زائر حسب الهدف، وكل مسار
      بيودي على أنهي أقسام بالترتيب (من اليمين لليسار).

مكتبة قياسية بس، والناتج deterministic. الأسلوب البصري مكمل لدياجرامز
assets/ والخرائط المعرفية في assets/mindmaps/: خلفية بيضاء، خط
Noto Sans Arabic، بوكسات مدورة بباليات فاتحة، ونص direction=rtl.
دي خرائط تنظيم الريبو، مش بديل عن الخرائط المعرفية الـ15.
"""
import os
import sys
from xml.sax.saxutils import escape

HERE = os.path.dirname(os.path.abspath(__file__))
CREDIT = "من إعداد أحمد عبدالله"
FONT = "'Noto Sans Arabic','Segoe UI','Tahoma',sans-serif"
INK = "#0f172a"
GRAY = "#64748b"
LIGHT_GRAY = "#94a3b8"
ARROW = "#6b7280"

# باليتة الدياجرامز الحالية في assets/ (fill فاتح + stroke)
PALETTE = [
    ("#eff6ff", "#60a5fa"),  # أزرق
    ("#f0fdf4", "#4ade80"),  # أخضر
    ("#fefce8", "#eab308"),  # أصفر
    ("#faf5ff", "#c084fc"),  # بنفسجي
    ("#fff7ed", "#fb923c"),  # برتقالي
    ("#ecfdf5", "#34d399"),  # نعناعي
]

# خريطة التنظيم: ستة فروع، كل فرع (عنوان، سطر تعريف، [(اسم، مسار/وصف)])
# الترتيب: أول تلاتة على اليمين (بداية القراءة)، وآخر تلاتة على الشمال.
GROUPS = [
    ("اتعلّم", "المحتوى التعليمي نفسه وترتيبه", [
        ("الكورسات التسعة — ١٥٥ موضوع", "courses/"),
        ("خريطة المعرفة — ٧٢ مفهوم في ١٤ مرحلة", "knowledge-map/"),
        ("خطط دراسة أسبوعية — ٤ مسارات", "study-plans/ + LEARNING-PATH.md"),
        ("محاور كورس سارة والمصطلحات", "topics/ + glossary.md"),
    ]),
    ("طبّق بإيدك", "كود وتمارين ومشاريع جاهزة للتجربة", [
        ("٢٧ مثال بايثون شغال من غير مفتاح", "examples/"),
        ("تمارين واختبارات الـ١٤ مرحلة بحلولها", "exercises/"),
        ("خمسة مشاريع capstone متدرجة", "projects/"),
        ("قوالب جاهزة وإعداد المزوّد", "templates/ + setup/"),
    ]),
    ("افهم وقارن وراجع", "تجميع عبر الكورسات ومراجعة سريعة", [
        ("صفحة موحدة لكل مفهوم من الـ٧٢", "concepts/"),
        ("٨ جداول مقارنة وقرار", "comparisons/"),
        ("١٥ خريطة ذهنية معرفية", "assets/mindmaps/"),
        ("١٤٠ كارت Anki وملخص كل مرحلة", "flashcards/ + cheat-sheets/"),
    ]),
    ("مثال حي كامل", "تطبيق حقيقي مبني بمفاهيم الريبو", [
        ("وكيل خدمة عملاء وبيع شغال دلوقتي", "eyb-agent-console.pages.dev"),
        ("ازاي اتبنى خطوة بخطوة", "console/case-study.md"),
        ("الكود: صفحة عامة + لوحة أدمن", "console/"),
        ("توثيق كل جزء في التطبيق", "console/docs/"),
    ]),
    ("تصفّح وانشر", "نفس المحتوى كموقع قابل للبحث", [
        ("الموقع العربي: بحث وفلترة وتقدم", "lisa-eyb-work.github.io/ai-agents-arabic-notes"),
        ("ناتج البناء الجاهز للنشر", "docs/"),
        ("مولّد الموقع من ملفات الريبو", "site/build_site.py"),
        ("حل المشاكل الشائعة", "TROUBLESHOOTING.md"),
    ]),
    ("جودة وتوليد", "ازاي المحتوى بيتبني وبيتفحص", [
        ("فحص روابط وأرقام ورابط الإيجنت", "tools/check_quality.py"),
        ("مولّدات الخرائط والمفاهيم والموقع", "mindmaps.py + build_pages.py + build_site.py"),
        ("حاسبة تكلفة الموديلات", "tools/cost_calculator.py"),
        ("قواعد إضافة كورس جديد", "courses/README.md"),
    ]),
]

# خريطة التنقل: (هدف الزائر، سطر تعريف، [(خطوة، مسار)]) — التدفق يمين ← شمال
PATHS = [
    ("عايز أتعلم من الصفر", "ابدأ خفيف وبعدين امشِ على الخطة", [
        ("بداية سريعة حسب وقتك", "LEARNING-PATH.md"),
        ("خطة المبتدئ الأسبوعية", "study-plans/beginner.md"),
        ("كورس سارة غانم من الصفر", "courses/course-02-…/"),
        ("تمارين كل مرحلة بحلولها", "exercises/"),
    ]),
    ("عايز أبني وكيل", "ترتيب تعلّم واحد بدل تسع ترتيبات", [
        ("مسار الـ١٤ مرحلة بالترتيب", "knowledge-map/learning-path.md"),
        ("خطة باني الوكلاء", "study-plans/agent-builder.md"),
        ("أمثلة شغالة لكل كورس", "examples/"),
        ("مشاريع capstone متدرجة", "projects/"),
    ]),
    ("عايز أبيع وكلاء", "من الفكرة لأول عميل", [
        ("خطة البيع الأسبوعية", "study-plans/selling.md"),
        ("كورس بيع وبناء الوكلاء", "courses/course-10-…/"),
        ("أمثلة البيع العملية", "examples/sales/"),
        ("مشروع وكيل المبيعات", "projects/05-sales-agent.md"),
    ]),
    ("بدوّر على مفهوم", "تعريف موحد ومواضع ظهوره", [
        ("صفحة المفهوم الموحدة", "concepts/"),
        ("المفهوم في خريطة المعرفة", "knowledge-map/concepts.md"),
        ("المصطلح بالعربي والإنجليزي", "glossary.md"),
        ("مقارنات: أختار إيه وامتى", "comparisons/"),
    ]),
    ("عايز أطبّق عملي", "شغّل وعدّل وابنِ بنفسك", [
        ("أمثلة بايثون بوضع ديمو", "examples/"),
        ("تمارين تطبيقية بمعايير قبول", "exercises/"),
        ("مشروع كامل بمعايير تقييم", "projects/"),
        ("قوالب جاهزة للنسخ", "templates/"),
    ]),
    ("عايز أشوف مثال حي", "وكيل شغال وازاي اتبنى", [
        ("جرّب الإيجنت الحي", "eyb-agent-console.pages.dev"),
        ("دراسة حالة البناء", "console/case-study.md"),
        ("الكود نفسه", "console/"),
        ("توثيق كل جزء", "console/docs/"),
    ]),
]


def text(x, y, s, size, fill=INK, bold=False, direction="rtl", anchor="middle"):
    weight = ' font-weight="bold"' if bold else ""
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-size="{size}"'
            f'{weight} fill="{fill}" direction="{direction}">{escape(s)}</text>')


def header(w, title, subtitle):
    return [
        text(w // 2, 62, title, 34, bold=True),
        text(w // 2, 98, subtitle, 17, fill=LIGHT_GRAY),
    ]


def footer(w, h):
    return [text(w // 2, h - 28, CREDIT, 16, fill=LIGHT_GRAY)]


def svg_doc(w, h, body):
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" '
        f'viewBox="0 0 {w} {h}" font-family="{FONT}">',
        f'<rect width="{w}" height="{h}" fill="#ffffff"/>',
        '<defs><marker id="arw" viewBox="0 0 10 10" refX="9" refY="5" '
        'markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
        f'<path d="M 0 0 L 10 5 L 0 10 z" fill="{ARROW}"/></marker></defs>',
    ]
    parts += body
    parts.append("</svg>")
    return "\n".join(parts) + "\n"


def organization_map():
    w, h = 1680, 1180
    body = header(w, "الريبو متنظّم إزاي؟",
                  "كل محتوى مكانه فين — ستة فروع حوالين الريبو، وكل سطر بمساره الفعلي")
    card_w, card_h, gap = 500, 290, 40
    top = 150
    right_x = w - 60 - card_w
    left_x = 60
    centers = []
    for i, (title, sub, rows) in enumerate(GROUPS):
        fill, stroke = PALETTE[i]
        col = i // 3  # 0 يمين، 1 شمال
        row = i % 3
        x = right_x if col == 0 else left_x
        y = top + row * (card_h + gap)
        centers.append((x, y))
        body.append(f'<rect x="{x}" y="{y}" width="{card_w}" height="{card_h}" rx="18" '
                    f'fill="{fill}" stroke="{stroke}" stroke-width="2.5"/>')
        cx = x + card_w // 2
        body.append(text(cx, y + 44, title, 26, bold=True))
        body.append(text(cx, y + 72, sub, 15, fill=GRAY))
        ry = y + 112
        for name, path in rows:
            body.append(text(cx, ry, name, 19))
            body.append(text(cx, ry + 24, path, 14, fill=GRAY, direction="ltr"))
            ry += 46
    # المركز
    cw, ch = 320, 170
    cx0, cy0 = (w - cw) // 2, (h - ch) // 2 + 20
    # وصلات من المركز لكل كارت (تحت الكروت والمركز)
    links = []
    ccx, ccy = w // 2, cy0 + ch // 2
    for i, (x, y) in enumerate(centers):
        stroke = PALETTE[i][1]
        edge_x = x if x > ccx else x + card_w
        edge_y = y + card_h // 2
        start_x = cx0 + cw if x > ccx else cx0
        links.append(
            f'<path d="M {start_x} {ccy} C {(start_x + edge_x) // 2} {ccy}, '
            f'{(start_x + edge_x) // 2} {edge_y}, {edge_x} {edge_y}" '
            f'fill="none" stroke="{stroke}" stroke-width="3"/>')
    body = body[:2] + links + body[2:]
    body.append(f'<rect x="{cx0}" y="{cy0}" width="{cw}" height="{ch}" rx="22" '
                f'fill="#0f172a" stroke="#0f172a" stroke-width="2.5"/>')
    body.append(text(ccx, cy0 + 58, "وكلاء الذكاء الاصطناعي", 27, fill="#ffffff", bold=True))
    body.append(text(ccx, cy0 + 94, "ملاحظات وشرح بالعربي", 19, fill="#cbd5e1"))
    body.append(text(ccx, cy0 + 130, "٩ كورسات · ١٥٥ موضوع · ٧٢ مفهوم", 16, fill="#94a3b8"))
    body += footer(w, h)
    return svg_doc(w, h, body)


def navigation_map():
    w, h = 1680, 1260
    body = header(w, "تتنقّل إزاي حسب هدفك؟",
                  "اختار هدفك وامشِ على مساره من اليمين لليسار — كل خطوة بمسارها في الريبو")
    lane_h, lane_gap, top = 150, 26, 150
    goal_w = 320
    goal_x = w - 60 - goal_w
    step_w, step_gap = 252, 52
    steps_right = goal_x - 70  # الحافة اليمنى لأول خطوة
    for i, (goal, sub, steps) in enumerate(PATHS):
        fill, stroke = PALETTE[i]
        y = top + i * (lane_h + lane_gap)
        cy = y + lane_h // 2
        # بوكس الهدف
        body.append(f'<rect x="{goal_x}" y="{y}" width="{goal_w}" height="{lane_h}" rx="18" '
                    f'fill="{fill}" stroke="{stroke}" stroke-width="2.5"/>')
        body.append(text(goal_x + goal_w // 2, cy - 8, goal, 25, bold=True))
        body.append(text(goal_x + goal_w // 2, cy + 28, sub, 15, fill=GRAY))
        # الخطوات من اليمين لليسار
        prev_left = goal_x
        for j, (name, path) in enumerate(steps):
            sx = steps_right - (j + 1) * step_w - j * step_gap
            body.append(f'<line x1="{prev_left - 8}" y1="{cy}" x2="{sx + step_w + 10}" y2="{cy}" '
                        f'stroke="{ARROW}" stroke-width="2.5" marker-end="url(#arw)"/>')
            body.append(f'<rect x="{sx}" y="{y + 12}" width="{step_w}" height="{lane_h - 24}" rx="14" '
                        f'fill="#ffffff" stroke="{stroke}" stroke-width="2"/>')
            body.append(text(sx + step_w // 2, cy - 6, name, 18))
            body.append(text(sx + step_w // 2, cy + 24, path, 13.5, fill=GRAY, direction="ltr"))
            prev_left = sx
    body += footer(w, h)
    return svg_doc(w, h, body)


OUTPUTS = [
    ("03-الريبو-متنظم-ازاي.svg", organization_map),
    ("04-تتنقل-ازاي-حسب-هدفك.svg", navigation_map),
]


def main():
    check = "--check" in sys.argv[1:]
    bad = 0
    for name, build in OUTPUTS:
        content = build()
        path = os.path.join(HERE, name)
        if check:
            current = open(path, encoding="utf-8").read() if os.path.exists(path) else None
            if current != content:
                print(f"مختلف: {name}")
                bad += 1
            else:
                print(f"مطابق: {name}")
        else:
            with open(path, "w", encoding="utf-8") as f:
                f.write(content)
            print(f"اتولّد: assets/{name}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
