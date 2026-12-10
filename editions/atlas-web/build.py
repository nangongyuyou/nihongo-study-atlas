"""Build a local V4 reader using the released content and the editable runtime."""

from argparse import ArgumentParser
import base64
import gzip
import hashlib
from pathlib import Path
import re


ASSETS = Path(__file__).resolve().parent / "assets"
ORIGINAL_SHA256 = "ec12ba6c818af8836b9e71b0f4b44a595608ba13c0177a559fff4c7541d2790f"
STYLES = ("book.css", "labs.css", "v2.css", "practice_v3.css", "v3.css", "v4.css")
SCRIPTS = (
    "common.js", "overlay_v3.js", "labs.js", "lessons.js", "tools.js", "practice.js",
    "figures.js", "lite_drawings.js", "contrasts.js", "course_v2.js", "scenes_v3.js",
    "cross_v2.js", "supplements.js", "chapter_labs_v3.js", "scene_v4.js",
    "plates.js", "layout_v4.js",
)


def build(original: Path, output: Path) -> None:
    data = original.read_bytes()
    if hashlib.sha256(data).hexdigest() != ORIGINAL_SHA256:
        raise ValueError("Input must be the original Taizen-V4-illustrated.html")
    html = data.decode("utf-8")
    style = re.search(r"<style>(.*?)</style>", html, re.S)
    runner = re.search(r"KotobaInflate\(Uint8Array.from\(atob\('([A-Za-z0-9+/=]+)'\)", html)
    if not style or not runner:
        raise ValueError("V4 runtime blocks not found")
    font_start = style[1].index('@font-face{font-family:"Rounded Han CN Pictographs"')
    fonts = style[1][font_start:]
    css = "\n".join((ASSETS / name).read_text("utf-8") for name in STYLES)
    scripts = "\n;\n".join((ASSETS / name).read_text("utf-8") for name in SCRIPTS).encode("utf-8")
    packed = base64.b64decode(runner[1])
    if gzip.decompress(packed) != scripts:
        packed = gzip.compress(scripts, compresslevel=9, mtime=0)
    runner_data = base64.b64encode(packed).decode("ascii")
    html = html[:runner.start(1)] + runner_data + html[runner.end(1):]
    html = html[:style.start(1)] + css + fonts + html[style.end(1):]
    output.parent.mkdir(parents=True, exist_ok=True)
    with output.open("xb") as stream:
        stream.write(html.encode("utf-8"))


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("original", type=Path)
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    build(args.original, args.output)
