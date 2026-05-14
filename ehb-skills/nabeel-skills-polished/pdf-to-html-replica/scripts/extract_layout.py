#!/usr/bin/env python3
"""
PDF Layout Extractor for pdf-to-html-replica skill.
Extracts precise layout information from a PDF.
Uses PyMuPDF (fitz) if available; falls back to pdfplumber.

Usage:
    python extract_layout.py <input.pdf> <output.json>
"""

import sys
import json


def rgb_to_hex_fitz(color):
    """Convert PyMuPDF color value to hex string."""
    if color is None:
        return "#000000"
    if isinstance(color, int):
        r = (color >> 16) & 0xFF
        g = (color >> 8) & 0xFF
        b = color & 0xFF
        return f"#{r:02x}{g:02x}{b:02x}"
    if isinstance(color, (list, tuple)) and len(color) >= 3:
        r = int(color[0] * 255)
        g = int(color[1] * 255)
        b = int(color[2] * 255)
        return f"#{r:02x}{g:02x}{b:02x}"
    if isinstance(color, float):
        v = int(color * 255)
        return f"#{v:02x}{v:02x}{v:02x}"
    return "#000000"


def extract_with_fitz(pdf_path):
    """Extract layout using PyMuPDF (fitz) — preferred method."""
    import fitz

    doc = fitz.open(pdf_path)
    pages_data = []

    for page_index, page in enumerate(doc):
        page_rect = page.rect
        page_width = round(page_rect.width, 2)
        page_height = round(page_rect.height, 2)

        page_data = {
            "page_number": page_index + 1,
            "width": page_width,
            "height": page_height,
            "text_blocks": [],
            "images": []
        }

        blocks = page.get_text("rawdict", flags=fitz.TEXT_PRESERVE_WHITESPACE)["blocks"]

        for block in blocks:
            if block["type"] == 0:
                for line in block.get("lines", []):
                    for span in line.get("spans", []):
                        text = span.get("text", "")
                        if not text.strip():
                            continue

                        bbox = span["bbox"]
                        font_size = round(span.get("size", 12), 2)
                        if font_size <= 0:
                            continue

                        font_name = span.get("font", "Arial")
                        flags = span.get("flags", 0)
                        is_bold = bool(flags & 16)
                        is_italic = bool(flags & 2)
                        color_hex = rgb_to_hex_fitz(span.get("color", 0))

                        x0, y0, x1, y1 = bbox
                        width = round(x1 - x0, 2)
                        height = round(y1 - y0, 2)

                        page_data["text_blocks"].append({
                            "text": text,
                            "x": round(x0, 2),
                            "y": round(y0, 2),
                            "width": max(width, 1),
                            "height": max(height, font_size * 1.2),
                            "font_name": font_name,
                            "font_size": font_size,
                            "bold": is_bold,
                            "italic": is_italic,
                            "color": color_hex
                        })

        for img_info in page.get_image_info(hashes=False):
            bbox = img_info.get("bbox")
            if bbox:
                x0, y0, x1, y1 = bbox
                w, h = round(x1 - x0, 2), round(y1 - y0, 2)
                if w > 0 and h > 0:
                    page_data["images"].append({
                        "x": round(x0, 2), "y": round(y0, 2),
                        "width": w, "height": h
                    })

        pages_data.append(page_data)

    doc.close()
    return pages_data


def extract_with_pdfplumber(pdf_path):
    """Extract layout using pdfplumber — fallback method."""
    import pdfplumber

    pages_data = []

    with pdfplumber.open(pdf_path) as pdf:
        for page_index, page in enumerate(pdf.pages):
            page_width = round(float(page.width), 2)
            page_height = round(float(page.height), 2)

            page_data = {
                "page_number": page_index + 1,
                "width": page_width,
                "height": page_height,
                "text_blocks": [],
                "images": []
            }

            # pdfplumber chars give per-character info; group into words/spans
            words = page.extract_words(
                x_tolerance=3,
                y_tolerance=3,
                keep_blank_chars=False,
                use_text_flow=False,
                extra_attrs=["fontname", "size", "non_stroking_color"]
            )

            for word in words:
                text = word.get("text", "").strip()
                if not text:
                    continue

                x0 = round(float(word["x0"]), 2)
                y0 = round(float(word["top"]), 2)   # pdfplumber: top from top-left
                x1 = round(float(word["x1"]), 2)
                y1 = round(float(word["bottom"]), 2)

                font_size = round(float(word.get("size", 12) or 12), 2)
                if font_size <= 0:
                    continue

                font_name = word.get("fontname", "Arial") or "Arial"
                # Detect bold/italic from font name heuristics
                fn_upper = font_name.upper()
                is_bold = "BOLD" in fn_upper or ",B" in fn_upper or "-B" in fn_upper or "BD" in fn_upper
                is_italic = "ITALIC" in fn_upper or "OBLIQUE" in fn_upper or ",I" in fn_upper

                # pdfplumber non_stroking_color is typically a tuple (R,G,B) 0-1 or grayscale float
                raw_color = word.get("non_stroking_color")
                if raw_color is None:
                    color_hex = "#000000"
                elif isinstance(raw_color, (int, float)):
                    v = int((1 - raw_color) * 255)  # PDF grayscale: 0=black,1=white
                    color_hex = f"#{v:02x}{v:02x}{v:02x}"
                elif isinstance(raw_color, (list, tuple)) and len(raw_color) >= 3:
                    r, g, b = int(raw_color[0]*255), int(raw_color[1]*255), int(raw_color[2]*255)
                    color_hex = f"#{r:02x}{g:02x}{b:02x}"
                else:
                    color_hex = "#000000"

                width = max(round(x1 - x0, 2), 1)
                height = max(round(y1 - y0, 2), font_size * 1.2)

                page_data["text_blocks"].append({
                    "text": word.get("text", ""),
                    "x": x0,
                    "y": y0,
                    "width": width,
                    "height": height,
                    "font_name": font_name,
                    "font_size": font_size,
                    "bold": is_bold,
                    "italic": is_italic,
                    "color": color_hex
                })

            # Images: pdfplumber exposes page.images
            for img in page.images:
                x0 = round(float(img["x0"]), 2)
                y0 = round(float(img["top"]), 2)
                x1 = round(float(img["x1"]), 2)
                y1 = round(float(img["bottom"]), 2)
                w, h = round(x1 - x0, 2), round(y1 - y0, 2)
                if w > 0 and h > 0:
                    page_data["images"].append({
                        "x": x0, "y": y0, "width": w, "height": h
                    })

            pages_data.append(page_data)

    return pages_data


def extract_layout(pdf_path):
    """Extract PDF layout, preferring fitz over pdfplumber."""
    try:
        import fitz  # noqa
        print("Using PyMuPDF (fitz) for extraction")
        return extract_with_fitz(pdf_path)
    except ImportError:
        pass

    try:
        import pdfplumber  # noqa
        print("Using pdfplumber for extraction")
        return extract_with_pdfplumber(pdf_path)
    except ImportError:
        pass

    print("ERROR: Neither PyMuPDF nor pdfplumber is installed.")
    print("Install one: pip install pymupdf  OR  pip install pdfplumber --break-system-packages")
    sys.exit(1)


def main():
    if len(sys.argv) < 3:
        print("Usage: python extract_layout.py <input.pdf> <output.json>")
        sys.exit(1)

    pdf_path = sys.argv[1]
    output_path = sys.argv[2]

    print(f"Extracting layout from: {pdf_path}")
    layout = extract_layout(pdf_path)
    print(f"Extracted {len(layout)} page(s)")

    with open(output_path, "w", encoding="utf-8") as f:
        json.dump({"pages": layout}, f, indent=2, ensure_ascii=False)

    print(f"Layout saved to: {output_path}")


if __name__ == "__main__":
    main()
