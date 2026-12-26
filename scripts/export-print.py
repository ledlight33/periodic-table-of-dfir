"""Build every PDF and image in assets/ that is made from the table.

    pip install playwright pypdf        (uses the Chrome that is already installed)
    python scripts/export-print.py      writes into export/, look there first
    python scripts/export-print.py DIR  writes into DIR

Run it after any change to script.js, style.css or the print pages, look at the
result, then copy the files into assets/. It stops with an error when a PDF has a
wrong size or page count, or when a tool is missing from it.
"""
import json
import re
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, NameObject, RectangleObject, StreamObject

REPO = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else REPO / "export"
OUT.mkdir(parents=True, exist_ok=True)

DATA = json.loads((REPO / "tools.json").read_text(encoding="utf-8"))
VERSION = re.search(r"^version: '?([\d.]+)", (REPO / "CITATION.cff").read_text(encoding="utf-8"), re.M).group(1)
MM = 72 / 25.4          # millimetres to PDF points
A1_PX = (3179, 2245)    # A1 landscape at 96 dpi
DARK = (15, 15, 31)     # page colour of print.html, #0f0f1f

TITLE = "The Periodic Table of DFIR"
# file, pages to join, page size in mm (without bleed), bleed in mm, title
PDFS = [
    ("poster-a1.pdf",           ["print.html"],                                  (841, 594), 0, "A1 poster"),
    ("poster-a1-bleed.pdf",     ["print.html?bleed"],                            (841, 594), 3, "A1 poster with 3 mm bleed"),
    ("poster-a3.pdf",           ["print.html?a3"],                               (420, 297), 0, "A3 poster"),
    ("handout-a3-back.pdf",     ["handout-back.html"],                           (420, 297), 0, "A3 handout, back"),
    ("handout-a3-2pages.pdf",   ["print.html?a3", "handout-back.html"],          (420, 297), 0, "A3 handout, two sides"),
    ("handout-a3-bleed.pdf",    ["print.html?a3&bleed", "handout-back.html?bleed"], (420, 297), 3, "A3 handout with 3 mm bleed"),
]


def open_page(browser, name, size, scale=1, media="screen"):
    page = browser.new_page(viewport={"width": size[0], "height": size[1]}, device_scale_factor=scale)
    page.emulate_media(media=media, reduced_motion="reduce")
    page.goto(f"{REPO.as_uri()}/{name}")
    page.evaluate("Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]).then(() => 1)")
    return page


def paint_under(writer, sheet, color, box):
    """Chrome stops about 0.1 mm before the edge of the sheet, which prints as a white hairline.
    Put a rectangle in the page colour under everything else, as large as the sheet."""
    fill = StreamObject()
    red, green, blue = (round(v / 255, 4) for v in color)
    fill.set_data(f"q {red} {green} {blue} rg 0 0 {box.width:.3f} {box.height:.3f} re f Q\n".encode())
    contents = sheet.raw_get("/Contents")
    parts = list(contents) if isinstance(contents.get_object(), ArrayObject) else [contents]
    sheet[NameObject("/Contents")] = ArrayObject([writer._add_object(fill), *parts])


def build_pdfs(browser):
    single = {}
    for name in sorted({page for row in PDFS for page in row[1]}):
        page = open_page(browser, name, A1_PX, media="print")
        path = OUT / (re.sub(r"\W+", "-", name) + ".tmp")
        page.pdf(path=path, print_background=True, prefer_css_page_size=True)
        page.close()
        single[name] = path

    for file, pages, (width, height), bleed, label in PDFS:
        writer = PdfWriter()
        for name in pages:
            writer.append(single[name])
        full = RectangleObject((0, 0, (width + 2 * bleed) * MM, (height + 2 * bleed) * MM))
        trim = RectangleObject((bleed * MM, bleed * MM, (width + bleed) * MM, (height + bleed) * MM))
        for name, sheet in zip(pages, writer.pages):
            size = [round(float(v) / MM, 1) for v in (sheet.mediabox.width, sheet.mediabox.height)]
            if abs(size[0] - width - 2 * bleed) > 0.5 or abs(size[1] - height - 2 * bleed) > 0.5:
                sys.exit(f"{file}: page is {size} mm")
            sheet.mediabox = sheet.cropbox = sheet.bleedbox = full
            sheet.trimbox = trim
            if name.startswith("print.html"):
                paint_under(writer, sheet, DARK, full)
        writer.add_metadata({
            "/Title": f"{TITLE} v{VERSION} - {label}",
            "/Author": "Marino Bekios",
            "/Subject": "Digital forensics and incident response tools as a periodic table. CC BY-NC 4.0. doi.org/10.5281/zenodo.22667666",
            "/Keywords": "DFIR, digital forensics, incident response, periodic table, poster",
            "/Creator": "ledlight33.github.io/periodic-table-of-dfir",
        })
        preferences = writer.create_viewer_preferences()
        preferences.print_scaling = "/None"
        if len(pages) == 2:
            preferences[NameObject("/Duplex")] = NameObject("/DuplexFlipShortEdge")
        writer.compress_identical_objects()
        writer.write(OUT / file)
        check_pdf(file, pages)
    for path in single.values():
        path.unlink()


def check_pdf(file, pages):
    reader = PdfReader(OUT / file)
    if len(reader.pages) != len(pages):
        sys.exit(f"{file}: {len(reader.pages)} pages instead of {len(pages)}")
    for number, sheet in enumerate(reader.pages, 1):
        text = re.sub(r"\s+", "", sheet.extract_text())
        missing = [t["name"] for t in DATA["tools"] if re.sub(r"\s+", "", t["name"]) not in text]
        if missing or f"v{VERSION}" not in text:
            sys.exit(f"{file} page {number}: missing {missing or 'the version'}")
    print(f"  {file}: {len(pages)} page(s), all {len(DATA['tools'])} tools, v{VERSION}")


def build_images(browser):
    # Full resolution image of the table, as tall as the page needs
    page = open_page(browser, "poster.html", (3840, 2160))
    page.screenshot(path=OUT / "poster-4k.png", full_page=True)
    page.close()

    # Share image, 2400 x 1260
    page = open_page(browser, "social-card.html", (1200, 630), scale=2)
    page.screenshot(path=OUT / "og-image.png")
    page.close()

    # The poster on a 16:9 slide, 3840 x 2160
    page = open_page(browser, "print.html", (3840, 2160), media="print")
    page.add_style_tag(content=".container { zoom: 0.9621; margin: 0 auto; }")
    page.screenshot(path=OUT / "poster-slide.png")
    page.close()

    # Slides for talks, only where these pages exist
    for name, image in (("slide-table.html", "slide-1-table.png"), ("slide-qr.html", "slide-2-scan.png")):
        if (REPO / name).exists():
            page = open_page(browser, name, (1920, 1080), scale=2)
            page.screenshot(path=OUT / image)
            page.close()


if __name__ == "__main__":
    with sync_playwright() as p:
        chrome = p.chromium.launch(channel="chrome")
        build_pdfs(chrome)
        build_images(chrome)
        chrome.close()
    print("Ready in", OUT.resolve())
