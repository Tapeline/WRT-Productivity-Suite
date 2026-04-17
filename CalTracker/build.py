import os
from pathlib import Path
import shutil
from zipfile import ZipFile

import sys

APP_NAME = "CaloriesTracker"
BUILD_DIR = Path("build")
SRC_DIR = Path("src")
BUILD_NUMBER_SRC = Path(".build-number")


def copy_local_src(src, *, replace_build_number: bool = False):
    (BUILD_DIR / src).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy(SRC_DIR / src, BUILD_DIR / src)
    if replace_build_number:
        build_number = BUILD_NUMBER_SRC.read_text()
        (BUILD_DIR / src).write_text(
            (BUILD_DIR / src).read_text().replace(
                "%%{{BUILD}}%%", build_number
            )
        )


def build():
    increment_build_number()
    if BUILD_DIR.exists():
        shutil.rmtree(BUILD_DIR)
    BUILD_DIR.mkdir(exist_ok=True, parents=True)
    copy_local_src("info.plist", replace_build_number=True)
    copy_local_src("view.htm", replace_build_number=True)
    copy_local_src("js/storage.js")
    copy_local_src("js/view.js")
    copy_local_src("js/homescreen.js")
    copy_local_src("js/fullscreen.js")
    copy_local_src("js/app.js")
    copy_local_src("css/app.css")
    copy_local_src("css/widget.css")
    copy_local_src("img/add.png")
    copy_local_src("img/calendar_week.png")
    copy_local_src("img/edit.png")
    copy_local_src("img/delete.png")
    copy_local_src("img/back.png")
    copy_local_src("Icon.png")


def increment_build_number():
    if not BUILD_NUMBER_SRC.exists():
        BUILD_NUMBER_SRC.parent.mkdir(parents=True, exist_ok=True)
        BUILD_NUMBER_SRC.write_text("1")
    else:
        build_number = int(BUILD_NUMBER_SRC.read_text())
        BUILD_NUMBER_SRC.write_text(str(build_number + 1))


def package():
    with ZipFile(f"{APP_NAME}.wgz", "w") as wgz:
        wgz.mkdir(APP_NAME)
        for root, _, files in os.walk(BUILD_DIR):
            root = Path(root).relative_to(BUILD_DIR)
            for file in files:
                wgz.write(BUILD_DIR / root / file, APP_NAME / root / file)

TASKS = {
    "build": build,
    "package": package,
}

if __name__ == "__main__":
    tasks = sys.argv[1:]
    for task in tasks:
        TASKS[task]()
