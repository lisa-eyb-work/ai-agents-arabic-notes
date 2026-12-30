#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
فحص جودة الريبو — روابط داخلية + تغطية خريطة المعرفة + أرقام قديمة.

بيشتغل بـ Python stdlib بس، ومن غير شبكة افتراضيًا:

    python tools/check_quality.py              # فحص لوكال كامل، أوفلاين
    python tools/check_quality.py --check-live # + فحص حي لرابط الإيجنت المنشور
                                               # (ده اللي CI بيشغّله)
    python tools/check_quality.py --root PATH  # افحص نسخة تانية من الريبو

بيخرج بكود 0 لو كله تمام، وبكود 1 لو فيه أي فشل، وبيطبع تقرير بالأعداد.

إيه اللي بيتفحص:
  ١) الروابط الداخلية النسبية في كل ملفات .md: لازم تشاور على ملف/فولدر
     موجود جوه الريبو. بيتجاهل http/https/mailto وأي scheme تاني،
     والأنكورز الصرفة (#...)، والروابط اللي جوه كود (fenced/inline)
     لأنها أمثلة مش روابط معروضة.
     قرار موثّق: فولدرات transcript/ مستثناة من فحص الروابط والأرقام.
     السبب: ٢٠ ملف تفريغ خام (~١٧ ميجا) كلامه كلام الفيديو الأصلي مش
     ادعاءات الريبو، وروابطه النسبية شبه معدومة (رابطين بس وقت كتابة
     السكريبت) — فحصه بيبطّأ CI وبيفتح باب إيجابيات كاذبة من نص
     التفريغ من غير قيمة حقيقية. لو ظهرت روابط مهمة في التفريغات
     مستقبلًا، شيل "transcript" من SKIP_DIRS تحت.
  ٢) تغطية خريطة المعرفة (knowledge-map/map.json): كل topic ملفه موجود،
     وكل ملف في courses/*/topics و courses/*/videos موجود في الخريطة،
     والأعداد متسقة مع الملفات ومع الأعداد المعتمدة تحت (EXPECTED).
     ملحوظة: كورس ١ مواضيعه الـ١١ كلها في ملف README واحد، فعدد
     الملفات الفريدة أقل من عدد المواضيع — ده طبيعي ومحسوب.
  ٣) أرقام قديمة ممنوعة في صفحات الفهرسة بس (BANNED_PHRASES تحت) —
     مش في محتوى الكورسات التعليمي ولا التفريغات، عشان ما تطلعش
     إيجابيات كاذبة (مثلًا «١٨ فيديو» لوحدها صحيحة لكورس سارة غانم،
     الممنوع هو ادعاء إن الريبو كله فيه ١٨ فيديو).
  ٤) (--check-live بس) الرابط المنشور للإيجنت لازم يرد بنجاح،
     عشان لو وقع نعرف من CI. اللوكال ما بيتصلش بالشبكة خالص.
"""

import argparse
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

# --- إعدادات قابلة للتوسيع -------------------------------------------------

# الأعداد المعتمدة حاليًا. لما الريبو يكبر (كورس/مواضيع/مفاهيم جديدة)
# حدّث الأرقام دي مع تحديث صفحات الفهرسة في نفس الكوميت.
EXPECTED = {"courses": 9, "topics": 155, "concepts": 72}

# عبارات قديمة ممنوعة في صفحات الفهرسة. عبارات كاملة ومحددة عن قصد:
# ما تقصّرهاش (مثلًا «١٨ فيديو» لوحدها رقم صحيح لكورس ٢، و«٦ كورسات»
# بتظهر صحيحة في إحصائيات انتشار المفاهيم). زوّد عبارات جديدة هنا
# كل ما رقم يتقادم، بصيغتي الأرقام العربية والمشرقية لو ينفع.
BANNED_PHRASES = [
    "ستة كورسات",
    "١٠٨ موضوع",
    "108 موضوع",
    "٦٦ مفهوم",
    "66 مفهوم",
    "الريبو فيه ١٨ فيديو",
    "الريبو فيه 18 فيديو",
]

# صفحات الفهرسة اللي بتتفحص للأرقام القديمة: الصفحات اللي بتوصف
# الريبو كله. محتوى الكورسات (topics/videos/transcript) و console/
# بره النطاق عن قصد.
INDEX_PATTERNS = [
    "README.md",
    "LEARNING-PATH.md",
    "glossary.md",
    "TROUBLESHOOTING.md",
    "courses/README.md",
    "courses/*/README.md",
    "knowledge-map/*.md",
    "topics/*.md",
    "tools/README.md",
    "templates/README.md",
    "examples/README.md",
    "setup/*.md",
    "assets/*/README.md",
]

# فولدرات ما تتفحصش روابطها (شوف قرار transcript في أول الملف).
SKIP_DIRS = {".git", "node_modules", "__pycache__", "transcript"}

# روابط حية تتفحص مع --check-live بس (CI). اتأكدنا إنها لايف 2026-12-30.
LIVE_URLS = ["https://eyb-agent-console.pages.dev"]

# --- أدوات مساعدة -----------------------------------------------------------

INLINE_LINK_RE = re.compile(
    r'!?\[[^\]]*\]\(\s*(<[^>]+>|[^\s)]+)(?:\s+["\'][^"\']*["\'])?\s*\)'
)
EMPTY_LINK_RE = re.compile(r"!?\[[^\]]*\]\(\s*\)")
REF_DEF_RE = re.compile(r"^\s{0,3}\[[^\]]+\]:\s*(<[^>]+>|\S+)")
HTML_LINK_RE = re.compile(r"""(?:href|src)\s*=\s*(?:"([^"]+)"|'([^']+)')""")
INLINE_CODE_RE = re.compile(r"`[^`\n]*`")
SCHEME_RE = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.-]*:")


def rel(root, path):
    """مسار نسبي للعرض، بصيغة موحدة."""
    try:
        return path.relative_to(root).as_posix()
    except ValueError:
        return str(path)


def iter_md_files(root):
    """كل ملفات .md بره الفولدرات المستثناة، مرتبة."""
    files = []
    for path in sorted(root.rglob("*.md")):
        parts = path.relative_to(root).parts
        if any(part in SKIP_DIRS for part in parts):
            continue
        files.append(path)
    return files


def extract_links(text):
    """يطلع (رقم السطر، الرابط) من ماركداون، متجاهلًا الكود."""
    links = []
    in_fence = False
    for lineno, line in enumerate(text.splitlines(), start=1):
        stripped = line.strip()
        if stripped.startswith("```") or stripped.startswith("~~~"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        line = INLINE_CODE_RE.sub("", line)
        for match in EMPTY_LINK_RE.finditer(line):
            links.append((lineno, ""))
        for match in INLINE_LINK_RE.finditer(line):
            links.append((lineno, match.group(1)))
        ref = REF_DEF_RE.match(line)
        if ref:
            links.append((lineno, ref.group(1)))
        for match in HTML_LINK_RE.finditer(line):
            links.append((lineno, match.group(1) or match.group(2)))
    return links


# --- ١) الروابط الداخلية ----------------------------------------------------


def check_links(root, md_files, failures):
    stats = {"files": 0, "relative": 0, "external": 0, "anchor": 0, "broken": 0}
    for path in md_files:
        stats["files"] += 1
        text = path.read_text(encoding="utf-8", errors="replace")
        for lineno, raw in extract_links(text):
            url = raw.strip()
            if url.startswith("<") and url.endswith(">"):
                url = url[1:-1].strip()
            if not url:
                stats["broken"] += 1
                failures.append(
                    f"رابط فاضي: {rel(root, path)}:{lineno} — []() من غير هدف"
                )
                continue
            if url.startswith("#"):
                stats["anchor"] += 1
                continue
            if url.startswith("//") or SCHEME_RE.match(url):
                stats["external"] += 1
                continue
            target = urllib.parse.unquote(url.split("#")[0].split("?")[0])
            if not target:
                stats["anchor"] += 1
                continue
            stats["relative"] += 1
            if target.startswith("/"):
                dest = root / target.lstrip("/")
            else:
                dest = path.parent / target
            # تطبيع .. و . من غير ما نمشي ورا symlinks
            dest = Path(re.sub(r"/+", "/", str(dest)))
            parts = []
            for part in dest.parts:
                if part == "..":
                    if parts and parts[-1] not in ("/", ".."):
                        parts.pop()
                    else:
                        parts.append(part)
                elif part != ".":
                    parts.append(part)
            dest = Path(*parts) if parts else dest
            try:
                dest.relative_to(root)
                inside = True
            except ValueError:
                inside = False
            if not inside:
                stats["broken"] += 1
                failures.append(
                    f"رابط بيطلع بره الريبو: {rel(root, path)}:{lineno} -> {url}"
                )
            elif not dest.exists():
                stats["broken"] += 1
                failures.append(
                    f"رابط مكسور: {rel(root, path)}:{lineno} -> {url} "
                    f"(مش موجود: {rel(root, dest)})"
                )
    return stats


# --- ٢) تغطية خريطة المعرفة -------------------------------------------------


def check_map(root, failures):
    stats = {}
    map_path = root / "knowledge-map" / "map.json"
    if not map_path.exists():
        failures.append("خريطة المعرفة مش موجودة: knowledge-map/map.json")
        return stats
    try:
        data = json.loads(map_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        failures.append(f"map.json مش JSON سليم: {exc}")
        return stats

    courses = data.get("courses", [])
    topics = data.get("topics", [])
    concepts = data.get("concepts", [])
    stats = {
        "courses": len(courses),
        "topics": len(topics),
        "concepts": len(concepts),
    }
    for key, expected in EXPECTED.items():
        if stats[key] != expected:
            failures.append(
                f"عدد {key} في map.json = {stats[key]}، "
                f"والمعتمد {expected} (حدّث EXPECTED لو النمو مقصود)"
            )

    # تكرار الـ IDs
    for label, items in (("كورس", courses), ("موضوع", topics), ("مفهوم", concepts)):
        ids = [item.get("id") for item in items]
        dupes = sorted({i for i in ids if ids.count(i) > 1})
        if dupes:
            failures.append(f"IDs مكررة في {label}: {', '.join(map(str, dupes))}")

    course_by_id = {c.get("id"): c for c in courses}
    topic_ids = {t.get("id") for t in topics}
    concept_ids = {c.get("id") for c in concepts}

    # فولدرات الكورسات على الديسك مقابل الخريطة
    courses_dir = root / "courses"
    on_disk_dirs = (
        {p.name for p in courses_dir.iterdir() if p.is_dir() and p.name.startswith("course-")}
        if courses_dir.is_dir()
        else set()
    )
    map_dirs = {c.get("dir") for c in courses}
    for name in sorted(on_disk_dirs - map_dirs):
        failures.append(f"فولدر كورس على الديسك مش في الخريطة: courses/{name}")
    for name in sorted(map_dirs - on_disk_dirs):
        failures.append(f"كورس في الخريطة فولدره مش موجود: courses/{name}")
    stats["course_dirs_on_disk"] = len(on_disk_dirs)

    # كل topic ملفه موجود، وعدد مواضيع كل كورس متسق
    referenced_files = set()
    per_course = {}
    for topic in topics:
        per_course[topic.get("course")] = per_course.get(topic.get("course"), 0) + 1
        course = course_by_id.get(topic.get("course"))
        if course is None:
            failures.append(
                f"موضوع {topic.get('id')} تابع لكورس مش معروف: {topic.get('course')}"
            )
            continue
        topic_file = courses_dir / course["dir"] / topic.get("file", "")
        referenced_files.add(topic_file)
        if not topic_file.exists():
            failures.append(
                f"ملف موضوع {topic.get('id')} مش موجود: {rel(root, topic_file)}"
            )
    for course in courses:
        declared = course.get("topics")
        actual = per_course.get(course.get("id"), 0)
        if declared != actual:
            failures.append(
                f"كورس {course.get('id')}: معلن {declared} موضوع "
                f"وفي الخريطة {actual}"
            )
    stats["unique_topic_files"] = len(referenced_files)

    # كل ملف موضوع على الديسك موجود في الخريطة
    on_disk_topic_files = []
    for course_dir in sorted(courses_dir.glob("course-*")):
        if not course_dir.is_dir():
            continue
        for sub in ("topics", "videos"):
            sub_dir = course_dir / sub
            if sub_dir.is_dir():
                on_disk_topic_files.extend(sorted(sub_dir.glob("*.md")))
    stats["topic_files_on_disk"] = len(on_disk_topic_files)
    for path in on_disk_topic_files:
        if path not in referenced_files:
            failures.append(
                f"ملف موضوع على الديسك مش في الخريطة: {rel(root, path)}"
            )

    # سلامة المراجع جوه الخريطة (مفاهيم/مواضيع مشاورة على IDs موجودة)
    bad_refs = 0
    for topic in topics:
        for key in ("concepts", "depends_on"):
            for ref_id in topic.get(key, []):
                if ref_id not in concept_ids:
                    bad_refs += 1
                    failures.append(
                        f"موضوع {topic.get('id')}: مرجع مفهوم مش موجود "
                        f"في {key}: {ref_id}"
                    )
        for key in ("prereq_topics", "unlocks_topics"):
            for ref_id in topic.get(key, []):
                if ref_id not in topic_ids:
                    bad_refs += 1
                    failures.append(
                        f"موضوع {topic.get('id')}: مرجع موضوع مش موجود "
                        f"في {key}: {ref_id}"
                    )
    for concept in concepts:
        primary = concept.get("primary")
        if primary and primary not in topic_ids:
            bad_refs += 1
            failures.append(
                f"مفهوم {concept.get('id')}: primary مش موجود: {primary}"
            )
        for ref_id in concept.get("appearances", []):
            if ref_id not in topic_ids:
                bad_refs += 1
                failures.append(
                    f"مفهوم {concept.get('id')}: appearance مش موجود: {ref_id}"
                )
        for key in ("prereqs", "unlocks"):
            for ref_id in concept.get(key, []):
                if ref_id not in concept_ids:
                    bad_refs += 1
                    failures.append(
                        f"مفهوم {concept.get('id')}: مرجع مفهوم مش موجود "
                        f"في {key}: {ref_id}"
                    )
    stats["bad_refs"] = bad_refs
    return stats


# --- ٣) الأرقام القديمة -----------------------------------------------------


def check_banned(root, failures):
    index_files = []
    seen = set()
    for pattern in INDEX_PATTERNS:
        for path in sorted(root.glob(pattern)):
            if path.is_file() and path not in seen:
                seen.add(path)
                index_files.append(path)
    hits = 0
    for path in index_files:
        text = path.read_text(encoding="utf-8", errors="replace")
        for lineno, line in enumerate(text.splitlines(), start=1):
            for phrase in BANNED_PHRASES:
                if phrase in line:
                    hits += 1
                    failures.append(
                        f"رقم قديم ممنوع «{phrase}»: "
                        f"{rel(root, path)}:{lineno}"
                    )
    return {"index_files": len(index_files), "phrases": len(BANNED_PHRASES), "hits": hits}


# --- ٤) الفحص الحي (--check-live بس) ----------------------------------------


def check_live(failures):
    results = []
    for url in LIVE_URLS:
        last_error = None
        for attempt in range(1, 4):
            try:
                request = urllib.request.Request(
                    url, headers={"User-Agent": "ai-agents-arabic-notes-ci/1.0"}
                )
                with urllib.request.urlopen(request, timeout=15) as response:
                    status = response.status
                    response.read(1024)
                if 200 <= status < 400:
                    results.append((url, status, attempt))
                    last_error = None
                    break
                last_error = f"HTTP {status}"
            except (urllib.error.URLError, OSError) as exc:
                last_error = str(exc)
            if attempt < 3:
                time.sleep(2 * attempt)
        if last_error is not None:
            results.append((url, last_error, 3))
            failures.append(f"الرابط الحي واقع: {url} — {last_error} (٣ محاولات)")
    return results


# --- التشغيل ----------------------------------------------------------------


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="فحص جودة الريبو: روابط + خريطة معرفة + أرقام قديمة"
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).resolve().parent.parent,
        help="جذر الريبو (افتراضيًا: الفولدر اللي فوق tools/)",
    )
    parser.add_argument(
        "--check-live",
        action="store_true",
        help="افحص الرابط المنشور حيًا (CI بس؛ اللوكال أوفلاين افتراضيًا)",
    )
    args = parser.parse_args(argv)
    root = args.root.resolve()

    failures = []
    print(f"فحص جودة الريبو: {root}")
    print("-" * 60)

    md_files = iter_md_files(root)
    link_stats = check_links(root, md_files, failures)
    print(
        f"[١] الروابط الداخلية: {link_stats['files']} ملف .md اتفحص "
        f"(بره transcript/)، {link_stats['relative']} رابط نسبي اتتحقق منه، "
        f"{link_stats['external']} خارجي اتخطى، "
        f"{link_stats['anchor']} أنكور اتخطى، "
        f"المكسور: {link_stats['broken']}"
    )

    map_stats = check_map(root, failures)
    if map_stats:
        print(
            f"[٢] خريطة المعرفة: {map_stats.get('courses', 0)} كورس / "
            f"{map_stats.get('topics', 0)} موضوع / "
            f"{map_stats.get('concepts', 0)} مفهوم في map.json "
            f"(المعتمد {EXPECTED['courses']}/{EXPECTED['topics']}/"
            f"{EXPECTED['concepts']})، "
            f"{map_stats.get('unique_topic_files', 0)} ملف موضوع فريد في الخريطة، "
            f"{map_stats.get('topic_files_on_disk', 0)} ملف topics/videos على الديسك، "
            f"{map_stats.get('course_dirs_on_disk', 0)} فولدر كورس على الديسك، "
            f"مراجع مكسورة: {map_stats.get('bad_refs', 0)}"
        )

    banned_stats = check_banned(root, failures)
    print(
        f"[٣] الأرقام القديمة: {banned_stats['index_files']} صفحة فهرسة اتفحصت "
        f"ضد {banned_stats['phrases']} عبارة ممنوعة، "
        f"اللي ظهر: {banned_stats['hits']}"
    )

    if args.check_live:
        for url, status, attempts in check_live(failures):
            print(f"[٤] الرابط الحي: {url} -> {status} (محاولة {attempts})")
    else:
        print("[٤] الرابط الحي: اتخطى (لوكال أوفلاين — شغّله بـ --check-live، وCI بيشغّله)")

    print("-" * 60)
    if failures:
        print(f"فشل: {len(failures)} مشكلة")
        for failure in failures:
            print(f"  ✗ {failure}")
        return 1
    print("نجح: كل الفحوصات عدّت ✓")
    return 0


if __name__ == "__main__":
    sys.exit(main())
