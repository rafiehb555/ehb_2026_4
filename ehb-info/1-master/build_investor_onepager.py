"""
EHB Investor One-Pager PDF Generator
Single-page PDF for angel investor outreach
"""

from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm, cm
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_RIGHT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
)

# === COLOR PALETTE ===
PRIMARY = HexColor("#1A237E")
ACCENT = HexColor("#FFB300")
DARK = HexColor("#212121")
GRAY = HexColor("#616161")
LIGHT_GRAY = HexColor("#F5F5F5")

OUTPUT = r"D:\ehb_2026_4\ehb-info\1-master\EHB-INVESTOR-ONEPAGER.pdf"

# === DOCUMENT SETUP ===
page_w, page_h = A4
margin = 12 * mm

doc = SimpleDocTemplate(
    OUTPUT,
    pagesize=A4,
    leftMargin=margin,
    rightMargin=margin,
    topMargin=margin,
    bottomMargin=margin,
    title="EHB Technologies - Investor One-Pager",
    author="Muhammad Rafi",
)

# === STYLES ===
styles = getSampleStyleSheet()

title_style = ParagraphStyle(
    "Title",
    fontName="Helvetica-Bold",
    fontSize=20,
    textColor=PRIMARY,
    alignment=TA_LEFT,
    leading=22,
    spaceAfter=0,
)

tagline_style = ParagraphStyle(
    "Tagline",
    fontName="Helvetica-Oblique",
    fontSize=9.5,
    textColor=GRAY,
    alignment=TA_LEFT,
    leading=11,
    spaceAfter=4,
)

section_h = ParagraphStyle(
    "SectionH",
    fontName="Helvetica-Bold",
    fontSize=9,
    textColor=white,
    backColor=PRIMARY,
    alignment=TA_LEFT,
    leading=11,
    spaceAfter=2,
    spaceBefore=0,
    leftIndent=4,
    rightIndent=4,
    borderPadding=(2, 4, 2, 4),
)

body = ParagraphStyle(
    "Body",
    fontName="Helvetica",
    fontSize=8.2,
    textColor=DARK,
    alignment=TA_LEFT,
    leading=10.2,
    spaceAfter=2,
)

stat_big = ParagraphStyle(
    "StatBig",
    fontName="Helvetica-Bold",
    fontSize=15,
    textColor=PRIMARY,
    alignment=TA_CENTER,
    leading=17,
)

stat_label = ParagraphStyle(
    "StatLabel",
    fontName="Helvetica",
    fontSize=7,
    textColor=GRAY,
    alignment=TA_CENTER,
    leading=8,
)

ask_style = ParagraphStyle(
    "Ask",
    fontName="Helvetica-Bold",
    fontSize=11,
    textColor=white,
    alignment=TA_CENTER,
    leading=13,
)

footer_style = ParagraphStyle(
    "Footer",
    fontName="Helvetica",
    fontSize=7,
    textColor=GRAY,
    alignment=TA_CENTER,
    leading=8.5,
)

# === BUILD STORY ===
story = []

# --- HEADER BLOCK ---
header_left = [
    [Paragraph("EHB Technologies", title_style)],
    [Paragraph("<b>Education &middot; Health &middot; Business</b> &mdash; One Platform &middot; 38 Industries &middot; Infinite Trust", tagline_style)],
]
header_right = [
    [Paragraph("<b>Seed Round 2026</b>", ParagraphStyle("hr1", fontName="Helvetica-Bold", fontSize=9, textColor=ACCENT, alignment=TA_RIGHT))],
    [Paragraph("Pakistan's First AI-Verified Super-App", ParagraphStyle("hr2", fontName="Helvetica", fontSize=8, textColor=GRAY, alignment=TA_RIGHT))],
]

header_table = Table(
    [[Table(header_left, colWidths=[12 * cm]), Table(header_right, colWidths=[6.5 * cm])]],
    colWidths=[12 * cm, 6.5 * cm],
)
header_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
    ("TOPPADDING", (0, 0), (-1, -1), 0),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
]))
story.append(header_table)
story.append(Spacer(1, 2 * mm))

# Divider
divider = Table([[""]], colWidths=[18.5 * cm], rowHeights=[1.2])
divider.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), PRIMARY)]))
story.append(divider)
story.append(Spacer(1, 2.5 * mm))

# --- THE PROBLEM + THE SOLUTION (2-col) ---
problem_text = (
    "<b>Pakistan's 240M people</b> can't trust strangers online. Every transaction &mdash; hiring a tutor, "
    "buying medicine, finding a plumber, enrolling kids &mdash; happens on fragmented apps with <b>zero identity verification</b>, "
    "rampant fraud, and no recourse. Daraz &middot; OLX &middot; Foodpanda solve one slice each. <b>Nothing solves trust.</b>"
)

solution_text = (
    "EHB is <b>one super-app for 38 industries</b> (Education &middot; Health &middot; Marketplace &middot; Local Services &middot; Jobs &middot; Legal &middot; "
    "Travel &middot; etc.) built on a <b>universal trust layer</b>: PSS (identity) + CRB (capability) + STL (color-coded trust) + DMO "
    "(7-tier dispute) + Franchise (local enforcement) + AI (everywhere). One signup. One wallet. Every service verified."
)

ps_table = Table(
    [
        [Paragraph("THE PROBLEM", section_h), Paragraph("THE SOLUTION", section_h)],
        [Paragraph(problem_text, body), Paragraph(solution_text, body)],
    ],
    colWidths=[9 * cm, 9 * cm],
)
ps_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 4),
    ("RIGHTPADDING", (0, 0), (-1, -1), 4),
    ("TOPPADDING", (0, 0), (-1, -1), 4),
    ("BOTTOMPADDING", (0, 1), (-1, 1), 6),
    ("BACKGROUND", (0, 1), (-1, 1), LIGHT_GRAY),
]))
story.append(ps_table)
story.append(Spacer(1, 3 * mm))

# --- MARKET STATS ---
stats_data = [
    [
        Paragraph("PKR 18T", stat_big),
        Paragraph("240M", stat_big),
        Paragraph("38", stat_big),
        Paragraph("USD 50B+", stat_big),
        Paragraph("$28/yr", stat_big),
    ],
    [
        Paragraph("Pakistan GDP<br/>TAM", stat_label),
        Paragraph("Population<br/>(60% under 30)", stat_label),
        Paragraph("Industries<br/>(scales to 100K)", stat_label),
        Paragraph("Pakistan Digital Econ<br/>by 2030", stat_label),
        Paragraph("Smartphone +<br/>data cost (cheapest S Asia)", stat_label),
    ],
]
stats_table = Table(stats_data, colWidths=[3.5 * cm] * 5)
stats_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("BACKGROUND", (0, 0), (-1, -1), LIGHT_GRAY),
    ("BOX", (0, 0), (-1, -1), 0.4, PRIMARY),
    ("INNERGRID", (0, 0), (-1, -1), 0.3, HexColor("#BDBDBD")),
    ("TOPPADDING", (0, 0), (-1, -1), 4),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
]))
story.append(stats_table)
story.append(Spacer(1, 3 * mm))

# --- WHY US + TRACTION (2-col) ---
why_text = (
    "<b>Founder-built moat:</b> Non-tech founder Muhammad Rafi spent 2 years architecting the trust system. "
    "<b>25 AI skills</b> &middot; <b>30,000+ lines</b> of locked architecture &middot; <b>320 user stories</b> &middot; "
    "<b>20 visual flows</b> &middot; <b>38-industry catalog</b>. Configuration-driven &mdash; new industries onboard without code changes. "
    "<b>Anti-MLM compliant.</b> Blockchain-verified certificates."
)

traction_text = (
    "<b>Documentation:</b> 100% locked &middot; production-ready specs<br/>"
    "<b>Legal:</b> SECP registered SMC (CUIN 0179621) &middot; SMC &rarr; Pvt Ltd in progress<br/>"
    "<b>Stack:</b> NestJS + Next.js + MongoDB + React Native<br/>"
    "<b>Office:</b> K2 Tower Plaza &middot; Bahria Enclave Islamabad<br/>"
    "<b>Phase 1 Pilots:</b> Education &middot; Marketplace &middot; Online School &middot; Local Services<br/>"
    "<b>Target Day 84:</b> 100 paying users &middot; PKR 500K GMV"
)

wt_table = Table(
    [
        [Paragraph("WHY EHB WINS", section_h), Paragraph("STATUS &middot; TRACTION", section_h)],
        [Paragraph(why_text, body), Paragraph(traction_text, body)],
    ],
    colWidths=[9 * cm, 9 * cm],
)
wt_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 4),
    ("RIGHTPADDING", (0, 0), (-1, -1), 4),
    ("TOPPADDING", (0, 0), (-1, -1), 4),
    ("BOTTOMPADDING", (0, 1), (-1, 1), 6),
    ("BACKGROUND", (0, 1), (-1, 1), LIGHT_GRAY),
]))
story.append(wt_table)
story.append(Spacer(1, 3 * mm))

# --- BUSINESS MODEL ---
bm_text = (
    "<b>5 revenue streams stacked on every transaction:</b> "
    "(1) <b>Service commission</b> 5-15% per txn &middot; "
    "(2) <b>AI subscriptions</b> L0 free &rarr; L10 PKR 99,999/mo (11 tiers &middot; 6 flagship AI modules) &middot; "
    "(3) <b>Franchise capital</b> Sub PKR 500K &middot; Master PKR 5M (5+1 tier system) &middot; "
    "(4) <b>Premium listings</b> &middot; "
    "(5) <b>Blockchain cert issuance</b> fees. "
    "<b>Revenue split LOCKED:</b> HQ 50% &middot; Sub 20% &middot; Master 10% &middot; Agent 10% &middot; Reserve 10%."
)
bm_table = Table([
    [Paragraph("BUSINESS MODEL", section_h)],
    [Paragraph(bm_text, body)],
], colWidths=[18 * cm])
bm_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 4),
    ("RIGHTPADDING", (0, 0), (-1, -1), 4),
    ("TOPPADDING", (0, 0), (-1, -1), 4),
    ("BOTTOMPADDING", (0, 1), (-1, 1), 6),
    ("BACKGROUND", (0, 1), (-1, 1), LIGHT_GRAY),
]))
story.append(bm_table)
story.append(Spacer(1, 3 * mm))

# --- TEAM + USE OF FUNDS (2-col) ---
team_text = (
    "<b>Muhammad Rafi &middot; Founder/CEO</b><br/>"
    "Architect of EHB &middot; 2-year deep-dive into Pakistan's trust gap &middot; vision &middot; product &middot; governance<br/><br/>"
    "<b>CTO &middot; Co-founder (hiring)</b><br/>"
    "5% equity &middot; NestJS+MongoDB &middot; Pakistan-based<br/><br/>"
    "<b>Team (recruiting):</b> 2 FS Engineers &middot; 1 Mobile &middot; 1 UI/UX &middot; 1 QA<br/><br/>"
    "<b>Advisors:</b> 2 slots open (0.5% equity each &middot; 1 tech &middot; 1 business)"
)

funds_text = (
    "<b>Raising: PKR 10M F&amp;F &rarr; PKR 100M Seed</b><br/><br/>"
    "<b>Use of funds (12-week pilot):</b><br/>"
    "&bull; 70% Team (7 people &middot; 3 months) &middot; PKR 4.2M<br/>"
    "&bull; 10% Cloud infra &middot; PKR 600K<br/>"
    "&bull; 6% Marketing + acquisition &middot; PKR 350K<br/>"
    "&bull; 5% Tools (GitHub &middot; Linear &middot; Sentry) &middot; PKR 300K<br/>"
    "&bull; 4% Legal &middot; PKR 250K<br/>"
    "&bull; 5% Office + misc &middot; PKR 300K<br/><br/>"
    "<b>Runway:</b> 12 weeks to Phase 1 launch &middot; 100 paying users."
)

tf_table = Table(
    [
        [Paragraph("TEAM", section_h), Paragraph("THE ASK &middot; USE OF FUNDS", section_h)],
        [Paragraph(team_text, body), Paragraph(funds_text, body)],
    ],
    colWidths=[9 * cm, 9 * cm],
)
tf_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 4),
    ("RIGHTPADDING", (0, 0), (-1, -1), 4),
    ("TOPPADDING", (0, 0), (-1, -1), 4),
    ("BOTTOMPADDING", (0, 1), (-1, 1), 6),
    ("BACKGROUND", (0, 1), (-1, 1), LIGHT_GRAY),
]))
story.append(tf_table)
story.append(Spacer(1, 3 * mm))

# --- BIG ASK BANNER ---
ask_banner = Table(
    [[Paragraph("Investing PKR 1M &ndash; 10M &middot; Seeking smart capital + Pakistan network &middot; 18-month runway to Series A", ask_style)]],
    colWidths=[18 * cm],
)
ask_banner.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, -1), PRIMARY),
    ("ALIGN", (0, 0), (-1, -1), "CENTER"),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("TOPPADDING", (0, 0), (-1, -1), 6),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
]))
story.append(ask_banner)
story.append(Spacer(1, 2.5 * mm))

# --- FOOTER ---
footer = Paragraph(
    "<b>EHB Technologies (SMC-Private) Limited</b> &middot; CUIN 0179621 &middot; Islamabad &middot; "
    "<b>Founder:</b> Muhammad Rafi &middot; "
    "<b>Phone/WhatsApp:</b> +92 346 4385703 &middot; "
    "<b>Email:</b> rafi.ehb@gmail.com<br/>"
    "Office: Flat 102-104, 1st Floor, K2 Tower Plaza, Sector G, Bahria Enclave Islamabad 44000 &middot; "
    "<i>Confidential &middot; For prospective investors only &middot; 2026-05-13</i>",
    footer_style,
)
story.append(footer)

# === BUILD ===
doc.build(story)
print(f"PDF created: {OUTPUT}")

import os
size_kb = os.path.getsize(OUTPUT) / 1024
print(f"Size: {size_kb:.1f} KB")
