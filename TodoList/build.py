import os
from pathlib import Path
import shutil
from zipfile import ZipFile

import sys

APP_NAME = "TodoList"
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
    copy_local_src("js/version.js", replace_build_number=True)
    copy_local_src("js/storage.js")
    copy_local_src("js/view.js")
    copy_local_src("js/homescreen.js")
    copy_local_src("js/fullscreen.js")
    copy_local_src("js/app.js")
    copy_local_src("js/ui.js")
    copy_local_src("css/app.css")
    copy_local_src("css/ui.css")
    copy_local_src("css/widget.css")
    copy_local_src("img/icons/add.png")
    copy_local_src("img/icons/back.png")
    copy_local_src("img/icons/settings.png")
    copy_local_src("img/icons/list.png")
    copy_local_src("img/icons/delete.png")
    copy_local_src("img/icons/edit.png")
    copy_local_src("img/icons/next.png")
    copy_local_src("img/icons/ok.png")
    copy_local_src("img/icons/box.png")
    copy_local_src("img/icons/todo.png")
    copy_local_src("img/icons/close_stop.png")
    copy_local_src("img/icons/ok-sm-bk.png")
    copy_local_src("img/icons/box-sm-bk.png")
    copy_local_src("img/ui/radiobutton.png")
    copy_local_src("img/ui/radiobutton_active.png")
    copy_local_src("img/ui/bottomnav.png")
    copy_local_src("img/ui/topnav.png")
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
