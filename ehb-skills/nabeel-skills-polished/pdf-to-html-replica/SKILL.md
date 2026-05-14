---
name: pdf-to-html-replica
description: >
  PDF to HTML Replica — converts any PDF into a single, standalone HTML file that visually
  matches the original document with pixel-accurate fidelity. Use this skill whenever the
  user wants to: convert a PDF to HTML, replicate a PDF's layout in HTML, create an HTML
  version of a PDF document, reproduce a PDF's visual appearance in a browser, or transform
  a PDF into a web-ready format. Also trigger when the user says things like "turn this PDF
  into HTML", "make an HTML copy of this PDF", "convert PDF to webpage", "replicate this
  PDF in HTML", "PDF to HTML conversion", or any variation involving PDF → HTML transformation.
  This skill produces a single .html file with all styles inline, preserving typography,
  layout, spacing, and structure — images become styled placeholder divs.
  EHB INTEGRATION: When converting EHB Technologies PDFs (CRB certificates · bank statements ·
  legal documents · medical reports · franchise agreements · tax forms · multi-language Urdu/English),
  auto-coordinate with ehb-crb-auto-architect (cert template) · ehb-blockchain-auto-architect
  (cert hash on PDF) · ehb-content-simplifier (multilingual content handling).
  AI INTEGRATION: Per founder lock — AI-powered table detection · AI text/image segmentation ·
  AI multilingual OCR (Urdu native script support · Arabic for UAE Phase 2).
---

> **POLISHED v2.0 · 2026-05-13**
> **Original author:** Nabeel (pdf-to-html-replica cluaid skill · uploaded 2026-05-13)
> **Polished by:** Claude pair with Muhammad Rafi (founder · EHB Technologies)
> **Changes from v1.0:** Added EHB integration · AI integration (founder lock) · EHB cert PDF patterns · pair-with declarations · changelog. ALL original content preserved.

---

## 🟢 EHB INTEGRATION NOTICE (NEW · added 2026-05-13)

When converting EHB PDFs (certificates · statements · agreements · reports), apply EHB-specific patterns:

**Common EHB PDF types to convert:**
- **CRB Certificates** — "EHB Verified [Role] · L[X] · [Regulator #]" with QR + blockchain hash
- **PSS Verification PDFs** — KYC tier confirmations
- **Wallet Statements** — multi-currency transactions · 5-way revenue routing
- **Franchise Agreements** — anti-MLM compliant legal docs
- **Job Contracts (JPS)** — salary disbursement records
- **DMO Audit Reports** — slashing history · complaint resolutions
- **Industry-specific PDFs** — medical reports (WMS) · legal briefs (OLS) · education certificates (HPS)

**Pair with EHB skills:**
- `ehb-crb-auto-architect` — provides cert template + QR + blockchain hash
- `ehb-blockchain-auto-architect` — embeds blockchain reference in HTML
- `ehb-content-simplifier` — multilingual content (Urdu + English)
- `ehb-wallet-auto-architect` — wallet statement PDFs

---

## 🤖 AI INTEGRATION NOTICE (CRITICAL · founder lock 2026-05-13)

Per founder requirement: AI must be integrated everywhere.

**AI hooks for PDF conversion:**
- AI table detection (replace heuristic with AI vision for complex tables)
- AI text/image segmentation (better than rect/line detection alone)
- AI multilingual OCR (Urdu Nastaleeq · Arabic · regional scripts)
- AI accessibility audit on output HTML (alt text · contrast)
- AI table semantic understanding (column types · monetary alignment)

Pair with `ehb-ai-marketplace-auto-architect` for orchestration.

---

# PDF to HTML Replica

## Goal
Produce a single standalone HTML file that is a pixel-accurate visual replica of a given PDF. The output should look like a screenshot of the PDF rendered in a browser.

## Core Principle
Fidelity above all else. Do not improve, simplify, or redesign — reproduce exactly what the PDF shows. Every margin, font size, color, and spacing decision in the HTML should trace back to a measurement taken from the PDF.

---

## Step-by-Step Workflow

### Step 1 — Install Dependencies
```bash
pip install pymupdf --break-system-packages -q
# If pymupdf is unavailable (e.g. restricted network), pdfplumber is the fallback:
pip install pdfplumber --break-system-packages -q
```
PyMuPDF (fitz) is preferred. If unavailable, pdfplumber is a capable fallback.

### Step 2 — Extract PDF Layout
Run the extraction script at scripts/extract_layout.py:
```bash
python scripts/extract_layout.py <path-to-pdf> <output-json-path>
```
The JSON contains per page: dimensions, text blocks (x/y/size/color/bold/italic), image blocks, rects, and lines. Extract rects and lines too — they are essential for detecting table structure.

### Step 3 — Detect Tables
Before generating HTML, identify table regions:
1. Inspect rects and lines. Repeated vertical lines at consistent x-positions = column boundaries. Consistent row heights = row boundaries.
2. Map each text block (x, y) to a (row_index, col_index).
3. Text inside a table area must be rendered with an HTML table — never absolute-positioned divs.

```python
def get_col(x):
    for i, c in enumerate(COLS):
        if c['left']-2 <= x < c['right']+2: return i
    return -1
```

### Step 4 — Generate HTML

#### Page Shell
```css
.page { position:relative; width:595px; height:842px; background:#fff; overflow:hidden }
.pages-wrapper { display:flex; flex-direction:column; align-items:center; padding:20px 0; gap:20px }
```

#### Header/Footer Text — CSS Class Optimization
Define class defaults covering ~100% of common values. Emit only deviations inline. This saves ~55% file size vs fully-inline styles.

```css
.t { position:absolute; white-space:nowrap; overflow:visible; line-height:1;
     font-family:Arial,Helvetica,sans-serif; font-size:9px; color:#000 }
.t.sz6 { font-size:6.2px }
.t.sz8 { font-size:8px }
.t.sz12 { font-size:12px }
.b { font-weight:bold }
```

```html
<!-- Only left and top inline — everything else from class -->
<div class="t b" style="left:305px;top:25px;">04 April 2026</div>
```

#### Word Consolidation (header/footer)
pdfplumber extracts individual words. Consolidate same-y-line words into single spans before rendering:

```python
def consolidate(blocks):
    # Group by y (+-1.5px tolerance)
    # Within each y-group, merge runs with gap < font_size*2.5 and same style
    # Output one span per visual text run
    pass
```

#### Semantic Table Structure — CRITICAL
Never use position:absolute + left/top inside table cells. Use semantic HTML:

```html
<table class="tx-table" style="left:57px;top:271px">
  <colgroup>
    <col style="width:58.7px">
    <col style="width:148.6px">
  </colgroup>
  <thead>
    <tr>
      <th>Date</th>
      <th>Description</th>
      <th>Type</th>
      <th class="num">Money In</th>
      <th class="num">Money Out</th>
      <th class="num">Balance</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>01 Mar 24</td>
      <td>D&amp;G APPLIANCE CARE</td>
      <td>DD</td>
      <td class="num"></td>
      <td class="num">2.70</td>
      <td class="num">97.56</td>
    </tr>
  </tbody>
</table>
```

```css
.tx-table { position:absolute; border-collapse:collapse; table-layout:fixed }
.tx-table th {
  font-weight:bold; font-size:9px; font-family:Arial,Helvetica,sans-serif; color:#000;
  text-align:left; padding:9px 4px 0 6.5px; height:25px; vertical-align:top;
  border-top:1px solid #999; border-bottom:1px solid #999; border-right:1px solid #999;
}
.tx-table th:first-child { padding-left:0 }
.tx-table th:last-child  { border-right:none }
.tx-table td {
  font-size:9px; font-family:Arial,Helvetica,sans-serif; color:#000;
  padding:9px 4px 0 6.5px; height:25px; vertical-align:top;
  border-right:1px solid #999; border-bottom:1px solid #999; overflow:hidden;
}
.tx-table td:first-child { padding-left:0 }
.tx-table td:last-child  { border-right:none }
/* Right-align money/number columns */
.tx-table th.num, .tx-table td.num { text-align:right; padding-left:0; padding-right:4px }
```

#### Table Border Rules (financial documents)
Most bank statements use:
- No outer left/right border: first-child has no left border, last-child has no right border
- Header row: top + bottom border (via thead th)
- Data rows: only right borders (column separators), NO horizontal lines between rows

```css
/* Remove bottom border from data rows */
.tx-table td { border-bottom:none }
/* Per-page overrides when needed */
#page-1 .tx-table td, #page-2 .tx-table td { border-bottom:none }
```

#### Cell Content Consolidation
Merge multiple word blocks in one cell into a single string:

```python
def consolidate_cell(blocks):
    if not blocks: return '', False
    y_min = min(b['y'] for b in blocks)
    primary = [b for b in blocks if b['y'] - y_min <= 5]  # first line only
    sb = sorted(primary, key=lambda b: b['x'])
    text = sb[0]['text']
    for i in range(1, len(sb)):
        gap = sb[i]['x'] - (sb[i-1]['x'] + sb[i-1]['width'])
        spaces = max(1, round(gap / max(sb[i-1]['font_size'] * 0.28, 1)))
        text += ' ' * spaces + sb[i]['text']
    return text.strip(), any(b['bold'] for b in sb)
```

#### Footer-in-Table Trap
Text near the bottom of a page (e.g. "(Continued on next page)") often has a y-coordinate inside the table's y-range, causing it to land in the last table row. Intercept and re-emit it as a footer div:

```python
if '(Continued' in b['text'] or 'page)' in b['text']:
    continue  # skip from table_cells
# After </table>:
out.append('<div class="t" style="left:57px;top:720px;">(Continued on next page)</div>')
```

#### Image Handling
Use real img tags when a URL is available; fall back to placeholder div:

```css
.logo { position:absolute; object-fit:contain }
```
```html
<img class="logo" src="<url>" style="left:57px;top:23px;width:50.5px;height:32.5px">
```

---

## Print CSS — CRITICAL

The problem: 595px CSS at 96dpi = ~157mm, not 210mm (A4). Content prints at only 75% width without correction.

The fix: zoom:1.333 scales 595px to 793.7px (~210mm) and 842px to 1122.5px (~297mm).
- Use zoom (not transform:scale) — zoom affects the layout box so page breaks work correctly.
- Use exactly 1.333 — 1.334 causes 842px x 1.334 = 1123.5px > 1122.5px, creating a blank page after every printed page.

```css
@media print {
  @page { size:A4 portrait; margin:0 }
  body {
    background:#fff; margin:0; padding:0;
    -webkit-print-color-adjust:exact; print-color-adjust:exact;
  }
  .pages-wrapper { display:block; padding:0; gap:0 }
  .page {
    width:595px; height:842px;
    zoom:1.333;
    page-break-after:always; break-after:page;
    page-break-inside:avoid; break-inside:avoid;
    overflow:hidden; margin:0;
  }
  .page:last-child { page-break-after:auto; break-after:auto }
}
```

---

## File Generation Best Practice

Always generate the full HTML in a single Python script write — never use incremental Edit tool operations on large files. The Edit tool silently truncates files over ~2000 lines, dropping pages without warning.

```python
out = []
# ... build everything ...
html = '\n'.join(out)
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(html)
```

Always verify after generation:
```bash
grep -c "PAGE" output.html    # must match PDF page count
tail -3 output.html           # must end with </html>
wc -l output.html             # sanity check
```

---

## Font Fallback Guide
| PDF Font | CSS Stack |
|---|---|
| Arial, Helvetica | Arial, Helvetica, sans-serif |
| Times, TimesNewRoman | "Times New Roman", Times, serif |
| Courier | "Courier New", Courier, monospace |
| Calibri | Calibri, "Gill Sans", sans-serif |
| Verdana | Verdana, Geneva, sans-serif |
| Unknown sans-serif | Arial, sans-serif |
| Unknown serif | "Times New Roman", serif |

---

## Common Pitfalls

| Pitfall | Fix |
|---|---|
| Coordinate flip | No flip needed. pdfplumber and PyMuPDF both use top-left origin. Use y directly as CSS top. |
| Sub-pixel borders invisible | Use 1px not 0.6px. Sub-pixel borders often render as nothing on screen. |
| Float colors from pdfplumber | (0.6,0.6,0.6) means #999999. Convert: int(r*255) etc. |
| Absolute divs in table cells | Use td with padding — never position:absolute;left:X;top:Y inside cells. |
| Outer table borders | Most PDFs have no outer left/right table border. Use td:last-child{border-right:none}. |
| Blank pages when printing | zoom value too high. Use exactly 1.333. |
| Word splitting in cells | Run consolidate_cell() to merge words into one string per cell. |
| Footer trapped in table | Intercept "(Continued...)" before table assignment; re-emit after </table>. |
| f-string backslash error | Cannot use backslash inside {} in f-strings. Use intermediate variables. |
| Edit tool truncation | Never edit large HTML with Edit tool. Always regenerate fully via Python script. |

---

## Quality Checklist
- [ ] Page count in HTML matches PDF
- [ ] File ends with </html> (not truncated)
- [ ] Zero position:absolute divs with left/top inside table cells
- [ ] Tables use thead/th and tbody/td
- [ ] Printing fills full A4 with no blank pages between pages
- [ ] Table borders match original (no outer left/right edges)
- [ ] File size reasonable (37-85 KB for 7-page bank statement after optimization)

---

## 🟢 EHB-SPECIFIC PDF PATTERNS (NEW · added 2026-05-13)

When converting EHB PDFs, ADD these EHB-specific handling:

### EHB Cert PDF → HTML Pattern

EHB certificates have standard structure (from `ehb-crb-auto-architect` Auto-Manager 5):

```
┌────────────────────────────────────────┐
│  [EHB Logo]  EHB Verified [Role]       │
│              L[X] · [Industry Code]    │
│              Issue Date: [date]        │
│              Expiry: [date+1yr]        │
│              Holder: [name]            │
│              ID: [PMDC #XXX]           │
│              Serial: EHB-PK-EDU-...    │
│  [QR Code]                             │
│              Blockchain hash: 0xabc... │
└────────────────────────────────────────┘
```

When converting:
1. Preserve QR code as `<img>` (link to blockchain explorer)
2. Add `data-blockchain-hash` attribute for tamper-check
3. Add multilingual labels (English + Urdu side-by-side)
4. Add accessibility: `alt="EHB Verified Doctor L6 Certificate"`

### EHB Wallet Statement Pattern

EHB wallet statements have 5-way revenue routing visible. Tables should preserve:
- Date · Type · Counterparty · Currency · In/Out · Balance
- Use `.num` class for monetary columns (right-aligned)
- 5-way split rows: HQ · Sub · Master · Agent · Reserve (color-coded)

### Multilingual PDF Handling

For EHB Urdu PDFs (Nastaleeq script):
- Add `dir="rtl"` to wrap element
- Use Nastaleeq web font: `font-family: "Jameel Noori Nastaleeq", serif`
- Preserve right-to-left text flow
- Numerals can be Urdu (۰-۹) or Arabic (٠-٩) — preserve original

### Blockchain Verification Footer

For EHB certs converted to HTML, ADD a footer block:

```html
<footer class="ehb-blockchain-verify">
  <p>This certificate is anchored on Polkadot blockchain.</p>
  <a href="https://blockchain-explorer.ehb.tech/cert/0xabc123..." target="_blank">
    Verify authenticity
  </a>
  <p class="qr-text">Or scan QR code with EHB app</p>
</footer>
```

---

## 🟢 EHB COORDINATION WITH OTHER SKILLS (NEW · added 2026-05-13)

| EHB Skill | When pdf-to-html-replica pairs with it |
|-----------|---------------------------------------|
| ehb-crb-auto-architect | Cert PDF template + QR + verification |
| ehb-blockchain-auto-architect | Blockchain hash embedding · verification link |
| ehb-content-simplifier | Multilingual content (Urdu/English) |
| ehb-wallet-auto-architect | Wallet statement PDFs |
| ehb-dmo-auto-architect | Audit report PDFs |
| ehb-uiux-auto-designer | HTML output respects EHB themes |
| website-design-extractor (Nabeel) | Style consistency with web app |

---

## CHANGELOG

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| **v2.0** | 2026-05-13 | Nabeel (original) + Claude pair with Muhammad Rafi (polish) | Added EHB integration · AI integration · EHB cert/statement/multilingual PDF patterns · blockchain verification footer · pair-with declarations · changelog. ALL original v1.0 content preserved. |
| v1.0 | (original) | Nabeel | Initial creation. PDF → HTML pixel-accurate · pymupdf/pdfplumber · table detection · CSS class optimization · print A4 zoom 1.333. |

---

*pdf-to-html-replica skill · v2.0 · 2026-05-13*
