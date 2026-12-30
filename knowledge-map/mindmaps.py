#!/usr/bin/env python3
"""يولّد خرائط ذهنية SVG عربية (RTL) من knowledge-map/map.json.

الاستخدام:
    python3 knowledge-map/mindmaps.py           # يولّد الخرائط + فهرسها في assets/mindmaps/
    python3 knowledge-map/mindmaps.py --check   # يتحقق إن اللي على الديسك مطابق للي هيتولّد

الناتج (15 خريطة):
    - خريطة شاملة: الـ14 مرحلة بمفاهيم كل مرحلة (72 مفهوم).
    - خريطة لكل كورس من التسعة بمواضيعه.
    - خرائط أكبر 5 مفاهيم انتشارًا (بعدّ الكورسات اللي ظهرت فيها، وبعدين عدد
      مرات الظهور) بمواضع ظهورها في الكورسات ومتطلباتها.

مكتبة قياسية بس، والناتج deterministic: إعادة التشغيل بتطلع نفس الملفات
بالبايت (مفيش تواريخ ولا ترتيب عشوائي). الأسلوب البصري مكمل لدياجرامز
assets/ الحالية: خلفية بيضاء، خط Noto Sans Arabic، بوكسات مدورة بباليات
فاتحة، ونص direction=rtl.
"""
import json
import os
import re
import sys
from xml.sax.saxutils import escape

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
MAP_JSON = os.path.join(HERE, "map.json")
OUT_DIR = os.path.join(REPO, "assets", "mindmaps")

CREDIT = "من إعداد أحمد عبدالله"
FONT = "'Noto Sans Arabic','Segoe UI','Tahoma',sans-serif"
INK = "#0f172a"
GRAY = "#64748b"
LIGHT_GRAY = "#94a3b8"

# باليتة الدياجرامز الحالية في assets/ (fill فاتح + stroke)
PALETTE = [
    ("#eff6ff", "#60a5fa"),  # أزرق
    ("#f0fdf4", "#4ade80"),  # أخضر
    ("#fefce8", "#eab308"),  # أصفر
    ("#faf5ff", "#c084fc"),  # بنفسجي
    ("#fff7ed", "#fb923c"),  # برتقالي
    ("#ecfdf5", "#34d399"),  # نعناعي
    ("#fef2f2", "#f87171"),  # أحمر
    ("#fdf2f8", "#f472b6"),  # وردي
    ("#f0f9ff", "#38bdf8"),  # سماوي
    ("#f7fee7", "#a3e635"),  # ليموني
    ("#fffbeb", "#f59e0b"),  # كهرماني
    ("#eef2ff", "#818cf8"),  # نيلي
    ("#f0fdfa", "#2dd4bf"),  # تركوازي
    ("#fdf4ff", "#e879f9"),  # فوشيا
]
GRAY_PAIR = ("#f8fafc", "#94a3b8")

AR_DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def ar_num(n):
    """رقم بأرقام عربية مشرقية زي باقي الريبو."""
    return str(n).translate(AR_DIGITS)


# ---------------------------------------------------------------------------
# تقدير عرض النص ولفّه (من غير مكتبات خطوط)
# العوامل بالـem ومحافظة عمدًا (أوسع من الحقيقي) عشان النص ما يخرجش بره
# البوكس في أي متصفح؛ اتعايرت على Noto Sans Arabic.
# ---------------------------------------------------------------------------

def char_em(ch, bold):
    o = ord(ch)
    if ch == " ":
        return 0.30
    if 0x0600 <= o <= 0x06FF:  # عربي
        if 0x064B <= o <= 0x0652 or o == 0x0670:  # تشكيل
            return 0.05
        if ch == "ـ":  # تطويل
            return 0.35
        return 0.56 if bold else 0.52
    if ch.isupper():
        return 0.72
    if ch.islower():
        return 0.58
    if ch.isdigit():
        return 0.58
    return 0.38  # ترقيم ورموز


def text_width(s, size, bold=False):
    return sum(char_em(c, bold) for c in s) * size * 1.04


def wrap(s, max_w, size, bold=False):
    """يلف النص على أسطر بعرض أقصى max_w، بالكلمات."""
    words = s.split()
    if not words:
        return []
    lines, cur = [], words[0]
    for w in words[1:]:
        trial = cur + " " + w
        if text_width(trial, size, bold) <= max_w:
            cur = trial
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


# ---------------------------------------------------------------------------
# عقدة في الشجرة + التخطيط
# الشجرة RTL: الجذر على اليمين، وكل مستوى أعمق بيتحرك شمال.
# ---------------------------------------------------------------------------

class Node:
    __slots__ = ("title", "subs", "children", "pair", "title_size",
                 "sub_size", "dark", "badge", "w", "h", "x", "y",
                 "title_lines", "sub_lines")

    def __init__(self, title, subs=(), children=(), pair=GRAY_PAIR,
                 title_size=17, sub_size=14, dark=False, badge=None):
        self.title = title
        # subs: قائمة (نص, اتجاه) — الاتجاه "rtl" أو "ltr"
        self.subs = [(s, "rtl") if isinstance(s, str) else s for s in subs]
        self.children = list(children)
        self.pair = pair
        self.title_size = title_size
        self.sub_size = sub_size
        self.dark = dark
        self.badge = badge  # سطر مميز بلون الفرع (زي ★ الشرح الأساسي)
        self.w = self.h = self.x = self.y = 0
        self.title_lines = []
        self.sub_lines = []  # (سطر, اتجاه)

    def measure(self, width):
        self.w = width
        inner = width - 30
        self.title_lines = wrap(self.title, inner, self.title_size, bold=True)
        self.sub_lines = []
        for text, direction in self.subs:
            for line in wrap(text, inner, self.sub_size):
                self.sub_lines.append((line, direction))
        h = 18  # حشو رأسي
        h += len(self.title_lines) * self.title_size * 1.5
        if self.sub_lines:
            h += 3 + len(self.sub_lines) * self.sub_size * 1.5
        if self.badge:
            h += 3 + self.sub_size * 1.5
        self.h = max(h, 44)

    def subtree_height(self, gap):
        if not self.children:
            return self.h
        kids = sum(c.subtree_height(gap) for c in self.children)
        kids += gap * (len(self.children) - 1)
        return max(self.h, kids)

    def place(self, x_right, y_top, col_widths, col_gap, child_gap, depth=0):
        """x_right: الحافة اليمين لعمود المستوى ده. يرجع ارتفاع الشجرة الفرعية."""
        self.measure(col_widths[depth])
        self.x = x_right - self.w
        if not self.children:
            self.y = y_top
            return self.h
        child_x_right = self.x - col_gap
        cy = y_top
        spans = []
        for c in self.children:
            ch = c.place(child_x_right, cy, col_widths, col_gap,
                         child_gap, depth + 1)
            spans.append((cy, cy + ch))
            cy += ch + child_gap
        total = cy - child_gap - y_top
        # الجذر/الفرع في نص مدى ولاده رأسيًا
        center = (spans[0][0] + spans[-1][1]) / 2
        self.y = center - self.h / 2
        if self.y < y_top:  # بوكس الأب أطول من مدى الولاد: وسّع لتحت
            shift = y_top - self.y
            self._shift(shift, depth)
            total += shift
        return max(total, self.h)

    def _shift(self, dy, depth):
        self.y += dy
        for c in self.children:
            c._shift(dy, depth + 1)

    def walk(self):
        yield self
        for c in self.children:
            yield from c.walk()


def fmt(n):
    return str(int(round(n)))


def render(root, title, subtitle, col_widths, col_gap=76, child_gap=12):
    margin = 44
    header_h = 118
    footer_h = 58
    tree_w = sum(col_widths) + col_gap * (len(col_widths) - 1)
    width = margin * 2 + tree_w
    tree_h = root.place(width - margin, header_h, col_widths, col_gap, child_gap)
    height = header_h + tree_h + footer_h

    out = []
    out.append(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{fmt(width)}" '
        f'height="{fmt(height)}" viewBox="0 0 {fmt(width)} {fmt(height)}" '
        f'font-family="{FONT}">')
    out.append(f"<!-- {escape(title)} — {CREDIT} — مولّدة بـ knowledge-map/mindmaps.py من map.json -->")
    out.append(f'<rect width="{fmt(width)}" height="{fmt(height)}" fill="#ffffff"/>')
    out.append(
        f'<text x="{fmt(width / 2)}" y="52" text-anchor="middle" '
        f'font-size="30" font-weight="bold" fill="{INK}" direction="rtl">'
        f'{escape(title)}</text>')
    out.append(
        f'<text x="{fmt(width / 2)}" y="86" text-anchor="middle" '
        f'font-size="16" fill="{LIGHT_GRAY}" direction="rtl">'
        f'{escape(subtitle)}</text>')

    # الوصلات الأول (تحت البوكسات): منحنى من شمال الأب ليمين الابن
    for node in root.walk():
        x1 = node.x
        y1 = node.y + node.h / 2
        for c in node.children:
            x2 = c.x + c.w
            y2 = c.y + c.h / 2
            mx = (x1 + x2) / 2
            out.append(
                f'<path d="M {fmt(x1)} {fmt(y1)} C {fmt(mx)} {fmt(y1)}, '
                f'{fmt(mx)} {fmt(y2)}, {fmt(x2)} {fmt(y2)}" fill="none" '
                f'stroke="{c.pair[1]}" stroke-width="2.5" opacity="0.55"/>')

    for node in root.walk():
        fill, stroke = (INK, INK) if node.dark else node.pair
        out.append(
            f'<rect x="{fmt(node.x)}" y="{fmt(node.y)}" width="{fmt(node.w)}" '
            f'height="{fmt(node.h)}" rx="14" fill="{fill}" stroke="{stroke}" '
            f'stroke-width="2"/>')
        cx = node.x + node.w / 2
        title_color = "#ffffff" if node.dark else INK
        sub_color = "#cbd5e1" if node.dark else GRAY
        ty = node.y + 9 + node.title_size * 1.12
        for line in node.title_lines:
            out.append(
                f'<text x="{fmt(cx)}" y="{fmt(ty)}" text-anchor="middle" '
                f'font-size="{node.title_size}" font-weight="bold" '
                f'fill="{title_color}" direction="rtl">{escape(line)}</text>')
            ty += node.title_size * 1.5
        if node.sub_lines:
            ty += 3 - node.title_size * 0.38
            for line, direction in node.sub_lines:
                out.append(
                    f'<text x="{fmt(cx)}" y="{fmt(ty)}" text-anchor="middle" '
                    f'font-size="{node.sub_size}" fill="{sub_color}" '
                    f'direction="{direction}">{escape(line)}</text>')
                ty += node.sub_size * 1.5
        if node.badge:
            ty += 3 - node.title_size * 0.38 if not node.sub_lines else 0
            out.append(
                f'<text x="{fmt(cx)}" y="{fmt(ty)}" text-anchor="middle" '
                f'font-size="{node.sub_size}" font-weight="bold" '
                f'fill="{node.pair[1]}" direction="rtl">{escape(node.badge)}</text>')

    out.append(
        f'<text x="{fmt(width / 2)}" y="{fmt(height - 22)}" '
        f'text-anchor="middle" font-size="16" fill="{GRAY}" '
        f'direction="rtl">{CREDIT}</text>')
    out.append("</svg>")
    return "\n".join(out) + "\n", int(round(width)), int(round(height))


# ---------------------------------------------------------------------------
# بناء الخرائط من البيانات
# ---------------------------------------------------------------------------

def slug(name):
    s = re.sub(r"[()/:،,]", " ", name)
    return re.sub(r"\s+", "-", s.strip())


def build_maps(data):
    courses = data["courses"]
    stages = data["stages"]
    concepts = data["concepts"]
    topics = data["topics"]
    K = {k["id"]: k for k in concepts}
    T = {t["id"]: t for t in topics}
    C = {c["id"]: c for c in courses}
    course_topics = {c["id"]: [t for t in topics if t["course"] == c["id"]]
                     for c in courses}

    maps = []  # (filename, svg, w, h, عنوان عربي, وصف للفهرس)

    # (أ) الخريطة الشاملة: المراحل بمفاهيمها
    stage_nodes = []
    for i, s in enumerate(stages):
        pair = PALETTE[i % len(PALETTE)]
        leaves = [Node(K[kid]["name"], subs=[(K[kid]["en"], "ltr")],
                       pair=pair, title_size=17, sub_size=13)
                  for kid in s["concepts"]]
        stage_nodes.append(Node(
            f"المرحلة {s['n']}: {s['name']}", subs=[s["goal"]],
            children=leaves, pair=pair, title_size=19, sub_size=14))
    root = Node("خريطة معرفة وكلاء الذكاء الاصطناعي",
                subs=[f"{ar_num(len(stages))} مرحلة • {ar_num(len(concepts))} مفهوم"],
                children=stage_nodes, dark=True, title_size=23, sub_size=15)
    svg, w, h = render(
        root, "الخريطة الشاملة: ١٤ مرحلة و٧٢ مفهوم",
        f"من {ar_num(len(courses))} كورسات و{ar_num(len(topics))} موضوع — "
        "المراحل من الأساسيات للبيع والتشغيل",
        col_widths=[370, 410, 440], child_gap=10)
    maps.append(("00-الخريطة-الشاملة.svg", svg, w, h,
                 "الخريطة الشاملة",
                 f"الـ{ar_num(len(stages))} مرحلة كلها بمفاهيم كل مرحلة "
                 f"({ar_num(len(concepts))} مفهوم) وهدف كل مرحلة"))

    # (ب) خريطة لكل كورس بمواضيعه
    for ci, c in enumerate(courses):
        pair = PALETTE[ci % len(PALETTE)]
        leaves = []
        for t in course_topics[c["id"]]:
            subs = [(f"{t['id']} • {t['where']}", "ltr")]
            if t["concepts"]:
                subs.append(("، ".join(K[kid]["name"] for kid in t["concepts"]), "rtl"))
            leaves.append(Node(t["title"], subs=subs, pair=pair,
                               title_size=17, sub_size=13))
        videos = {1: "فيديو واحد", 2: "فيديوهين"}.get(
            c["videos"], f"{ar_num(c['videos'])} فيديو")
        root = Node(c["name"],
                    subs=[f"كورس {ar_num(int(c['id'][1:]))} • "
                          f"{ar_num(len(leaves))} موضوع • {videos}"],
                    children=leaves, dark=True, title_size=22, sub_size=15)
        title = f"خريطة كورس {ar_num(int(c['id'][1:]))}: {c['name']}"
        svg, w, h = render(root, title,
                           "المواضيع بالترتيب، وتحت كل موضوع توقيته والمفاهيم اللي بيغطيها",
                           col_widths=[390, 700], child_gap=10)
        maps.append((f"course-{c['id']}.svg", svg, w, h,
                     f"كورس {ar_num(int(c['id'][1:]))}: {c['name']}",
                     f"{ar_num(len(leaves))} موضوع"))

    # (ج) أكبر المفاهيم انتشارًا: بعدد الكورسات ثم عدد مرات الظهور
    def spread(k):
        return len({a.split("-")[0] for a in k["appearances"]})

    ranked = sorted(concepts, key=lambda k: (-spread(k), -len(k["appearances"]), k["id"]))
    top = ranked[:5]
    for k in top:
        branches = []
        if k["prereqs"]:
            leaves = [Node(K[p]["name"], subs=[(K[p]["en"], "ltr")],
                           pair=GRAY_PAIR, title_size=16, sub_size=13)
                      for p in k["prereqs"]]
            branches.append(Node("متطلبات قبلها", children=leaves,
                                 pair=GRAY_PAIR, title_size=18))
        by_course = {}
        for tid in k["appearances"]:
            by_course.setdefault(T[tid]["course"], []).append(T[tid])
        for ci, c in enumerate(courses):
            if c["id"] not in by_course:
                continue
            pair = PALETTE[ci % len(PALETTE)]
            leaves = []
            for t in by_course[c["id"]]:
                badge = "★ الشرح الأساسي" if t["id"] == k["primary"] else None
                leaves.append(Node(
                    t["title"], subs=[(f"{t['id']} • {t['where']}", "ltr")],
                    pair=pair, title_size=16, sub_size=13, badge=badge))
            branches.append(Node(
                f"كورس {ar_num(int(c['id'][1:]))}", subs=[c["name"]],
                children=leaves, pair=pair, title_size=18, sub_size=13))
        root = Node(k["name"],
                    subs=[(k["en"], "ltr"),
                          f"المجال: {k['domain']} • ظهر في {ar_num(spread(k))} كورسات "
                          f"({ar_num(len(k['appearances']))} موضع)",
                          # السهم في التدفق العربي بيشاور شمال
                          k["def"].replace("→", "←")],
                    children=branches, dark=True, title_size=23, sub_size=14)
        svg, w, h = render(
            root, f"مفهوم: {k['name']}",
            "مواضع ظهوره في الكورسات — ★ يعني الشرح الأساسي المعتمد",
            col_widths=[440, 400, 560], child_gap=10)
        maps.append((f"concept-{k['id']}-{slug(k['name'])}.svg", svg, w, h,
                     f"مفهوم: {k['name']}",
                     f"ظهر في {ar_num(spread(k))} كورسات "
                     f"({ar_num(len(k['appearances']))} موضع) — "
                     f"الشرح الأساسي {k['primary']}"))

    return maps, ranked


def build_readme(maps, data):
    overall = maps[0]
    course_maps = maps[1:10]
    concept_maps = maps[10:]
    lines = [
        "# خرائط ذهنية — Mindmaps",
        "",
        f"خرائط ذهنية عربية (RTL) مولّدة من [`knowledge-map/map.json`](../../knowledge-map/map.json): "
        f"{ar_num(len(data['stages']))} مرحلة، {ar_num(len(data['concepts']))} مفهوم، "
        f"{ar_num(len(data['courses']))} كورسات، {ar_num(len(data['topics']))} موضوع.",
        "",
        f"**{CREDIT}** — وكل خريطة مكتوب عليها كده.",
        "",
        "> الملفات دي مولّدة تلقائيًا بـ [`knowledge-map/mindmaps.py`](../../knowledge-map/mindmaps.py). "
        "ما تعدّلهاش بإيدك؛ عدّل البيانات أو السكريبت وولّد من جديد.",
        "",
        "## إعادة التوليد",
        "",
        "```bash",
        "python3 knowledge-map/mindmaps.py           # يولّد الخرائط والفهرس ده",
        "python3 knowledge-map/mindmaps.py --check   # يتحقق إن الناتج على الديسك محدّث",
        "```",
        "",
        "السكريبت مكتبة قياسية بس، والناتج deterministic: إعادة التشغيل بتطلع نفس الملفات بالبايت.",
        "",
        "## الخريطة الشاملة",
        "",
        "| الخريطة | المحتوى | الأبعاد |",
        "|---|---|---|",
        f"| [{overall[4]}]({overall[0]}) | {overall[5]} | {overall[2]}×{overall[3]} |",
        "",
        "## خرائط الكورسات",
        "",
        "كل خريطة فيها مواضيع الكورس بالترتيب، وتحت كل موضوع توقيته والمفاهيم اللي بيغطيها.",
        "",
        "| الخريطة | المواضيع | الأبعاد |",
        "|---|---|---|",
    ]
    for m in course_maps:
        lines.append(f"| [{m[4]}]({m[0]}) | {m[5]} | {m[2]}×{m[3]} |")
    lines += [
        "",
        "## خرائط أكبر المفاهيم انتشارًا",
        "",
        "أكبر ٥ مفاهيم بعدد الكورسات اللي ظهرت فيها (وبعدين بعدد مرات الظهور)، "
        "بمواضع ظهورها في كل كورس ومتطلباتها؛ ★ في الخريطة يعني الشرح الأساسي المعتمد.",
        "",
        "| الخريطة | الانتشار | الأبعاد |",
        "|---|---|---|",
    ]
    for m in concept_maps:
        lines.append(f"| [{m[4]}]({m[0]}) | {m[5]} | {m[2]}×{m[3]} |")
    lines.append("")
    return "\n".join(lines)


def main():
    check = "--check" in sys.argv[1:]
    with open(MAP_JSON, encoding="utf-8") as f:
        data = json.load(f)
    maps, ranked = build_maps(data)
    files = {m[0]: m[1] for m in maps}
    files["README.md"] = build_readme(maps, data)

    print("أكبر ٥ مفاهيم انتشارًا (كورسات/ظهور):")
    for k in ranked[:5]:
        n_courses = len({a.split("-")[0] for a in k["appearances"]})
        print(f"  {k['id']} {k['name']}: {n_courses} كورسات، "
              f"{len(k['appearances'])} ظهور، الأساسي {k['primary']}")

    if check:
        stale = []
        for name, content in sorted(files.items()):
            path = os.path.join(OUT_DIR, name)
            if not os.path.exists(path) or open(path, encoding="utf-8").read() != content:
                stale.append(name)
        extra = []
        if os.path.isdir(OUT_DIR):
            extra = [n for n in sorted(os.listdir(OUT_DIR)) if n not in files]
        if stale or extra:
            print("مش محدّث:", ", ".join(stale + [e + " (زائد)" for e in extra]))
            return 1
        print(f"تمام: {len(files)} ملف مطابق للي هيتولّد.")
        return 0

    os.makedirs(OUT_DIR, exist_ok=True)
    for name, content in files.items():
        with open(os.path.join(OUT_DIR, name), "w", encoding="utf-8") as f:
            f.write(content)
    for m in maps:
        print(f"  assets/mindmaps/{m[0]}  {m[2]}x{m[3]}")
    print(f"اتولّد {len(maps)} خريطة + README.md في assets/mindmaps/")
    return 0


if __name__ == "__main__":
    sys.exit(main())
