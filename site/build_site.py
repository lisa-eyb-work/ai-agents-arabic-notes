#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""مولّد موقع GitHub Pages لريبو ai-agents-arabic-notes — stdlib بس.

بيبني موقع ستاتيك عربي RTL في docs/ (جذر الريبو) من ملفات الريبو نفسها:
knowledge-map/map.json + ملفات الماركداون (كورسات، مواضيع، مفاهيم، خطط دراسة،
تمارين، مشاريع، مقارنات، cheat sheets، دراسة حالة الكونسول).
الناتج في docs/ عشان GitHub Pages يقدر ينشر من فرع main مجلد /docs من غير
أي workflow. إعادة التشغيل idempotent: نفس المدخلات = نفس الناتج.

من إعداد أحمد عبدالله.
"""
import html
import json
import pathlib
import re
import shutil
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "docs"
GITHUB_BLOB = "https://github.com/lisa-eyb-work/ai-agents-arabic-notes/blob/main/"
LIVE_AGENT = "https://eyb-agent-console.pages.dev"

MAP = json.loads((ROOT / "knowledge-map/map.json").read_text(encoding="utf-8"))
COURSES = {c["id"]: c for c in MAP["courses"]}
CONCEPTS = {c["id"]: c for c in MAP["concepts"]}
TOPICS = {t["id"]: t for t in MAP["topics"]}
STAGES = MAP["stages"]

# ---------- سجل الصفحات: مسار ماركداون في الريبو -> مسار HTML في الموقع ----------
REGISTRY = {}   # "courses/.../x.md" -> "topics/c02-01.html"
PAGES = []      # (md_rel, html_rel, title, kind)


def slugify(text):
    text = re.sub(r"[^A-Za-z0-9]+", "-", text).strip("-").lower()
    return text or "page"


def register(md_rel, html_rel, title, kind):
    REGISTRY[md_rel] = html_rel
    PAGES.append((md_rel, html_rel, title, kind))


def topic_md_rel(topic):
    course = COURSES[topic["course"]]
    if topic["file"] == "README.md":
        return f"courses/{course['dir']}/README.md"
    return f"courses/{course['dir']}/{topic['file']}"


def collect_pages():
    # الكورسات ومواضيعها
    register("courses/README.md", "courses/index.html", "الكورسات التسعة", "index")
    for c in MAP["courses"]:
        register(f"courses/{c['dir']}/README.md", f"courses/{c['id']}.html", c["name"], "course")
    seen_topic_files = set()
    for t in MAP["topics"]:
        rel = topic_md_rel(t)
        if rel in seen_topic_files or rel.endswith("/README.md"):
            continue
        seen_topic_files.add(rel)
        register(rel, f"topics/{t['id'].lower()}.html", t["title"], "topic")
    # المفاهيم
    register("concepts/README.md", "concepts/index.html", "صفحات المفاهيم الموحدة", "index")
    for p in sorted((ROOT / "concepts").glob("k*.md")):
        register(f"concepts/{p.name}", f"concepts/{p.stem}.html", p.stem, "concept")
    # أقسام المحتوى
    sections = [
        ("study-plans", "خطط الدراسة"), ("exercises", "التمارين والاختبارات"),
        ("projects", "مشاريع Capstone"), ("comparisons", "المقارنات والقرارات"),
        ("cheat-sheets", "Cheat Sheets"), ("flashcards", "الفلاش كاردز"),
        ("topics", "المحاور الستة"), ("knowledge-map", "خريطة المعرفة"),
    ]
    for folder, _label in sections:
        d = ROOT / folder
        if not d.is_dir():
            continue
        for p in sorted(d.glob("*.md")):
            html_rel = f"{folder}/index.html" if p.name == "README.md" else f"{folder}/{p.stem}.html"
            register(f"{folder}/{p.name}", html_rel, p.stem, folder)
    # أمثلة كل كورس
    register("examples/README.md", "examples/index.html", "الأمثلة العملية", "index")
    for p in sorted((ROOT / "examples").glob("course-*/README.md")):
        register(f"examples/{p.parent.name}/README.md",
                 f"examples/{p.parent.name}.html", f"أمثلة {p.parent.name}", "examples")
    # صفحات مفردة
    singles = [
        ("console/case-study.md", "case-study.html", "دراسة حالة: ازاي الإيجنت المنشور اتبنى"),
        ("console/README.md", "console.html", "الكونسول — واجهة تحكم الوكيل"),
        ("LEARNING-PATH.md", "learning-path.html", "مسارات التعلم السريعة"),
        ("glossary.md", "glossary.html", "المصطلحات"),
        ("TROUBLESHOOTING.md", "troubleshooting.html", "الأعراض والحلول"),
        ("assets/mindmaps/README.md", "mindmaps.html", "الخرائط الذهنية"),
    ]
    for md_rel, html_rel, title in singles:
        if (ROOT / md_rel).exists():
            register(md_rel, html_rel, title, "page")


# ---------- تحويل ماركداون بسيط ----------
CURRENT_HTML = "index.html"


def rel_url(target):
    depth = CURRENT_HTML.count("/")
    return "../" * depth + target


def rewrite_link(url, md_rel):
    if url.startswith(("http://", "https://", "mailto:", "#")):
        return url
    path, _, anchor = url.partition("#")
    if not path:
        return url
    base = pathlib.PurePosixPath(md_rel).parent
    target = pathlib.PurePosixPath(urllib.parse.unquote(path))
    joined = pathlib.PurePosixPath(base, target)
    # تطبيع ../ و./
    parts = []
    for part in joined.parts:
        if part == "..":
            if parts:
                parts.pop()
        elif part != ".":
            parts.append(part)
    norm = "/".join(parts)
    if norm in REGISTRY:
        return rel_url(REGISTRY[norm]) + (("#" + anchor) if anchor else "")
    if norm.endswith((".svg", ".png", ".jpg", ".jpeg", ".gif")):
        return rel_url(norm)
    return GITHUB_BLOB + urllib.parse.quote(norm) + (("#" + anchor) if anchor else "")


def inline(text, md_rel):
    # صور وروابط الأول (قبل الهروب)
    tokens = []

    def stash(html_text):
        tokens.append(html_text)
        return f"\x00{len(tokens)-1}\x00"

    def img(m):
        return stash(f'<img src="{html.escape(rewrite_link(m.group(2), md_rel), quote=True)}" '
                     f'alt="{html.escape(m.group(1), quote=True)}" loading="lazy">')

    def link(m):
        label = inline_plain(m.group(1))
        return stash(f'<a href="{html.escape(rewrite_link(m.group(2), md_rel), quote=True)}">{label}</a>')

    text = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", img, text)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, text)
    text = re.sub(r"`([^`]+)`", lambda m: stash(f"<code>{html.escape(m.group(1))}</code>"), text)
    text = html.escape(text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)", r"<em>\1</em>", text)
    text = re.sub(r"~~([^~]+)~~", r"<del>\1</del>", text)
    for i, tok in enumerate(tokens):
        text = text.replace(f"\x00{i}\x00", tok)
    return text


def inline_plain(text):
    text = re.sub(r"`([^`]+)`", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    return html.escape(text)


def md_to_html(md_text, md_rel):
    lines = md_text.splitlines()
    out, i, n = [], 0, len(lines)
    in_list = None  # 'ul' | 'ol'

    def close_list():
        nonlocal in_list
        if in_list:
            out.append(f"</{in_list}>")
            in_list = None

    while i < n:
        line = lines[i]
        stripped = line.strip()
        # كود
        if stripped.startswith("```"):
            close_list()
            lang = stripped[3:].strip()
            buf = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1
            out.append(f'<pre dir="ltr"><code class="language-{html.escape(lang)}">'
                       f'{html.escape(chr(10).join(buf))}</code></pre>')
            continue
        if not stripped or stripped.startswith('<div dir="rtl"') or stripped == "</div>":
            i += 1
            continue
        if stripped in ("---", "***", "___"):
            close_list()
            out.append("<hr>")
            i += 1
            continue
        m = re.match(r"^(#{1,6})\s+(.*)$", stripped)
        if m:
            close_list()
            level = len(m.group(1))
            title = re.sub(r"[*`]", "", m.group(2))
            out.append(f'<h{level} id="{slugify(title)}">{inline(m.group(2), md_rel)}</h{level}>')
            i += 1
            continue
        # جدول
        if stripped.startswith("|") and i + 1 < n and re.match(r"^\|[\s:|-]+\|$", lines[i + 1].strip()):
            close_list()
            def cells(row):
                return [c.strip() for c in row.strip().strip("|").split("|")]
            head = cells(stripped)
            i += 2
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append(cells(lines[i]))
                i += 1
            thead = "".join(f"<th>{inline(c, md_rel)}</th>" for c in head)
            body = "".join("<tr>" + "".join(f"<td>{inline(c, md_rel)}</td>" for c in r) + "</tr>"
                           for r in rows)
            out.append(f'<div class="table-wrap"><table><thead><tr>{thead}</tr></thead>'
                       f"<tbody>{body}</tbody></table></div>")
            continue
        # اقتباس
        if stripped.startswith(">"):
            close_list()
            buf = []
            while i < n and lines[i].strip().startswith(">"):
                buf.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            inner = md_to_html("\n".join(buf), md_rel)
            out.append(f"<blockquote>{inner}</blockquote>")
            continue
        # details/summary خام
        if stripped.startswith(("<details", "</details", "<summary")):
            close_list()
            out.append(stripped)
            i += 1
            continue
        # قوائم
        m_ul = re.match(r"^[-*]\s+(.*)$", stripped)
        m_ol = re.match(r"^\d+[.)]\s+(.*)$", stripped)
        if m_ul or m_ol:
            kind = "ul" if m_ul else "ol"
            if in_list != kind:
                close_list()
                out.append(f"<{kind}>")
                in_list = kind
            item = (m_ul or m_ol).group(1)
            item = re.sub(r"^\[ \]\s*", '<input type="checkbox" class="progress-check"> ', item)
            item = re.sub(r"^\[x\]\s*", '<input type="checkbox" class="progress-check" checked> ', item)
            out.append(f"<li>{inline(item, md_rel)}</li>")
            i += 1
            continue
        close_list()
        # فقرة: اجمع لحد سطر فاضي أو بداية بلوك
        buf = [stripped]
        i += 1
        while i < n:
            nxt = lines[i].strip()
            if (not nxt or nxt.startswith(("#", "|", ">", "```", "- ", "* ", "<div", "</div"))
                    or re.match(r"^\d+[.)]\s", nxt)):
                break
            buf.append(nxt)
            i += 1
        out.append(f"<p>{inline(' '.join(buf), md_rel)}</p>")
    close_list()
    return "\n".join(out)


# ---------- قالب الصفحة ----------
CSS = """
:root{--bg:#fff;--fg:#1a1a2e;--muted:#5a5a72;--accent:#6c3ce9;--accent2:#0e9f6e;
--card:#f6f5fb;--border:#e3e0f0;--hero:#171233}
*{box-sizing:border-box}html,body{max-width:100%;overflow-x:hidden}body{margin:0;font-family:'Segoe UI',Tahoma,Arial,sans-serif;
background:var(--bg);color:var(--fg);line-height:1.9}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
header.site{background:var(--hero);color:#fff;padding:14px 20px;display:flex;flex-wrap:wrap;
gap:14px;align-items:center;justify-content:space-between}
header.site .brand{font-weight:800;font-size:1.1rem;color:#fff}
nav.main{display:flex;flex-wrap:wrap;gap:12px;max-width:100%}nav.main a{color:#d9d2ff;font-size:.95rem}
main{max-width:980px;margin:0 auto;padding:24px 18px 60px}
.hero{background:linear-gradient(135deg,#241457,#3b1d8f);color:#fff;border-radius:18px;
padding:34px 28px;margin-bottom:26px}
.hero h1{margin:0 0 10px;font-size:1.9rem;line-height:1.5}
.hero p{color:#e6e0ff;margin:6px 0}
.btn{display:inline-block;background:var(--accent2);color:#fff!important;font-weight:700;
padding:10px 22px;border-radius:999px;margin:10px 0 0 10px}
.btn.alt{background:#fff;color:#241457!important}
.stats{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0}
.stat{background:var(--card);border:1px solid var(--border);border-radius:14px;
padding:12px 20px;text-align:center;flex:1;min-width:120px}
.stat b{display:block;font-size:1.5rem;color:var(--accent)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:16px}
.card h3{margin:0 0 6px}.card p{color:var(--muted);margin:0;font-size:.95rem}
.table-wrap{overflow-x:auto}table{border-collapse:collapse;width:100%;margin:14px 0}
th,td{border:1px solid var(--border);padding:8px 10px;text-align:right;vertical-align:top}
th{background:var(--card)}
code{background:#efedf8;padding:1px 6px;border-radius:6px;font-size:.92em}
pre{background:#171233;color:#e6e0ff;padding:16px;border-radius:12px;overflow-x:auto;text-align:left}
pre code{background:none;color:inherit}
blockquote{border-right:4px solid var(--accent);margin:14px 0;padding:6px 16px;background:var(--card)}
img{max-width:100%;height:auto}
.search-box{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:18px;margin:20px 0}
.search-box input[type=search]{width:100%;padding:12px;border:1px solid var(--border);
border-radius:10px;font-size:1rem;font-family:inherit}
.filters{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.filters select{padding:9px;border:1px solid var(--border);border-radius:10px;font-family:inherit}
#results{margin-top:14px}#results .card{margin-bottom:10px}
.stage-map{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.stage-chip{background:#fff;border:2px solid var(--accent);border-radius:999px;
padding:6px 14px;cursor:pointer;font-family:inherit;font-size:.92rem}
.stage-chip.active{background:var(--accent);color:#fff}
.progress-bar{height:12px;background:var(--border);border-radius:999px;overflow:hidden}
.progress-fill{height:100%;background:var(--accent2);width:0;transition:width .3s}
footer.site{border-top:1px solid var(--border);color:var(--muted);text-align:center;
padding:22px;font-size:.92rem}
details{background:var(--card);border-radius:10px;padding:10px 16px;margin:10px 0}
@media(max-width:640px){.hero h1{font-size:1.45rem}main{padding:16px 12px 44px}header.site{padding:12px}nav.main{gap:8px}nav.main a{font-size:.85rem}.stat{min-width:100px}.hero{padding:24px 18px}}
"""

JS = """
function loadProgress(){try{return JSON.parse(localStorage.getItem('ai-notes-progress')||'{}')}catch(e){return{}}}
function saveProgress(p){localStorage.setItem('ai-notes-progress',JSON.stringify(p))}
document.addEventListener('DOMContentLoaded',function(){
  var checks=document.querySelectorAll('.progress-check');
  var prog=loadProgress();
  checks.forEach(function(c,idx){
    var key=location.pathname+'#'+idx;
    if(prog[key])c.checked=true;
    c.addEventListener('change',function(){prog[key]=c.checked;saveProgress(prog);updateBar();});
  });
  function updateBar(){
    var bar=document.getElementById('progress-fill'),label=document.getElementById('progress-label');
    if(!bar)return;
    var all=Object.keys(prog).filter(function(k){return prog[k]}).length;
    var total=window.__TOTAL_ITEMS__||1;
    var pct=Math.min(100,Math.round(all/total*100));
    bar.style.width=pct+'%';
    if(label)label.textContent='تقدمك: '+all+' من '+total+' ('+pct+'٪)';
  }
  updateBar();
  // بحث وفلترة
  var data=window.__SEARCH_DATA__||[];
  var q=document.getElementById('q'),fc=document.getElementById('f-course'),
      fs=document.getElementById('f-stage'),fk=document.getElementById('f-kind'),
      res=document.getElementById('results');
  if(!q||!res)return;
  function render(){
    var term=q.value.trim(),course=fc?fc.value:'',stage=fs?fs.value:'',kind=fk?fk.value:'';
    var hits=data.filter(function(d){
      if(course&&d.course!==course)return false;
      if(stage&&d.stages.indexOf(stage)<0)return false;
      if(kind&&d.kind!==kind)return false;
      if(term&&d.title.indexOf(term)<0&&d.text.indexOf(term)<0)return false;
      return true;
    }).slice(0,60);
    res.innerHTML=hits.length?hits.map(function(d){
      return '<div class="card"><h3><a href="'+d.url+'">'+d.title+'</a></h3><p>'+d.meta+'</p></div>';
    }).join(''):'<p>مفيش نتائج مطابقة — جرّب كلمة تانية أو شيل فلتر.</p>';
  }
  [q,fc,fs,fk].forEach(function(el){if(el)el.addEventListener('input',render);});
  document.querySelectorAll('.stage-chip').forEach(function(chip){
    chip.addEventListener('click',function(){
      document.querySelectorAll('.stage-chip').forEach(function(c){c.classList.remove('active')});
      chip.classList.add('active');
      if(fs){fs.value=chip.dataset.stage;render();}
      var box=document.getElementById('search');if(box)box.scrollIntoView({behavior:'smooth'});
    });
  });
  render();
});
"""

NAV = [
    ("الرئيسية", "index.html"), ("الكورسات", "courses/index.html"),
    ("المفاهيم", "concepts/index.html"), ("خطط الدراسة", "study-plans/index.html"),
    ("الأمثلة", "examples/index.html"), ("التمارين", "exercises/index.html"),
    ("المشاريع", "projects/index.html"), ("المقارنات", "comparisons/index.html"),
    ("دراسة الحالة", "case-study.html"), ("الإيجنت الحي", LIVE_AGENT),
]


def page_html(title, body, extra_head=""):
    nav = "".join(f'<a href="{u if u.startswith("http") else rel_url(u)}">{t}</a>' for t, u in NAV)
    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)} — وكلاء الذكاء الاصطناعي بالعربي</title>
<meta name="description" content="شرح عربي ل٩ كورسات في بناء وبيع وكلاء الذكاء الاصطناعي: ١٥٥ موضوع و٧٢ مفهوم وخريطة معرفة واحدة. من إعداد أحمد عبدالله.">
<link rel="stylesheet" href="{rel_url('style.css')}">
{extra_head}
</head>
<body>
<header class="site">
<a class="brand" href="{rel_url('index.html')}">وكلاء الذكاء الاصطناعي — بالعربي</a>
<nav class="main">{nav}</nav>
</header>
<main>
{body}
</main>
<footer class="site">
من إعداد أحمد عبدالله · <a href="{LIVE_AGENT}">الإيجنت الحي</a> ·
<a href="https://github.com/lisa-eyb-work/ai-agents-arabic-notes">الريبو على GitHub</a>
</footer>
<script src="{rel_url('app.js')}"></script>
</body>
</html>
"""


def first_heading(md_text, fallback):
    m = re.search(r"^#\s+(.+)$", md_text, re.M)
    return re.sub(r"[*`]", "", m.group(1)).strip() if m else fallback


def build_home():
    stage_of = {}
    for s in STAGES:
        for cid in s["concepts"]:
            stage_of.setdefault(cid, []).append(s["n"])
    search_data = []
    for t in MAP["topics"]:
        rel = topic_md_rel(t)
        url = REGISTRY.get(rel, f"courses/{t['course']}.html")
        stages = sorted({n for cid in t["concepts"] for n in stage_of.get(cid, [])})
        search_data.append({
            "title": f"{t['id']} — {t['title']}", "url": url, "kind": "topic",
            "course": t["course"], "stages": stages,
            "meta": f"موضوع · {COURSES[t['course']]['name']} · {t['where']}",
            "text": t["title"] + " " + " ".join(CONCEPTS[c]["name"] for c in t["concepts"] if c in CONCEPTS),
        })
    for c in MAP["concepts"]:
        page = next((h for m, h, _t, k in PAGES if k == "concept" and m.startswith(f"concepts/{c['id'].lower()}-")), "concepts/index.html")
        search_data.append({
            "title": f"{c['id']} — {c['name']}", "url": page, "kind": "concept",
            "course": "", "stages": stage_of.get(c["id"], []),
            "meta": f"مفهوم · {c['domain']}", "text": c["name"] + " " + c["def"],
        })
    course_opts = "".join(f'<option value="{c["id"]}">{html.escape(c["name"])}</option>' for c in MAP["courses"])
    stage_opts = "".join(f'<option value="{s["n"]}">المرحلة {s["n"]} — {html.escape(s["name"])}</option>' for s in STAGES)
    chips = "".join(
        f'<button class="stage-chip" data-stage="{s["n"]}" title="{html.escape(s["goal"], quote=True)}">'
        f'{s["n"]} · {html.escape(s["name"])}</button>' for s in STAGES)
    course_cards = "".join(
        f'<div class="card"><h3><a href="courses/{c["id"]}.html">{html.escape(c["name"])}</a></h3>'
        f'<p>{c["videos"]} فيديو · {c["topics"]} موضوع · {html.escape(str(c["duration"]))}</p></div>'
        for c in MAP["courses"])
    sections = [
        ("خطط الدراسة الأسبوعية", "study-plans/index.html", "أربع مسارات: مبتدئ وباني وكلاء ومن غير كود وبيع"),
        ("أمثلة عملية لكل كورس", "examples/index.html", "٢٧ مثال شغال بوضع ديمو من غير مفتاح"),
        ("تمارين واختبارات", "exercises/index.html", "٨٤ سؤال و١٤ تمرين على مراحل الخريطة بحلولها"),
        ("مشاريع Capstone", "projects/index.html", "خمسة مشاريع متدرجة بمعايير تقييم"),
        ("صفحات المفاهيم", "concepts/index.html", "صفحة موحدة لكل مفهوم من الـ٧٢"),
        ("المقارنات والقرارات", "comparisons/index.html", "٨ جداول: تختار إيه وامتى"),
        ("الخرائط الذهنية", "mindmaps.html", "١٥ خريطة SVG للمراحل والكورسات وأكبر المفاهيم"),
        ("Cheat Sheets وفلاش كاردز", "cheat-sheets/index.html", "ملخص صفحة لكل مرحلة + ١٤٠ كارت Anki"),
    ]
    section_cards = "".join(
        f'<div class="card"><h3><a href="{u}">{t}</a></h3><p>{d}</p></div>' for t, u, d in sections)
    body = f"""
<section class="hero">
<h1>وكلاء الذكاء الاصطناعي — ملاحظات وشرح بالعربي</h1>
<p>شرح مكتوب بالعربي المصري لـ٩ كورسات في هندسة وبناء وبيع وكلاء الذكاء الاصطناعي،
مربوطة بخريطة معرفة واحدة: ٧٢ مفهوم و١٤ مرحلة تعلّم.</p>
<p><strong>🤖 مثال تطبيقي حي — جرّب إيجنت خدمة عملاء شغال دلوقتي:</strong></p>
<a class="btn" href="{LIVE_AGENT}">افتح الإيجنت الحي</a>
<a class="btn alt" href="case-study.html">ازاي اتبنى؟ دراسة الحالة</a>
</section>
<div class="stats">
<div class="stat"><b>٩</b>كورسات</div>
<div class="stat"><b>٣٠</b>فيديو</div>
<div class="stat"><b>١٥٥</b>موضوع</div>
<div class="stat"><b>٧٢</b>مفهوم</div>
<div class="stat"><b>١٤</b>مرحلة تعلّم</div>
</div>
<h2>تقدمك</h2>
<p id="progress-label">تقدمك: ٠</p>
<div class="progress-bar"><div class="progress-fill" id="progress-fill"></div></div>
<p>علّم على بنود التمارين وخطط الدراسة وانت ماشي، والتقدم بيتحفظ في متصفحك.</p>
<h2>خريطة المراحل الـ١٤</h2>
<p>دوس على مرحلة عشان تفلتر البحث تحت بمواضيعها ومفاهيمها:</p>
<div class="stage-map">{chips}</div>
<section class="search-box" id="search">
<h2>ابحث في المواضيع والمفاهيم</h2>
<input type="search" id="q" placeholder="اكتب كلمة: ذاكرة، RAG، أدوات، تسعير…">
<div class="filters">
<select id="f-kind"><option value="">الكل</option><option value="topic">مواضيع</option><option value="concept">مفاهيم</option></select>
<select id="f-course"><option value="">كل الكورسات</option>{course_opts}</select>
<select id="f-stage"><option value="">كل المراحل</option>{stage_opts}</select>
</div>
<div id="results"></div>
</section>
<h2>الكورسات التسعة</h2>
<div class="grid">{course_cards}</div>
<h2>أقسام الموقع</h2>
<div class="grid">{section_cards}</div>
<p>من إعداد أحمد عبدالله. كورس ٥ (Aayush) رقمه محجوز ولسه ما دخلش الريبو لأن الفيديو مالوش كابشن.</p>
<script>window.__SEARCH_DATA__={json.dumps(search_data, ensure_ascii=False)};
window.__TOTAL_ITEMS__=51;</script>
"""
    return page_html("الرئيسية", body)


def main():
    collect_pages()
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    (OUT / "style.css").write_text(CSS, encoding="utf-8")
    (OUT / "app.js").write_text(JS, encoding="utf-8")
    (OUT / ".nojekyll").write_text("", encoding="utf-8")
    # نسخ الصور والخرائط
    for src in [ROOT / "assets"]:
        if src.is_dir():
            shutil.copytree(src, OUT / "assets",
                            ignore=shutil.ignore_patterns("*.md", "*.py"))
    count = 0
    global CURRENT_HTML
    for md_rel, html_rel, title, _kind in PAGES:
        CURRENT_HTML = html_rel
        text = (ROOT / md_rel).read_text(encoding="utf-8")
        body = md_to_html(text, md_rel)
        dest = OUT / html_rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(page_html(first_heading(text, title), body), encoding="utf-8")
        count += 1
    CURRENT_HTML = "index.html"
    (OUT / "index.html").write_text(build_home(), encoding="utf-8")
    count += 1
    print(f"اتبنى الموقع في docs/: {count} صفحة HTML + style.css + app.js + assets/")
    print(f"مواضيع في البحث: {len(MAP['topics'])} · مفاهيم: {len(MAP['concepts'])} · مراحل: {len(STAGES)}")


if __name__ == "__main__":
    main()
