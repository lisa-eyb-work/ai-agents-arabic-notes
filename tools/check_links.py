#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يفحص اللينكات النسبية في كل ملفات الماركداون في الريبو.

ليه؟ الريبو ده معظمه ماركداون مترابط: ملفات الكورسات بتشاور على ملفات المحاور،
والخريطة بتشاور على الكورسات. أول ما فولدر يتحرك أو اسم ملف يتغير، اللينك بيكسر
ومحدش بياخد باله. السكريبت ده بيشتغل في CI على كل PR.

بيتحقق من: إن مسار الملف اللي اللينك بيشاور عليه موجود.
مش بيتحقق من الـanchors (#عنوان) ولا من اللينكات الخارجية (النت مش مضمون في CI).

الاستخدام:
    python3 tools/check_links.py            # يطبع التقرير، ويرجع 1 لو فيه لينك مكسور
    python3 tools/check_links.py --quiet    # الأخطاء بس
"""
import os
import re
import sys
import urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
SKIP_DIRS = {".git", "node_modules", "dist", "out", ".next", ".wrangler", "__pycache__", "_build"}
LINK = re.compile(r"\]\(([^)\s]+)\)")
FENCE = re.compile(r"```.*?```", re.S)


def md_files():
    for dirpath, dirnames, filenames in os.walk(REPO):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            if name.endswith(".md"):
                yield os.path.join(dirpath, name)


def main():
    quiet = "--quiet" in sys.argv
    broken, checked, files = [], 0, 0
    for path in md_files():
        files += 1
        rel_dir = os.path.dirname(path)
        try:
            text = open(path, encoding="utf-8").read()
        except OSError as exc:
            broken.append((os.path.relpath(path, REPO), "مش قادر يقرا الملف: %s" % exc))
            continue
        text = FENCE.sub("", text)  # الكود جوه ``` مش لينكات
        for raw in LINK.findall(text):
            if raw.startswith(("http://", "https://", "mailto:", "tel:", "#", "data:")):
                continue
            target = urllib.parse.unquote(raw.split("#")[0])
            if not target:
                continue
            checked += 1
            full = os.path.normpath(os.path.join(rel_dir, target))
            if not os.path.exists(full):
                broken.append((os.path.relpath(path, REPO), raw))
    if broken:
        print("لينكات مكسورة: %d (من %d لينك)" % (len(broken), checked))
        for src, link in broken[:60]:
            print("  %s → %s" % (src, link))
        return 1
    if not quiet:
        print("تمام: %d لينك نسبي في %d ملف، كلهم بيفتحوا." % (checked, files))
    return 0


if __name__ == "__main__":
    sys.exit(main())
