<h1 align="center">The Periodic Table of DFIR</h1>

<p align="center">
  <i>The definitive visual reference for Digital Forensics & Incident Response.</i>
  <br>
  <b>118 essential tools organized like the periodic table.</b>
</p>

---
<p align="center">
  <img src="https://img.shields.io/badge/version-1.3.3-007ec6.svg" alt="version">
  <img src="https://img.shields.io/badge/tools-118-97ca00.svg" alt="tools">
  <img src="https://img.shields.io/badge/synthetic%20AI-13-ffffff.svg" alt="synthetic AI">
  <img src="https://img.shields.io/badge/categories-9%20%2B%20AI-fe7d37.svg" alt="categories">
  <img src="https://img.shields.io/badge/open%20source-64-4c1.svg" alt="open source">
  <img src="https://img.shields.io/badge/license-MIT%20%2B%20CC%20BY--NC%204.0-lightgrey.svg" alt="license">
  <a href="https://doi.org/10.5281/zenodo.22667666"><img src="https://img.shields.io/badge/DOI-10.5281%2Fzenodo.22667666-007ec6.svg" alt="DOI"></a>
</p>

[![The Periodic Table of DFIR](assets/poster-4k.png)](https://ledlight33.github.io/periodic-table-of-dfir/)

---

## What It Is

A single-page, fully interactive periodic table of the **118 most important tools** in Digital Forensics & Incident Response - from disk imaging to cloud forensics, from reverse engineering to mobile extraction.

Each tile is a real DFIR tool, framework or standard. Hover for a tooltip with the tool's purpose, license, supported platforms, and a link to its official page. Click any tile to open the tool's website.

The layout mirrors the structure of Mendeleev's periodic table - including **lanthanide and actinide-style indicator rows** for Malware Analysis (57-71) and Mobile Forensics (89-103).

In the real periodic table, elements beyond 118 are still hypothetical. Here, **119+** is the space for tools that are new and not yet proven: **Period 8** is a dedicated extension row for the emerging generation of **AI-powered DFIR tools**: Security Copilot, Charlotte AI, Purple AI, Gemini SecOps, Magnet Copilot, Code Insight, Elastic AI Agent, BelkaGPT, Cellebrite Genesis, Mulder, GhidraMCP, IDA MCP, and REA. As they mature, synthetic elements can be "confirmed" and promoted into the main table.

---

## Live Demo

**[View the Periodic Table of DFIR](https://ledlight33.github.io/periodic-table-of-dfir/)**

**[Printable Poster Edition](https://ledlight33.github.io/periodic-table-of-dfir/print.html)** - A1 and A3, ideal for SOC walls and lab posters. See [Printing](#printing) for the finished PDFs.

> **Works on phones too.** A phone shows the same tools in a compact grid, grouped by category. Tap a tile for its details and tap again to open its website. Turn the phone sideways for the full periodic table.

![demo](assets/demo.gif)

---

## Features

- **118 tools** across 9 categories - every major DFIR domain covered
- **Period 8 - Synthetic Elements (119+)** - the AI DFIR generation as white, dashed, unstable tiles; click the **119+** tile to expand the row
- **One-click install commands** - 27 tools carry a copyable `pip` / `brew` / `apt` / `winget` / `docker` command right in the tooltip
- **Color-coded tiles** by category, instantly readable
- **License indicators** - Open Source, Free, Freemium, Commercial, Standard
- **Platform support** in the hover tooltip - Windows, Linux, macOS, Web, Appliance
- **Live search** by name, symbol, category, vendor, platform or license - "magnet axiom" and "sysinternals" both find the right tile
- **Category filters** with URL-shareable hash links
- **Lanthanide-style markers** - hover the row indicator to flash all related tools
- **Open dataset** - the full table as [`tools.json`](https://ledlight33.github.io/periodic-table-of-dfir/tools.json)
- **Keyboard friendly** - every tile, tooltip and copy button can be reached with Tab
- **Print-ready poster and handout** for physical display

---

## Tool Breakdown

| License | Count |
|---|---|
| Open Source | 64 |
| Commercial | 23 |
| Freemium | 11 |
| Free | 12 |
| Standards / Frameworks | 8 |
| **Core table** | **118** |
| Synthetic AI (119-131) | 13 |
| **Grand total** | **131** |

---

## Categories

| Color | Category | Coverage |
|-------|----------|----------|
| Blue | **Disk & Memory Forensics** | Imaging, file systems, memory analysis |
| Orange | **Network Forensics** | PCAP analysis, IDS/IPS, full-packet capture |
| Red | **Malware Analysis & RE** | Reverse engineering, sandboxes, static/dynamic analysis |
| Purple | **Incident Response** | Triage, live response, EDR, threat hunting |
| Cyan | **Mobile Forensics** | iOS, Android, mobile artifact parsers |
| Yellow | **Log Analysis & Threat Intel** | SIEM, CTI platforms, log search |
| Green | **Frameworks & Standards** | NIST, MITRE, ISO, SANS, RFCs |
| Teal | **Cloud Forensics** | AWS, Azure, multi-cloud security tools |
| Silver | **Hybrid Platforms** | All-in-one acquisition + analysis suites |
| White | **AI · Synthetic (119+)** | AI copilots & assistants for DFIR - the unconfirmed elements |

---

## Tech Stack

Pure web - **no frameworks, no build step**.

- HTML5 + CSS Grid (18-column periodic layout)
- Vanilla JavaScript (zero dependencies)
- SVG for the legend / how-to-read element
- Fonts: Inter and Share Tech Mono from Google Fonts, and the Inter files in `assets/fonts` for the print pages

Works offline once cloned, with system fonts as fallback on the website.

---

## Local Development

Just clone and open:

```bash
git clone https://github.com/ledlight33/periodic-table-of-dfir.git
cd periodic-table-of-dfir
# Open index.html in any modern browser
```

No `npm install`, no build step, no server needed. Edit `script.js` to add or modify tools and refresh the page. Run `node scripts/build-tools-json.mjs` to update the open dataset.

---

## File Structure

```
periodic-table-of-dfir/
├── index.html          # Interactive web version
├── print.html          # Printable poster, A1 and A3
├── handout-back.html   # Back of the A3 handout (tool index)
├── poster.html         # Source of the 4K image (3840 px wide)
├── social-card.html    # Source of the share image
├── style.css           # All styling
├── script.js           # Tool data + rendering (single source of truth)
├── tools.json          # Open dataset - generated from script.js
├── scripts/
│   ├── build-tools-json.mjs  # Builds tools.json from script.js
│   └── export-print.py       # Builds the PDFs and images in assets/
├── assets/             # PDFs, preview images, demo, QR codes
│   └── fonts/                # Inter for the print pages (SIL Open Font License)
├── CITATION.cff        # How to cite this work
├── LICENSE             # MIT (code) + CC BY-NC 4.0 (content)
├── CHANGELOG.md        # Version history
├── CONTRIBUTING.md     # How to contribute
└── README.md
```

> **Open dataset:** the full table is published as machine-readable JSON at
> [`tools.json`](https://ledlight33.github.io/periodic-table-of-dfir/tools.json) - name, symbol, category, license, platforms, URL, description, and install command (where available) for all 131 elements. Free for non-commercial use with attribution (CC BY-NC 4.0). Regenerate after data changes with `node scripts/build-tools-json.mjs`.

---

## Printing

| File | What it is |
|---|---|
| [`poster-a1.pdf`](assets/poster-a1.pdf) | Wall poster, A1 landscape |
| [`poster-a3.pdf`](assets/poster-a3.pdf) | The same poster on A3, with larger small print |
| [`handout-a3-2pages.pdf`](assets/handout-a3-2pages.pdf) | A3 handout: the table on the front, a tool index with install commands on the back |
| [`poster-a1-bleed.pdf`](assets/poster-a1-bleed.pdf), [`handout-a3-bleed.pdf`](assets/handout-a3-bleed.pdf) | For print shops: 3 mm bleed on every side, trim size set in the file |
| [`poster-slide.png`](assets/poster-slide.png) | The poster as a 16:9 image for presentations, 3840×2160 |
| [`poster-4k.png`](assets/poster-4k.png) | The table as an image, 3840 px wide |

- **Handout:** A3 landscape, double sided, flip on the **short edge**, so it turns like a book.
- **Print shop:** the files are RGB, the shop converts them to CMYK. The poster is dark to the edge, so ask for an A3 proof before a large print.

---

## Versioning

**v1.3.3** is the current release.

### What's new in v1.3.3
- **SWGDE** takes place 20 in Frameworks & Standards, instead of FACT: free best practice documents for digital and multimedia evidence, from collection to presentation in court
- **ISO 27037** now says that it is also a European standard (EN ISO/IEC 27037)
- License labels are now 64 Open Source, 23 Commercial, 11 Freemium, 12 Free, 8 Standards

### What's new in v1.3.2
- **Core tools renewed:** tcpflow, nfdump, Plaso, AVML, Zircolite, WinPmem, Cloud Forensics Utils, androidqf and SAF join the table, to keep it current and well maintained
- **The synthetic row grows to 13 (119-131):** BelkaGPT, Cellebrite Genesis, Mulder, GhidraMCP, IDA MCP and REA join, and Elastic AI Agent replaces the older AI Assistant name
- **License labels corrected** for Graylog, Security Onion, Volatility and MVT
- Links, descriptions, platforms and install commands reviewed and corrected
- Reg Explorer is now **Re** and Thor is now **Tr**, so no two symbols differ only in letter case
- **Easier to read:** larger tool names that are no longer cut, a dark ring around every license dot, dark letters on the green and the light blue tiles, and a calm background without moving parts
- **Phones:** a compact grid with every tool on screen, and a details panel on the first tap. Before, more than half of the tiles were cut or off screen
- **Better search:** finds vendors, full product names, platforms and licenses, and no longer lights up tiles because of a web address
- **Keyboard:** tooltips, copy buttons and the 119+ tile work without a mouse
- **Print:** exact A1 and A3 sizes, print shop versions with bleed, larger type, a QR code that opens the interactive table, a new handout index and the export script in the repo
- **License wording** is now the same everywhere, the tool data is covered explicitly, and a trademark note was added

Earlier versions are listed in [CHANGELOG.md](CHANGELOG.md).

---

## Contributing

Found a missing tool? Spotted an outdated link? Have a suggestion?

- Open an [issue](https://github.com/ledlight33/periodic-table-of-dfir/issues) on GitHub
- Or reach out on [LinkedIn](https://linkedin.com/in/marbekios)

This project belongs to the DFIR community. Feedback shapes future versions.

---

## License & Usage

This project uses a **dual-license model**:

| Component | License |
|---|---|
| Program code (the logic in `script.js`, `style.css`, the HTML page code, `scripts/`) | [MIT License](LICENSE) |
| Content, wherever it appears (the tool data in `script.js` and `tools.json`, descriptions, categorization, table layout, colors, every exported image and PDF) | [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) |
| Font files in `assets/fonts` (Inter, by The Inter Project Authors) | [SIL Open Font License 1.1](assets/fonts/LICENSE.txt) |

### Use it at work. Really.

"NonCommercial" is often read more narrowly than intended, so to be explicit: **using this inside your organization is free and you do not need to ask.** That includes people working at companies, banks, vendors, agencies and public bodies.

- Print the poster and hang it in your lab, office, SOC or classroom
- Display the unmodified poster, with credit, at a conference stand, but not as advertising for a product
- Share the files with your colleagues, your team or your students
- Use the table in internal training, onboarding, playbooks and reference material
- Use it in university teaching, lectures and academic presentations
- Quote it, cite it, and build further non-commercial work upon it, with credit

Working for a for-profit company does not make your use commercial. What matters is **the purpose of the use, not who signs your paycheck**.

### Commercial Use & Collaboration

**Permission is needed to sell it, to put it in a paid product or commercial service, or to use it in marketing.** In detail, the following **require prior written permission**:

- Reselling the poster, prints, or the work in any form
- Bundling it into a paid product, paid training course, or subscription offering
- Integration into commercial products, platforms, or paid services
- Use in marketing, promotional, or revenue-generating materials
- Publishing it on advertising-supported or otherwise monetized sites
- Custom commissions, partnerships, or sponsored/branded versions

To inquire about commercial licensing or any form of collaboration, please contact the author directly (see below).

All rights not expressly granted are reserved by the author.

### Names & Trademarks

Independent project. Product names and trademarks belong to their owners. Listing does not imply affiliation or endorsement. The licenses above do not cover those names and trademarks.

---

## Citation

If you use this work in research, teaching or a publication, please cite it:

> Bekios, M. (2026). *The Periodic Table of DFIR* [Data set]. Zenodo. https://doi.org/10.5281/zenodo.22667666

```bibtex
@misc{bekios_periodic_table_dfir,
  author       = {Bekios, Marino},
  title        = {The Periodic Table of DFIR},
  year         = {2026},
  publisher    = {Zenodo},
  doi          = {10.5281/zenodo.22667666},
  url          = {https://doi.org/10.5281/zenodo.22667666}
}
```

The DOI above is the *concept DOI*: it always resolves to the newest version. Every release also has its own DOI, for v1.3.3 it is `10.5281/zenodo.25668365`.
GitHub's **Cite this repository** button reads [`CITATION.cff`](CITATION.cff) and produces the same thing in APA and BibTeX.

---

## Author & Contact

Created by **Marino Bekios** - Cybersecurity Professional

- **Website:** [marinobekios.com](https://marinobekios.com/)
- **LinkedIn:** [linkedin.com/in/marbekios](https://linkedin.com/in/marbekios)

For commercial licensing, partnerships, custom work, or any collaboration - please reach out via the website or LinkedIn.

---

## Credits & Acknowledgements

Inspired by Dmitri Mendeleev's original periodic table (1869) and the countless DFIR practitioners who build, maintain, and document the tools listed here. Every tile represents real work by real teams that the community depends on.

Special thanks to the open-source contributors behind the open-source tools in this collection.

---

*If this helped you, give it a star - it helps others find it too.*
