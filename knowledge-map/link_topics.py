#!/usr/bin/env python3
"""يولّد فوتر ربط في آخر كل ملف موضوع من knowledge-map/map.json.

الاستخدام:
    python3 knowledge-map/link_topics.py           # يولّد/يحدّث الفوترات
    python3 knowledge-map/link_topics.py --check   # يتحقق بس، من غير كتابة
                                                   # (exit 1 لو فيه ملف هيتغيّر)

كل فوتر فيه تلات حتت، من بيانات الخريطة بس:
  - قبله: prereq_topics (اللي يستحسن يتقرا/يتراجع الأول)
  - بعده: unlocks_topics (المواضيع اللي الموضوع ده بيفتحها)
  - نفس المفاهيم في كورسات تانية: appearances بتاعة مفاهيم الموضوع
    من كورسات مختلفة، بحد أقصى SAME_CONCEPT_CAP روابط لكل مفهوم
    (الأكمل/primary الأول) مع ذكر عدد اللي اتقص.

الفوتر محصور بين علامتين ثابتتين (START/END تحت) فإعادة التشغيل
بتستبدله في مكانه من غير تكرار، وبيتحط قبل </div> الختامية لو موجودة
(الملفات ملفوفة في <div dir="rtl"> فالفوتر بيورث الـRTL).
الملف اللي فيه أكتر من موضوع (كورس ١: ١١ قسم في README واحد) بياخد
قسم واحد مجمّع في آخره بدل فوتر مكرر لكل قسم.

ما تعدّلش الفوترات بإيدك: أي تعديل مكانه map.json (عن طريق build.py)
وبعدين إعادة تشغيل السكريبت ده. مكتبة بايثون القياسية بس.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
MAP_PATH = os.path.join(HERE, "map.json")

START = "<!-- link-topics:start -->"
END = "<!-- link-topics:end -->"

# حد أقصى لروابط «نفس المفهوم» لكل مفهوم في الفوتر الواحد؛
# اللي يزيد بيتقال عدده وبيتشاور على كتالوج المفاهيم.
SAME_CONCEPT_CAP = 4

_ARABIC_DIGITS = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")


def ar_num(n):
    """رقم بأرقام عربية مشرقية، زي أسلوب الريبو."""
    return str(n).translate(_ARABIC_DIGITS)


def course_label(course_id):
    """c07 -> كورس ٧"""
    return "كورس " + ar_num(int(course_id[1:]))


class Map:
    def __init__(self):
        with open(MAP_PATH, encoding="utf-8") as f:
            data = json.load(f)
        self.courses = {c["id"]: c for c in data["courses"]}
        self.topics = {t["id"]: t for t in data["topics"]}
        self.concepts = {c["id"]: c for c in data["concepts"]}
        self.topic_order = [t["id"] for t in data["topics"]]
        self._validate()

    def topic_path(self, topic):
        """مسار ملف الموضوع من جذر الريبو. file نسبي لمجلد الكورس."""
        return os.path.join(
            "courses", self.courses[topic["course"]]["dir"], topic["file"]
        )

    def _validate(self):
        errors = []
        for t in self.topics.values():
            if t["course"] not in self.courses:
                errors.append("%s: كورس مش معروف %s" % (t["id"], t["course"]))
                continue
            if not os.path.isfile(os.path.join(REPO, self.topic_path(t))):
                errors.append("%s: ملف مش موجود %s" % (t["id"], self.topic_path(t)))
            for field in ("prereq_topics", "unlocks_topics"):
                for ref in t[field]:
                    if ref not in self.topics:
                        errors.append("%s: %s بتشاور على موضوع مش موجود %s"
                                      % (t["id"], field, ref))
            for ref in t["concepts"]:
                if ref not in self.concepts:
                    errors.append("%s: مفهوم مش موجود %s" % (t["id"], ref))
        for c in self.concepts.values():
            for ref in c["appearances"]:
                if ref not in self.topics:
                    errors.append("%s: ظهور في موضوع مش موجود %s" % (c["id"], ref))
        if errors:
            raise SystemExit("map.json فيه مراجع مكسورة، وقفت قبل أي كتابة:\n  "
                             + "\n  ".join(errors))


def rel_link(from_file, to_path):
    """رابط نسبي من مجلد from_file (نسبي للريبو) إلى to_path (نسبي للريبو)."""
    rel = os.path.relpath(to_path, os.path.dirname(from_file) or ".")
    rel = rel.replace(os.sep, "/")
    if any(ch in rel for ch in " ()"):
        rel = "<" + rel + ">"
    return rel


def topic_link(m, from_file, topic):
    text = topic["title"].replace("[", "\\[").replace("]", "\\]")
    label = course_label(topic["course"])
    # مواضيع كورس ١ أقسام جوه ملف واحد، فالتوقيت هو اللي بيحدد مكانها.
    if topic["course"] == "c01" and topic.get("where"):
        label += " — " + topic["where"]
    return "[%s](%s) (%s)" % (text, rel_link(from_file, m.topic_path(topic)), label)


def same_concept_groups(m, topic):
    """[(مفهوم, [مواضيع من كورسات تانية], عدد_المتقص)] لمفاهيم الموضوع.

    الترتيب: الظهور الأكمل (primary) الأول، وبعده ترتيب appearances
    في الخريطة. المفاهيم اللي مالهاش ظهور برّه كورس الموضوع بتتساب.
    """
    groups = []
    for kid in topic["concepts"]:
        concept = m.concepts[kid]
        others = [m.topics[ref] for ref in concept["appearances"]
                  if ref != topic["id"]
                  and m.topics[ref]["course"] != topic["course"]]
        others.sort(key=lambda t: t["id"] != concept["primary"])  # primary الأول
        if others:
            groups.append((concept, others[:SAME_CONCEPT_CAP],
                           len(others) - SAME_CONCEPT_CAP))
    return groups


def concept_links(m, from_file, concept, shown, truncated):
    links = " · ".join(topic_link(m, from_file, t) for t in shown)
    if truncated > 0:
        catalog = rel_link(from_file, os.path.join("knowledge-map", "concepts.md"))
        links += " · و%s تانيين في [كتالوج المفاهيم](%s)" % (ar_num(truncated), catalog)
    return links


def topic_lines(m, from_file, topic, compact=False):
    """سطور الربط لموضوع واحد (من غير العنوان)."""
    lines = []
    if topic["prereq_topics"]:
        links = " · ".join(topic_link(m, from_file, m.topics[ref])
                            for ref in topic["prereq_topics"])
        lines.append("- **قبله — راجع/اقرا الأول:** " + links)
    if topic["unlocks_topics"]:
        links = " · ".join(topic_link(m, from_file, m.topics[ref])
                            for ref in topic["unlocks_topics"])
        lines.append("- **بعده — الموضوع ده بيفتح:** " + links)
    groups = same_concept_groups(m, topic)
    if groups and compact:
        parts = ["**%s:** %s" % (c["name"], concept_links(m, from_file, c, shown, trunc))
                 for c, shown, trunc in groups]
        lines.append("- **نفس المفاهيم في كورسات تانية:** " + " · ".join(parts))
    elif groups:
        lines.append("- **نفس المفاهيم في كورسات تانية:**")
        for c, shown, trunc in groups:
            lines.append("  - **%s:** %s"
                         % (c["name"], concept_links(m, from_file, c, shown, trunc)))
    if not lines:
        lines.append("- لسه مفيش روابط مسجلة للموضوع ده في الخريطة.")
    return lines


def source_line(from_file):
    km = rel_link(from_file, os.path.join("knowledge-map", "README.md"))
    return ("*قسم مولّد آليًا من [خريطة المعرفة](%s) بـ`knowledge-map/link_topics.py` "
            "— من إعداد أحمد عبدالله. ما تعدّلوش بإيدك؛ أي تعديل مكانه `map.json` "
            "وبعدين إعادة تشغيل السكريبت.*" % km)


def build_block(m, from_file, topics):
    """كتلة الفوتر كاملة بالعلامتين، لملف فيه موضوع واحد أو أكتر."""
    out = [START, "", "---", ""]
    if len(topics) == 1:
        out += ["## ربط الموضوع ده بباقي الخريطة", "", source_line(from_file), ""]
        out += topic_lines(m, from_file, topics[0])
    else:
        out += ["## ربط مواضيع الملف ده بباقي الخريطة", "", source_line(from_file), "",
                "الملف ده فيه %s موضوع (أقسام في نفس الملف)، وده ربط كل واحد "
                "فيهم باللي قبله واللي بيفتحه ونفس مفاهيمه في كورسات تانية:"
                % ar_num(len(topics)), ""]
        for t in topics:
            heading = "### " + t["title"]
            if t.get("where"):
                heading += " — " + t["where"]
            out += [heading, ""]
            out += topic_lines(m, from_file, t, compact=True)
            out.append("")
        out.pop()  # آخر سطر فاضي زيادة
    out += ["", END]
    return "\n".join(out)


def upsert(text, block, path):
    """يستبدل الكتلة المولّدة لو موجودة، أو يحطها قبل </div> الختامية."""
    n_start, n_end = text.count(START), text.count(END)
    if n_start or n_end:
        if n_start != 1 or n_end != 1 or text.index(START) > text.index(END):
            raise SystemExit("%s: علامات link-topics ملخبطة (%d start / %d end)، "
                             "صلّحها بإيدك الأول" % (path, n_start, n_end))
        i = text.index(START)
        j = text.index(END) + len(END)
        return text[:i] + block + text[j:]
    idx = text.rfind("</div>")
    if idx == -1:
        return text.rstrip("\n") + "\n\n" + block + "\n"
    return text[:idx].rstrip("\n") + "\n\n" + block + "\n\n" + text[idx:]


def main(argv):
    check = "--check" in argv
    m = Map()

    # تجميع المواضيع على ملفاتها، بترتيب ظهورها في الخريطة.
    by_file = {}
    for tid in m.topic_order:
        t = m.topics[tid]
        by_file.setdefault(m.topic_path(t), []).append(t)

    changed, unchanged = [], 0
    for rel_path, topics in by_file.items():
        abs_path = os.path.join(REPO, rel_path)
        with open(abs_path, encoding="utf-8") as f:
            old = f.read()
        new = upsert(old, build_block(m, rel_path, topics), rel_path)
        if new == old:
            unchanged += 1
            continue
        changed.append(rel_path)
        if not check:
            with open(abs_path, "w", encoding="utf-8") as f:
                f.write(new)

    print("مواضيع: %d في %d ملف | اتغيّر: %d | زي ما هو: %d%s"
          % (len(m.topics), len(by_file), len(changed), unchanged,
             " (فحص بس، ما اتكتبش حاجة)" if check else ""))
    for p in changed:
        print("  " + ("هيتغيّر: " if check else "اتكتب: ") + p)
    return 1 if check and changed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
