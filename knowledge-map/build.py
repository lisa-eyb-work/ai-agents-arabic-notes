#!/usr/bin/env python3
"""يبني خريطة المعرفة من _build/*.json ويتحقق منها.
الاستخدام:  python3 knowledge-map/build.py            (يتحقق + يكتب map.json والملفات المولّدة)
            python3 knowledge-map/build.py --check    (يتحقق بس)
"""
import json, os, sys, collections

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
B = os.path.join(HERE, "_build")
COURSES = json.load(open(os.path.join(B, "courses.json"), encoding="utf-8"))
TOPICS = []
for c in COURSES:
    chunk = json.load(open(os.path.join(B, "t_%s.json" % c["id"]), encoding="utf-8"))
    for t in chunk:
        t["course"] = c["id"]
    TOPICS += chunk
CONCEPTS = []
for f in ("k1.json", "k2.json", "k3.json", "k4.json", "k5.json"):
    CONCEPTS += json.load(open(os.path.join(B, f), encoding="utf-8"))
STAGES = json.load(open(os.path.join(B, "stages.json"), encoding="utf-8"))

errors, warns = [], []
T = {t["id"]: t for t in TOPICS}
K = {c["id"]: c for c in CONCEPTS}
CDIR = {c["id"]: c["dir"] for c in COURSES}

# 1) تغطية الملفات: كل ملف موضوع في كورسات الريبو لازم يكون في الخريطة، والعكس
on_disk = set()
for c in COURSES:
    if not c["topic_dir"]:
        on_disk.add((c["id"], "README.md"))
        continue
    d = os.path.join(REPO, "courses", c["dir"], c["topic_dir"])
    for f in os.listdir(d):
        if f.endswith(".md"):
            on_disk.add((c["id"], f))
in_map = {(t["course"], os.path.basename(t["file"])) for t in TOPICS}
for x in sorted(on_disk - in_map):
    errors.append("ملف موضوع مش في الخريطة: %s/%s" % x)
for x in sorted(in_map - on_disk):
    errors.append("الخريطة بتشاور على ملف مش موجود: %s/%s" % x)

# 2) الروابط والملفات
for t in TOPICS:
    p = os.path.join(REPO, "courses", CDIR[t["course"]], t["file"])
    if not os.path.isfile(p):
        errors.append("مسار مش موجود: %s" % t["id"])

# 3) المفاهيم: كل مفهوم موجود، وله ظهور واحد على الأقل، والـprimary بيغطيه
appear = collections.defaultdict(list)
for t in TOPICS:
    for k in t["concepts"]:
        if k not in K:
            errors.append("مفهوم مش معرّف: %s في %s" % (k, t["id"]))
        appear[k].append(t["id"])
for c in CONCEPTS:
    if not appear.get(c["id"]):
        errors.append("مفهوم مش ظاهر في أي موضوع: %s" % c["id"])
    if c["primary"] not in appear.get(c["id"], []):
        errors.append("النسخة الأكمل مش من ضمن الظهور: %s → %s" % (c["id"], c["primary"]))
    for p in c["prereqs"]:
        if p not in K:
            errors.append("متطلب مش معرّف: %s → %s" % (c["id"], p))

# 4) المراحل: كل مفهوم مرة واحدة، والمتطلب قبل المفهوم
stage_of, order_of = {}, {}
_i = 0
for s in STAGES:
    for k in s["concepts"]:
        if k in stage_of:
            errors.append("مفهوم مكرر في المراحل: %s" % k)
        stage_of[k] = s["n"]
        order_of[k] = _i
        _i += 1
for c in CONCEPTS:
    if c["id"] not in stage_of:
        errors.append("مفهوم مش في أي مرحلة: %s" % c["id"])
for c in CONCEPTS:
    for p in c["prereqs"]:
        if p in stage_of and c["id"] in stage_of:
            if order_of[p] >= order_of[c["id"]]:
                errors.append("ترتيب مقلوب: %s (مرحلة %s) قبل %s (مرحلة %s)"
                              % (c["id"], stage_of[c["id"]], p, stage_of[p]))

# 5) دورات في المتطلبات
def cyc(k, seen):
    if k in seen:
        return True
    return any(cyc(p, seen | {k}) for p in K[k]["prereqs"])
for k in K:
    if cyc(k, set()):
        errors.append("دورة في المتطلبات عند %s" % k)

# 6) عدّ المواضيع لكل كورس مقابل README
for c in COURSES:
    n = len([t for t in TOPICS if t["course"] == c["id"]])
    if n != c["topics"]:
        errors.append("عدد مواضيع %s: في الخريطة %d والمعلن %d" % (c["id"], n, c["topics"]))

# مشتقات: بتفتح، ومتطلبات على مستوى الموضوع
unlocks = collections.defaultdict(list)
for c in CONCEPTS:
    for p in c["prereqs"]:
        unlocks[p].append(c["id"])
def topic_rank(tid):
    return min(order_of[k] for k in T[tid]["concepts"])
primary_topic = {c["id"]: c["primary"] for c in CONCEPTS}
for t in TOPICS:
    need, own = [], set(t["concepts"])
    for k in t["concepts"]:
        for p_ in K[k]["prereqs"]:
            if p_ not in own and p_ not in need:
                need.append(p_)
    t["depends_on"] = need
    pre = []
    for p_ in need:
        pt = primary_topic[p_]
        if pt != t["id"] and pt not in pre:
            pre.append(pt)
    t["prereq_topics"] = sorted(pre, key=topic_rank)
for t in TOPICS:
    t["unlocks_topics"] = sorted(
        [u["id"] for u in TOPICS
         if u["id"] != t["id"] and t["id"] in u["prereq_topics"]], key=topic_rank)

report = {"topics": len(TOPICS), "concepts": len(CONCEPTS),
          "appearances": sum(len(v) for v in appear.values()),
          "single_source_concepts": sorted([c["id"] for c in CONCEPTS if len(appear[c["id"]]) == 1]),
          "errors": errors, "warnings": warns}
print(json.dumps(report, ensure_ascii=False, indent=1))

if errors:
    print("\nفشل التحقق — %d خطأ. مفيش كتابة." % len(errors))
    sys.exit(1)
if "--check" in sys.argv:
    sys.exit(0)

MAP = {"version": 1, "scope": "تسع كورسات في الريبو (١–٤، ٦–١٠)؛ فيديو Aayush (كورس ٥) لسه مش متفرّغ",
       "courses": COURSES,
       "stages": STAGES,
       "concepts": [{**c, "appearances": appear[c["id"]], "unlocks": sorted(unlocks[c["id"]])}
                    for c in CONCEPTS],
       "topics": TOPICS}
json.dump(MAP, open(os.path.join(HERE, "map.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
CONCEPTS = MAP["concepts"]
K = {c["id"]: c for c in CONCEPTS}

def rel(t):
    return "../courses/%s/%s" % (CDIR[t["course"]], t["file"])
def tlink(tid):
    t = T[tid]
    return "[%s](%s)" % (tid, rel(t))
def kname(k):
    return "%s %s" % (k, K[k]["name"])

# ---------- التوليد ----------
def tidy(text):
    """يحط سطر فاضي بين فقرات المقدمة عشان الماركداون يفصلهم."""
    lines = text.split("\n")
    out = []
    for i, ln in enumerate(lines):
        out.append(ln)
        if not ln.strip() or ln.startswith("|") or ln.startswith("#") or ln.startswith("<"):
            continue
        nxt = lines[i + 1] if i + 1 < len(lines) else ""
        if nxt.strip() and not nxt.startswith(("|", "#", "<")):
            out.append("")
    return "\n".join(out)
RTL = '<div dir="rtl" align="right">\n'
_AR = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")
def ar(x):
    return str(x).translate(_AR)


def course_word():
    """عدد الكورسات بالعربي، محسوب من بيانات الخريطة مش مكتوب بالإيد."""
    n = len(COURSES)
    if n == 1:
        return "كورس واحد"
    if n == 2:
        return "كورسين"
    if 3 <= n <= 10:
        return "%s كورسات" % ar(n)
    return "%s كورس" % ar(n)
CNAME = {c["id"]: c["name"] for c in COURSES}
def course_of(tid):
    return T[tid]["course"]
def stage_n_of(k):
    return stage_of[k]

# 1) كتالوج المفاهيم
domains = []
for c in CONCEPTS:
    if c["domain"] not in domains:
        domains.append(c["domain"])
out = [RTL, "\n# كتالوج المفاهيم — %s مفهومًا في %s\n" % (ar(len(CONCEPTS)), course_word()),
"**إيه ده:** كل مفهوم اترح في كورسات الريبو، وكل مكان ظهر فيه، وأنهي نسخة أعمق.\n",
"**إزاي تقراه:** لو بتدور على موضوع، اقرا صفه في الفهرس اللي تحت. لو بتخطط تتعلم، امشي على `learning-path.md` — ده مرتّب بالمتطلبات مش بالأبجدية.\n\n"
"**مصدر الملف:** مولّد من `map.json` بالسكريبت `build.py`. أي تصحيح يتعمل في البيانات هناك ويتولّد من جديد.\n\n"
"\n## فهرس المجالات\n\n| المجال | المفاهيم |\n|---|---|\n"]
for d in domains:
    ids = [c["id"] for c in CONCEPTS if c["domain"] == d]
    out.append("| **%s** | %s |\n" % (d, " · ".join(ids)))
out.append("\n---\n")
for d in domains:
    out.append("\n## %s\n" % d)
    for c in [x for x in CONCEPTS if x["domain"] == d]:
        out.append("\n### %s — %s\n" % (c["id"], c["name"]))
        out.append("\n**%s** · `%s`\n" % (c["en"], c["id"]))
        out.append("\n**التعريف:** %s\n" % c["def"])
        out.append("\n**فين بيتغطى:**\n\n| الموضوع | الموضع في الفيديو | الكورس | التغطية |\n|---|---|---|---|\n")
        for tid in c["appearances"]:
            t = T[tid]
            tag = "**النسخة الأكمل**" if tid == c["primary"] else "تغطية إضافية"
            out.append("| %s | %s | %s | %s |\n" % (tlink(tid), t["where"], CNAME[t["course"]], tag))
        pr = c["primary"]
        out.append("\n**النسخة الأكمل:** %s — %s (الموضع %s)\n" % (tlink(pr), T[pr]["title"], T[pr]["where"]))
        out.append("\n**الفرق بين التغطيات:** %s\n" % c["note"])
        out.append("\n**قبلها:** %s\n" % (" · ".join("%s %s" % (p, K[p]["name"]) for p in c["prereqs"]) or "مفيش"))
        out.append("\n**بتفتح:** %s\n" % (" · ".join("%s %s" % (u, K[u]["name"]) for u in sorted(unlocks[c["id"]])) or "مفيش"))
        out.append("\n**المرحلة:** %s\n" % stage_n_of(c["id"]))
out.append("\n</div>\n")
open(os.path.join(HERE, "concepts.md"), "w", encoding="utf-8").write(tidy("".join(out)))

# 2) فهرس المواضيع
out = [RTL, "\n# فهرس المواضيع — %s موضوعًا في %s\n" % (ar(len(TOPICS)), course_word()),
"**إيه ده:** كل موضوع في كورسات الريبو، بموضعه في الفيديو، والمفاهيم اللي بيغطيها، والموضوعات اللي قبله واللي بيفتحها.\n",
"**الفرق بينه وبين `concepts.md`:** ده مبني على **المواضيع** (زي ما هي في الريبو)، وذاك مبني على **المفاهيم** (اللي بتتكرر بين الكورسات).\n\n"
"**مصدر الملف:** مولّد من `map.json` بـ`build.py`.\n"]
for c in COURSES:
    ts = [t for t in TOPICS if t["course"] == c["id"]]
    out.append("\n## كورس %s — %s\n\n" % (ar(int(c["dir"].split("-")[1])), c["name"]))
    out.append("%s موضوعًا · %s فيديو · مدة %s · [README الكورس](../courses/%s/README.md)\n\n"
               % (ar(len(ts)), ar(c["videos"]), c["duration"], c["dir"]))
    out.append("| الموضوع | الموضع | المفاهيم | اقرأ قبله | بيفتح |\n|---|---|---|---|---|\n")
    for t in ts:
        def cap(xs, n=5):
            return " · ".join(tlink(x) for x in xs[:n]) + (" · …" if len(xs) > n else "")
        pre = cap(t["prereq_topics"]) or "—"
        unl = cap(t["unlocks_topics"]) or "—"
        out.append("| %s %s | %s | %s | %s | %s |\n"
                   % (tlink(t["id"]), t["title"], t["where"],
                      " · ".join(t["concepts"]), pre, unl))
out.append("\n</div>\n")
open(os.path.join(HERE, "topics-index.md"), "w", encoding="utf-8").write(tidy("".join(out)))

# 3) مسار التعلّم
out = [RTL, "\n# مسار التعلّم — ترتيب واحد لكورسات الريبو (%s)\n" % course_word(),
"**إيه ده:** ترتيب مقترح مبني على المتطلبات في `map.json`، مش على ترتيب الكورسات ولا على الأبجدية. كل مرحلة بتفترض إن اللي قبلها اتعمل.\n",
"**إزاي تقراه:** عمود «اقرأ من» هو النسخة الأكمل للمفهوم. عمود «بديل» هو نفس الفكرة في كورس تاني — استخدمه لو الكورس الأول مش متاح أو عايز زاوية تانية.\n\n"
"**مصدر الملف:** مولّد من `map.json` بـ`build.py`.\n",
"\n## المسار في جدول واحد\n\n| المرحلة | الاسم | الهدف | المفاهيم |\n|---|---|---|---|\n"]
for s in STAGES:
    out.append("| **%s** | %s | %s | %s |\n" % (s["n"], s["name"], s["goal"], " · ".join(s["concepts"])))
for s in STAGES:
    out.append("\n## المرحلة %s — %s\n\n**الهدف:** %s\n\n" % (s["n"], s["name"], s["goal"]))
    out.append("| # | المفهوم | اقرأ من | بديل | المتطلب |\n|---|---|---|---|---|\n")
    for i, k in enumerate(s["concepts"], 1):
        c = K[k]
        alts = [x for x in c["appearances"] if x != c["primary"]]
        alt = " · ".join(tlink(x) for x in alts[:3]) or "—"
        out.append("| %d | **%s** %s | %s | %s | %s |\n"
                   % (i, k, c["name"], tlink(c["primary"]), alt,
                      " · ".join(c["prereqs"]) or "—"))
out.append("\n---\n\n**اللي مش في المسار:** كورس ٥ (Aayush) — الفولدر محجوز في `courses/` ولسه مش في الريبو، فمواضيعه مش في الخريطة ولا في المسار. باقي الكورسات كلها داخلة، وكل موضوع فيها ظاهر في مرحلة على الأقل.\n")
out.append("\n</div>\n")
open(os.path.join(HERE, "learning-path.md"), "w", encoding="utf-8").write(tidy("".join(out)))
print("اتكتب: map.json, concepts.md, topics-index.md, learning-path.md")
