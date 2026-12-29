#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مولّد موقع ستاتيك عربي (RTL) للريبو — من غير أي مكتبة خارجية.

بيقرا `knowledge-map/map.json` (المصدر الوحيد للحقيقة) + ملفات الماركداون في
`courses/` و`glossary.md`، وبيطلع موقع كامل في `site/dist/`:

    index.html            الرئيسية: إحصائيات + بحث فوري + الكورسات + المراحل
    topics/<id>.html      صفحة لكل موضوع (١٥٥)
    concepts/<id>.html    صفحة لكل مفهوم (٧٢)
    courses/<id>.html     صفحة لكل كورس (٩)
    path.html             مسار التعلّم (١٤ مرحلة)
    glossary.html         المصطلحات

الاستخدام:
    python3 site/build.py            # يبني الموقع
    python3 site/build.py --check    # يبني ويتحقق: عدد الصفحات + كل لينك داخلي + ماركداون ناقص

ليه؟ الخطوة الرابعة في `knowledge-map/README.md` هي «موقع». الترابط بين
الكورسات (موضوع ← مفهوم ← مرحلة) أقوى حاجة في الريبو، ومش باين في تصفح GitHub.
"""
import html
import json
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
DIST = os.path.join(HERE, "dist")
ASSETS = os.path.join(HERE, "assets")
MAP_PATH = os.path.join(REPO, "knowledge-map", "map.json")
GH = "https://github.com/lisa-eyb-work/ai-agents-arabic-notes"
GH_BLOB = GH + "/blob/main/"
GH_RAW = GH + "/raw/main/"
SITE_NAME = "ملاحظات AI Agents بالعربي"

# ---------------------------------------------------------------------------
# ١) البيانات
# ---------------------------------------------------------------------------
DATA = json.load(open(MAP_PATH, encoding="utf-8"))
COURSES = DATA["courses"]
TOPICS = DATA["topics"]
CONCEPTS = DATA["concepts"]
STAGES = DATA["stages"]

COURSE_BY_ID = {c["id"]: c for c in COURSES}
TOPIC_BY_ID = {t["id"]: t for t in TOPICS}
CONCEPT_BY_ID = {c["id"]: c for c in CONCEPTS}
COURSE_ORDER = {c["id"]: i for i, c in enumerate(COURSES)}

# مصدر كل موضوع على الديسك، عشان اللينكات الداخلية في الماركداون تتحوّل لصفحات
SOURCE_TO_TOPIC = {}
for _t in TOPICS:
    _c = COURSE_BY_ID[_t["course"]]
    _p = os.path.normpath(os.path.join("courses", _c["dir"], _t["file"]))
    SOURCE_TO_TOPIC[_p] = _t["id"]

COURSE_README = {}
for _c in COURSES:
    COURSE_README[os.path.normpath(os.path.join("courses", _c["dir"], "README.md"))] = _c["id"]

TOPICS_OF_CONCEPT = {k: [] for k in CONCEPT_BY_ID}
for _c in CONCEPTS:
    for _tid in _c.get("appearances", []):
        if _tid in TOPIC_BY_ID:
            TOPICS_OF_CONCEPT[_c["id"]].append(_tid)
for _k in TOPICS_OF_CONCEPT:
    TOPICS_OF_CONCEPT[_k].sort(key=lambda tid: (COURSE_ORDER[TOPIC_BY_ID[tid]["course"]], tid))

CUR_DIR = [""]  # مجلد الملف اللي بيترند دلوقتي (نسبي لجذر الريبو)
OUT_PREFIX = [""]  # بادئة اللينكات حسب عمق الصفحة اللي بتتكتب

# ---------------------------------------------------------------------------
# ٢) أدوات صغيرة
# ---------------------------------------------------------------------------
def esc(s):
    return html.escape(s, quote=False)


def slug(s):
    s = re.sub(r"[^\w\u0600-\u06FF\s-]", "", s.strip(), flags=re.UNICODE)
    s = re.sub(r"\s+", "-", s)
    return s.strip("-") or "section"


def fix_url(url):
    """بيحوّل أي لينك في الماركداون لوجهته الصح في الموقع أو على GitHub."""
    url = url.strip()
    if not url or url.startswith(("#", "http://", "https://", "mailto:", "tel:", "data:")):
        return url
    path, _, frag = url.partition("#")
    target = os.path.normpath(os.path.join(CUR_DIR[0], path)) if path else ""
    suffix = ("#" + frag) if frag else ""
    if not path:
        return suffix or "#"
    if path.endswith(".md"):
        if target in SOURCE_TO_TOPIC:
            return OUT_PREFIX[0] + "topics/%s.html%s" % (SOURCE_TO_TOPIC[target].lower(), suffix)
        if target in COURSE_README:
            return OUT_PREFIX[0] + "courses/%s.html%s" % (COURSE_README[target], suffix)
        if target == "glossary.md":
            return OUT_PREFIX[0] + "glossary.html%s" % suffix
        return GH_BLOB + target.replace(os.sep, "/") + suffix
    # صور وأي ملف تاني: خام من GitHub
    return GH_RAW + target.replace(os.sep, "/") + suffix


def ar_num(n):
    return str(n).translate(str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩"))


# ---------------------------------------------------------------------------
# ٣) ماركداون ← HTML
# ---------------------------------------------------------------------------
CODE_STASH = []


def keep(s):
    CODE_STASH.append(s)
    return "\x00%d\x00" % (len(CODE_STASH) - 1)


def restore(s):
    for i, v in enumerate(CODE_STASH):
        s = s.replace("\x00%d\x00" % i, v)
    CODE_STASH.clear()
    return s


def inline(text):
    text = esc(text)
    text = re.sub(r"`([^`]+)`", lambda m: keep("<code>%s</code>" % m.group(1)), text)
    text = re.sub(
        r"!\[([^\]]*)\]\(([^)\s]+)\)",
        lambda m: keep('<img src="%s" alt="%s" loading="lazy">' % (fix_url(m.group(2)), m.group(1))),
        text,
    )
    text = re.sub(
        r"\[([^\]]+)\]\(([^)\s]+)\)",
        lambda m: '<a href="%s">%s</a>' % (fix_url(m.group(2)), inline_plain(m.group(1))),
        text,
    )
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![\w*])\*([^*\n]+)\*(?![\w*])", r"<em>\1</em>", text)
    text = re.sub(r"~~([^~]+)~~", r"<del>\1</del>", text)
    return restore(text)


def inline_plain(text):
    """نص جوه لينك: بولد/كود بس، من غير لينكات متداخلة."""
    text = esc(text)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    return text


TABLE_SEP = re.compile(r"^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$")
HEADING = re.compile(r"^(#{1,6})\s+(.*)$")
UL = re.compile(r"^\s*[-*+]\s+(.*)$")
OL = re.compile(r"^\s*\d+[.)]\s+(.*)$")
HR = re.compile(r"^\s*(---+|\*\*\*+|___+)\s*$")
WRAPPER = re.compile(r"^\s*</?div[^>]*>\s*$")


def cells(row):
    row = row.strip()
    if row.startswith("|"):
        row = row[1:]
    if row.endswith("|"):
        row = row[:-1]
    return [c.strip() for c in row.split("|")]


def md_to_html(text, headings=None):
    lines = text.replace("\r\n", "\n").split("\n")
    out, i, n = [], 0, len(lines)
    while i < n:
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        # صندوق الكود
        m = re.match(r"^\s*```(\w*)\s*$", line)
        if m:
            lang = m.group(1)
            buf, i = [], i + 1
            while i < n and not re.match(r"^\s*```\s*$", lines[i]):
                buf.append(lines[i])
                i += 1
            i += 1
            cls = ' class="lang-%s"' % lang if lang else ""
            out.append("<pre><code%s>%s</code></pre>" % (cls, esc("\n".join(buf))))
            continue
        # عنوان
        m = HEADING.match(line)
        if m:
            level = len(m.group(1))
            txt = m.group(2).strip()
            sid = slug(re.sub(r"[`*_]", "", txt))
            if headings is not None and level == 2:
                headings.append((level, txt, sid))
            out.append('<h%d id="%s">%s</h%d>' % (level, sid, inline(txt), level))
            i += 1
            continue
        # جدول
        if "|" in line and i + 1 < n and TABLE_SEP.match(lines[i + 1]):
            head = cells(line)
            aligns = []
            for c in cells(lines[i + 1]):
                c = c.strip()
                aligns.append("center" if c.startswith(":") and c.endswith(":") else ("left" if c.startswith(":") else ("right" if c.endswith(":") else "")))
            i += 2
            body = []
            while i < n and "|" in lines[i] and lines[i].strip():
                body.append(cells(lines[i]))
                i += 1
            th = "".join(
                '<th%s>%s</th>' % (' style="text-align:%s"' % aligns[j] if j < len(aligns) and aligns[j] else "", inline(c))
                for j, c in enumerate(head)
            )
            rows = []
            for r in body:
                tds = "".join(
                    '<td%s>%s</td>' % (' style="text-align:%s"' % aligns[j] if j < len(aligns) and aligns[j] else "", inline(c))
                    for j, c in enumerate(r)
                )
                rows.append("<tr>%s</tr>" % tds)
            out.append('<div class="tw"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % (th, "".join(rows)))
            continue
        # فاصل
        if HR.match(line):
            out.append("<hr>")
            i += 1
            continue
        # اقتباس
        if line.lstrip().startswith(">"):
            buf = []
            while i < n and lines[i].lstrip().startswith(">"):
                buf.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            out.append("<blockquote>%s</blockquote>" % md_to_html("\n".join(buf)))
            continue
        # قوايم
        if UL.match(line) or OL.match(line):
            ordered = bool(OL.match(line))
            pat = OL if ordered else UL
            items = []
            while i < n and pat.match(lines[i]):
                items.append(pat.match(lines[i]).group(1))
                i += 1
                # بنود فرعية متسطرة
                while i < n and lines[i].startswith(("  ", "\t")) and lines[i].strip():
                    items[-1] += " " + lines[i].strip()
                    i += 1
            tag = "ol" if ordered else "ul"
            out.append("<%s>%s</%s>" % (tag, "".join("<li>%s</li>" % inline(x) for x in items), tag))
            continue
        # HTML خام (زي غلاف <div dir="rtl">) — بنشيله، الصفحة RTL أصلًا
        if WRAPPER.match(line):
            i += 1
            continue
        if line.lstrip().startswith("<"):
            buf = []
            while i < n and lines[i].strip():
                buf.append(lines[i])
                i += 1
            out.append("\n".join(buf))
            continue
        # فقرة
        buf = [line]
        i += 1
        while i < n and lines[i].strip() and not (
            HEADING.match(lines[i])
            or HR.match(lines[i])
            or UL.match(lines[i])
            or OL.match(lines[i])
            or lines[i].lstrip().startswith((">", "<", "```"))
            or ("|" in lines[i] and i + 1 < n and TABLE_SEP.match(lines[i + 1]))
        ):
            buf.append(lines[i])
            i += 1
        out.append("<p>%s</p>" % inline(" ".join(x.strip() for x in buf)))
    return "\n".join(out)


def render_file(repo_rel, headings=None):
    path = os.path.join(REPO, repo_rel)
    CUR_DIR[0] = os.path.dirname(repo_rel)
    text = open(path, encoding="utf-8").read()
    return md_to_html(text, headings)


# ---------------------------------------------------------------------------
# ٤) هيكل الصفحة
# ---------------------------------------------------------------------------
NAV = [
    ("index.html", "الرئيسية"),
    ("path.html", "مسار التعلّم"),
    ("index.html#courses", "الكورسات"),
    ("index.html#concepts", "المفاهيم"),
    ("glossary.html", "المصطلحات"),
]


def shell(title, body, prefix="", desc=""):
    nav = "".join(
        '<a href="%s%s">%s</a>' % (prefix, href, esc(label)) for href, label in NAV
    )
    return """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — {site}</title>
<meta name="description" content="{desc}">
<link rel="stylesheet" href="{p}assets/style.css">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧭</text></svg>">
</head>
<body>
<a class="skip" href="#main">تخطَّ للشرح</a>
<header class="top">
  <a class="brand" href="{p}index.html"><span class="logo">◆</span> {site}</a>
  <nav class="mainnav">{nav}</nav>
</header>
<main id="main">
{body}
</main>
<footer class="bottom">
  <p>ملاحظات وشرح من إعداد <strong>أحمد عبدالله</strong>، مبني على تفريغ فيديوهات الكورسات.
  المحتوى بترخيص <a href="https://creativecommons.org/licenses/by/4.0/deed.ar">CC BY 4.0</a>، والكود بترخيص MIT.</p>
  <p>الموقع مولّد من <code>knowledge-map/map.json</code> — <a href="{gh}">الريبو على GitHub</a></p>
</footer>
</body>
</html>
""".format(title=esc(title), site=SITE_NAME, desc=esc(desc or "ملاحظات وشرح عربي لكورسات AI Agents"), p=prefix, nav=nav, body=body, gh=GH)


def chips(ids, prefix):
    return "".join(
        '<a class="chip" href="%sconcepts/%s.html">%s</a>' % (prefix, cid.lower(), esc(CONCEPT_BY_ID[cid]["name"]))
        for cid in ids
        if cid in CONCEPT_BY_ID
    )


def topic_link(tid, prefix="../"):
    t = TOPIC_BY_ID[tid]
    c = COURSE_BY_ID[t["course"]]
    return '<a class="tlink" href="%stopics/%s.html"><span class="tid">%s</span> %s <span class="tcourse">%s</span></a>' % (
        prefix, tid.lower(), esc(tid), esc(t["title"]), esc(c["name"])
    )


# ---------------------------------------------------------------------------
# ٥) الصفحات
# ---------------------------------------------------------------------------
def build_index():
    stats = [
        (ar_num(len(COURSES)), "كورس"),
        (ar_num(len(TOPICS)), "موضوع"),
        (ar_num(len(CONCEPTS)), "مفهوم"),
        (ar_num(len(STAGES)), "مرحلة تعلّم"),
    ]
    stat_html = "".join('<div class="stat"><b>%s</b><span>%s</span></div>' % (v, k) for v, k in stats)

    course_cards = []
    for c in COURSES:
        course_cards.append(
            """<a class="card" href="courses/{cid}.html">
  <h3>{name}</h3>
  <p class="meta">{videos} فيديو · {topics} موضوع · {dur}</p>
</a>""".format(
                cid=c["id"], name=esc(c["name"]), videos=ar_num(c["videos"]), topics=ar_num(c["topics"]), dur=esc(c["duration"])
            )
        )

    concept_cards = []
    for k in CONCEPTS:
        concept_cards.append(
            '<a class="kchip" href="concepts/%s.html" title="%s">%s<small>%s موضع</small></a>'
            % (k["id"].lower(), esc(k.get("def", "")), esc(k["name"]), ar_num(len(TOPICS_OF_CONCEPT[k["id"]])))
        )

    search = [
        {"t": t["title"], "u": "topics/%s.html" % t["id"].lower(), "c": COURSE_BY_ID[t["course"]]["name"], "k": [CONCEPT_BY_ID[x]["name"] for x in t.get("concepts", []) if x in CONCEPT_BY_ID]}
        for t in TOPICS
    ]
    search += [
        {"t": k["name"], "u": "concepts/%s.html" % k["id"].lower(), "c": "مفهوم", "k": [k.get("en", "")]}
        for k in CONCEPTS
    ]
    search_json = json.dumps(search, ensure_ascii=False).replace("</", "<\\/")

    body = """
<section class="hero">
  <h1>كل كورسات AI Agents في مكان واحد، مترابطة</h1>
  <p class="lead">الريبو ده فيه {nc} كورسات بالعربي، مش أرشيف فيديوهات: كل موضوع مربوط بالمفاهيم اللي بيغطيها،
  والمتطلب اللي قبله، والمرحلة اللي بيقع فيها في مسار التعلّم.</p>
  <div class="stats">{stats}</div>
</section>

<section id="search" class="searchbox">
  <label for="q">دوّر على موضوع أو مفهوم</label>
  <input id="q" type="search" placeholder="اكتب كلمة… زي: RAG، الذاكرة، tools" autocomplete="off">
  <ul id="results" class="results" hidden></ul>
  <p class="hint" id="hint">البحث فوري في {nt} موضوع و{nk} مفهوم — من غير سيرفر.</p>
</section>

<section id="courses">
  <h2>الكورسات</h2>
  <div class="grid">{courses}</div>
</section>

<section id="concepts">
  <h2>المفاهيم ({nk})</h2>
  <p class="hint">المفهوم هو الفكرة اللي بتتكرر بين الكورسات. اضغط على أي مفهوم تشوف كل المواضيع اللي بتشرحه.</p>
  <div class="kcloud">{concepts}</div>
</section>

<section id="path">
  <h2>مسار التعلّم</h2>
  <p class="hint">ترتيب واحد بدل ترتيب منفصل لكل كورس: {ns} مراحل، كل مرحلة فيها المفاهيم اللي محتاجها والموضوع اللي تقرا منه.</p>
  <p><a class="btn" href="path.html">افتح المسار كامل</a></p>
</section>
""".format(
        nc=ar_num(len(COURSES)),
        stats=stat_html,
        nt=ar_num(len(TOPICS)),
        nk=ar_num(len(CONCEPTS)),
        ns=ar_num(len(STAGES)),
        courses="".join(course_cards),
        concepts="".join(concept_cards),
    )
    body += '<script>window.SEARCH=%s;</script>\n<script src="assets/app.js" defer></script>' % search_json
    return shell("الرئيسية", body)


def build_topic(t):
    c = COURSE_BY_ID[t["course"]]
    src = os.path.normpath(os.path.join("courses", c["dir"], t["file"]))
    headings = []
    OUT_PREFIX[0] = "../"
    content = render_file(src, headings)
    # عنوان الصفحة فوق أصلاً، فبنشيل أول h1 من الملف عشان ميتكررش
    content = re.sub(r"<h1[^>]*>.*?</h1>", "", content, count=1)
    toc = ""
    if len(headings) >= 4:
        toc = '<nav class="toc"><b>على الصفحة</b><ul>%s</ul></nav>' % "".join(
            '<li class="h%d"><a href="#%s">%s</a></li>' % (lvl, sid, esc(re.sub(r"[`*_]", "", txt))) for lvl, txt, sid in headings
        )
    prev_next = ""
    related = ""
    if t.get("prereq_topics"):
        related += '<div class="rel"><b>محتاج قبله</b><div class="tlist">%s</div></div>' % "".join(topic_link(x) for x in t["prereq_topics"])
    if t.get("unlocks_topics"):
        related += '<div class="rel"><b>بيفتح</b><div class="tlist">%s</div></div>' % "".join(topic_link(x) for x in t["unlocks_topics"])
    body = """
<nav class="crumbs"><a href="../index.html">الرئيسية</a> › <a href="../courses/{cid}.html">{cname}</a> › <span>{tid}</span></nav>
<article class="topic">
  <header>
    <h1>{title}</h1>
    <p class="meta"><span class="tid">{tid}</span> · {where} · <a href="{ghsrc}">الملف الأصلي</a></p>
    <div class="chips">{chips}</div>
  </header>
  {toc}
  <div class="content">{content}</div>
  {related}
</article>
""".format(
        cid=c["id"],
        cname=esc(c["name"]),
        tid=esc(t["id"]),
        title=esc(t["title"]),
        where=esc(t.get("where", "")),
        ghsrc=GH_BLOB + src.replace(os.sep, "/"),
        chips=chips(t.get("concepts", []), "../"),
        toc=toc,
        content=content,
        related=related,
    )
    return shell("%s — %s" % (t["id"], t["title"]), body, prefix="../", desc=t["title"])


def build_concept(k):
    topics = TOPICS_OF_CONCEPT[k["id"]]
    groups = {}
    for tid in topics:
        groups.setdefault(TOPIC_BY_ID[tid]["course"], []).append(tid)
    blocks = []
    for cid in sorted(groups, key=lambda x: COURSE_ORDER[x]):
        blocks.append(
            '<div class="cgroup"><h3>%s</h3><div class="tlist">%s</div></div>'
            % (esc(COURSE_BY_ID[cid]["name"]), "".join(topic_link(x) for x in groups[cid]))
        )
    stage_of = [s for s in STAGES if k["id"] in s["concepts"]]
    stage_html = "".join(
        '<a class="chip" href="../path.html#stage-%s">مرحلة %s — %s</a>' % (slug(s["name"]), esc(s["n"]), esc(s["name"])) for s in stage_of
    )
    pre = "".join('<a class="chip" href="%s.html">%s</a>' % (x.lower(), esc(CONCEPT_BY_ID[x]["name"])) for x in k.get("prereqs", []) if x in CONCEPT_BY_ID)
    unlocks = "".join('<a class="chip" href="%s.html">%s</a>' % (x.lower(), esc(CONCEPT_BY_ID[x]["name"])) for x in k.get("unlocks", []) if x in CONCEPT_BY_ID)
    body = """
<nav class="crumbs"><a href="../index.html">الرئيسية</a> › <a href="../index.html#concepts">المفاهيم</a> › <span>{kid}</span></nav>
<article class="concept">
  <h1>{name}</h1>
  <p class="en">{en}</p>
  <p class="domain">{domain}</p>
  <p class="def">{defn}</p>
  {stage}
  <div class="rel"><b>محتاج قبله</b> {pre}</div>
  <div class="rel"><b>بيفتح</b> {unlocks}</div>
  <h2>المواضيع اللي بتشرحه ({n})</h2>
  {blocks}
  <div class="note"><b>ملاحظة المحرّر:</b> {note}</div>
</article>
""".format(
        kid=esc(k["id"]),
        name=esc(k["name"]),
        en=esc(k.get("en", "")),
        domain=esc(k.get("domain", "")),
        defn=esc(k.get("def", "")),
        stage=('<div class="rel"><b>في المسار</b> %s</div>' % stage_html) if stage_html else "",
        pre=pre or "—",
        unlocks=unlocks or "—",
        n=ar_num(len(topics)),
        blocks="".join(blocks),
        note=esc(k.get("note", "")),
    )
    return shell("%s — %s" % (k["id"], k["name"]), body, prefix="../", desc=k.get("def", ""))


def build_course(c):
    mine = [t for t in TOPICS if t["course"] == c["id"]]
    mine.sort(key=lambda t: t["id"])
    OUT_PREFIX[0] = "../"
    content = render_file(os.path.join("courses", c["dir"], "README.md"))
    items = "".join('<li><a href="../topics/%s.html"><span class="tid">%s</span> %s</a></li>' % (t["id"].lower(), esc(t["id"]), esc(t["title"])) for t in mine)
    body = """
<nav class="crumbs"><a href="../index.html">الرئيسية</a> › <a href="../index.html#courses">الكورسات</a> › <span>{name}</span></nav>
<article class="course">
  <h1>{name}</h1>
  <p class="meta">{videos} فيديو · {n} موضوع · {dur}</p>
  <h2>المواضيع</h2>
  <ul class="topics">{items}</ul>
  <h2>عن الكورس</h2>
  <div class="content">{content}</div>
</article>
""".format(
        name=esc(c["name"]), videos=ar_num(c["videos"]), n=ar_num(c["topics"]), dur=esc(c["duration"]), items=items, content=content
    )
    return shell(c["name"], body, prefix="../", desc=c["name"])


def build_path():
    blocks = []
    for i, s in enumerate(STAGES):
        rows = []
        for kid in s["concepts"]:
            k = CONCEPT_BY_ID.get(kid)
            if not k:
                continue
            prim = k.get("primary")
            prim_html = ""
            if prim and prim in TOPIC_BY_ID:
                t = TOPIC_BY_ID[prim]
                prim_html = '<a class="read" href="topics/%s.html">اقرا: %s</a>' % (prim.lower(), esc(t["title"]))
            rows.append(
                '<tr><td><a href="concepts/%s.html">%s</a></td><td>%s</td><td>%s</td></tr>'
                % (kid.lower(), esc(k["name"]), esc(k.get("def", "")), prim_html)
            )
        blocks.append(
            """<section class="stage" id="stage-{sid}">
  <h2><span class="num">{n}</span> {name}</h2>
  <p class="goal">{goal}</p>
  <div class="tw"><table><thead><tr><th>المفهوم</th><th>يعني إيه</th><th>اقرا من</th></tr></thead><tbody>{rows}</tbody></table></div>
</section>""".format(
                sid=slug(s["name"]), n=esc(s["n"]), name=esc(s["name"]), goal=esc(s["goal"]), rows="".join(rows)
            )
        )
    body = """
<nav class="crumbs"><a href="index.html">الرئيسية</a> › <span>مسار التعلّم</span></nav>
<article class="path">
  <h1>مسار التعلّم</h1>
  <p class="lead">ترتيب واحد للكورسات كلها: {n} مراحل، من الأساسيات لحد التشغيل والتوسع.
  كل مرحلة فيها المفاهيم اللي محتاجها، والمتطلب اللي قبلها، والموضوع اللي تقرا منه.</p>
  {blocks}
</article>
""".format(n=ar_num(len(STAGES)), blocks="".join(blocks))
    return shell("مسار التعلّم", body)


def build_glossary():
    OUT_PREFIX[0] = ""
    content = render_file("glossary.md")
    body = """
<nav class="crumbs"><a href="index.html">الرئيسية</a> › <span>المصطلحات</span></nav>
<article class="content glossary">{content}</article>
""".format(content=content)
    return shell("المصطلحات", body)


# ---------------------------------------------------------------------------
# ٦) البناء + التحقق
# ---------------------------------------------------------------------------
PAGES = {}


def write(rel, html_text):
    PAGES[rel] = html_text


def build():
    write("index.html", build_index())
    write("path.html", build_path())
    write("glossary.html", build_glossary())
    for t in TOPICS:
        write("topics/%s.html" % t["id"].lower(), build_topic(t))
    for k in CONCEPTS:
        write("concepts/%s.html" % k["id"].lower(), build_concept(k))
    for c in COURSES:
        write("courses/%s.html" % c["id"], build_course(c))

    if os.path.isdir(DIST):
        shutil.rmtree(DIST)
    os.makedirs(os.path.join(DIST, "assets"), exist_ok=True)
    for rel, text in PAGES.items():
        path = os.path.join(DIST, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        open(path, "w", encoding="utf-8").write(text)
    for name in ("style.css", "app.js"):
        shutil.copy(os.path.join(ASSETS, name), os.path.join(DIST, "assets", name))
    print("اتبنى: %s صفحة في site/dist/" % ar_num(len(PAGES) + 2))
    return 0


HREF = re.compile(r'(?:href|src)="([^"]+)"')


def check():
    errors = []
    expected = len(TOPICS) + len(CONCEPTS) + len(COURSES) + 3
    if len(PAGES) != expected:
        errors.append("عدد الصفحات %d مش %d" % (len(PAGES), expected))
    for rel, text in PAGES.items():
        base = os.path.dirname(rel)
        for url in HREF.findall(text):
            if url.startswith(("http://", "https://", "mailto:", "#", "data:")):
                continue
            target = url.partition("#")[0]
            if not target:
                continue
            full = os.path.normpath(os.path.join(base, target))
            if full not in PAGES and not os.path.exists(os.path.join(DIST, full)):
                errors.append("%s → لينك مكسور: %s" % (rel, url))
        # ماركداون سايب: ** أو سطر جدول أو ``` بره صندوق الكود
        stripped = re.sub(r"<pre>.*?</pre>", "", text, flags=re.S)
        stripped = re.sub(r"<code>.*?</code>", "", stripped, flags=re.S)
        for bad in ("**", "```", "| ---"):
            if bad in stripped:
                errors.append("%s → ماركداون مش مترند: %s" % (rel, bad))
    # كل موضوع وكل مفهوم لازم يكون ليه صفحة
    for t in TOPICS:
        if "topics/%s.html" % t["id"].lower() not in PAGES:
            errors.append("موضوع من غير صفحة: %s" % t["id"])
    for k in CONCEPTS:
        if "concepts/%s.html" % k["id"].lower() not in PAGES:
            errors.append("مفهوم من غير صفحة: %s" % k["id"])
    if errors:
        print("أخطاء (%d):" % len(errors))
        for e in errors[:40]:
            print(" -", e)
        return 1
    print("التحقق تمام: %s صفحة، كل اللينكات الداخلية بتفتح، مفيش ماركداون ناقص" % ar_num(len(PAGES) + 2))
    return 0


if __name__ == "__main__":
    rc = build()
    if "--check" in sys.argv:
        rc = check() or rc
    sys.exit(rc)
