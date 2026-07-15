/*
  EHB Main Dashboard Specification — DOCX generator
  Output: D:\ehb_2026_4\EHB-MAIN-DASHBOARD-SPECIFICATION.docx
*/

const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat,
  TabStopType, TabStopPosition, BorderStyle, WidthType, ShadingType,
  HeadingLevel, PageNumber, PageBreak
} = require('docx');

const BLUE = "1A237E";
const GOLD = "C9A227";
const GOLD_BG = "FFF8E1";
const LIGHT = "F5F5F5";
const GRAY = "5A6275";

const border = { style: BorderStyle.SINGLE, size: 4, color: "B0B7C9" };
const allB = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 100, bottom: 100, left: 140, right: 140 };

const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: t, color: BLUE })], spacing: { before: 400, after: 200 } });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: t, color: BLUE })], spacing: { before: 300, after: 150 } });
const H3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: t, color: BLUE })], spacing: { before: 200, after: 100 } });
const P = (t, opts = {}) => new Paragraph({ children: [new TextRun({ text: t, ...opts })], spacing: { after: 120 } });
const Pmix = (runs) => new Paragraph({ children: runs, spacing: { after: 120 } });
const Bullet = (t, opts = {}) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, children: [new TextRun({ text: t, ...opts })], spacing: { after: 60 } });
const Spacer = () => new Paragraph({ children: [new TextRun("")] });

function table2(rows, w1 = 3000, w2 = 6360, headerShade = BLUE) {
  const trs = rows.map((r, i) => new TableRow({
    children: [
      new TableCell({ borders: allB, width: { size: w1, type: WidthType.DXA }, margins: cellMargins,
        shading: i === 0 ? { fill: headerShade, type: ShadingType.CLEAR } : { fill: LIGHT, type: ShadingType.CLEAR },
        children: [new Paragraph({ children: [new TextRun({ text: r[0], bold: true, color: i === 0 ? "FFFFFF" : BLUE, size: 20 })] })] }),
      new TableCell({ borders: allB, width: { size: w2, type: WidthType.DXA }, margins: cellMargins,
        shading: i === 0 ? { fill: headerShade, type: ShadingType.CLEAR } : undefined,
        children: [new Paragraph({ children: [new TextRun({ text: r[1], color: i === 0 ? "FFFFFF" : "212121", bold: i === 0, size: 20 })] })] })
    ]
  }));
  return new Table({ width: { size: w1 + w2, type: WidthType.DXA }, columnWidths: [w1, w2], rows: trs });
}

function table3(rows, widths = [2000, 3500, 3860], headerShade = BLUE) {
  const trs = rows.map((r, i) => new TableRow({
    children: r.map((cell, ci) => new TableCell({
      borders: allB, width: { size: widths[ci], type: WidthType.DXA }, margins: cellMargins,
      shading: i === 0 ? { fill: headerShade, type: ShadingType.CLEAR } : (i % 2 === 0 ? { fill: LIGHT, type: ShadingType.CLEAR } : undefined),
      children: [new Paragraph({ children: [new TextRun({ text: cell, bold: i === 0, color: i === 0 ? "FFFFFF" : "212121", size: 20 })] })]
    }))
  }));
  return new Table({ width: { size: widths.reduce((a, b) => a + b), type: WidthType.DXA }, columnWidths: widths, rows: trs });
}

function callout(title, body, accent = GOLD, bg = GOLD_BG) {
  const calloutBorder = {
    top: { style: BorderStyle.SINGLE, size: 4, color: accent },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: accent },
    left: { style: BorderStyle.SINGLE, size: 16, color: accent },
    right: { style: BorderStyle.SINGLE, size: 4, color: accent }
  };
  return new Table({
    width: { size: 9360, type: WidthType.DXA }, columnWidths: [9360], borders: calloutBorder,
    rows: [new TableRow({ children: [new TableCell({
      borders: calloutBorder, width: { size: 9360, type: WidthType.DXA },
      margins: { top: 160, bottom: 160, left: 200, right: 160 },
      shading: { fill: bg, type: ShadingType.CLEAR },
      children: [
        new Paragraph({ children: [new TextRun({ text: title, bold: true, color: accent, size: 22 })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: body, size: 20, color: "3A3A3A" })] })
      ]
    })] })]
  });
}

const sections = [{
  properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
  headers: { default: new Header({
    children: [new Paragraph({
      children: [
        new TextRun({ text: "EHB TECHNOLOGIES (SMC-PRIVATE) LIMITED", bold: true, color: BLUE, size: 16 }),
        new TextRun({ text: "\tEHB Main Dashboard Specification · v1.0 · 2026-05-14", color: GRAY, size: 16 })
      ],
      tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GOLD, space: 4 } }
    })]
  }) },
  footers: { default: new Footer({
    children: [new Paragraph({
      children: [
        new TextRun({ text: "Confidential · Founder Muhammad Rafi · +92 346 4385703 · rafi.ehb@gmail.com", color: GRAY, size: 16 }),
        new TextRun({ text: "\tPage ", color: GRAY, size: 16 }),
        new TextRun({ children: [PageNumber.CURRENT], color: GRAY, size: 16 }),
        new TextRun({ text: " of ", color: GRAY, size: 16 }),
        new TextRun({ children: [PageNumber.TOTAL_PAGES], color: GRAY, size: 16 })
      ],
      tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
    })]
  }) },
  children: [
    // TITLE PAGE
    new Paragraph({ children: [new TextRun("")], spacing: { before: 2400 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "EHB", bold: true, color: BLUE, size: 96 })], spacing: { after: 100 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "MAIN DASHBOARD", bold: true, color: BLUE, size: 56 })], spacing: { after: 60 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Specification", italics: true, color: GOLD, size: 40 })], spacing: { after: 600 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: GOLD, space: 1 } }, children: [new TextRun("")] }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "The home screen every logged-in EHB user sees first", italics: true, color: GRAY, size: 24 })], spacing: { before: 200, after: 1200 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Founder · ", color: GRAY, size: 22 }), new TextRun({ text: "Muhammad Rafi", bold: true, color: BLUE, size: 22 })], spacing: { after: 60 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "EHB Technologies (SMC-Private) Limited · CUIN 0179621", color: GRAY, size: 20 })], spacing: { after: 60 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "K2 Tower Plaza · Bahria Enclave Islamabad", color: GRAY, size: 20 })], spacing: { after: 60 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "UBL Islamic Banking · IBAN PK34 UNIL 0109 0003 4515 5665", color: GRAY, size: 20 })], spacing: { after: 1000 } }),
    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Document version 1.0 · 2026-05-14", italics: true, color: GRAY, size: 20 })] }),
    new Paragraph({ children: [new PageBreak()] }),

    // EXEC SUMMARY
    H1("Executive Summary"),
    P("The EHB Main Dashboard is the single most important screen in the entire product — the home page that every logged-in user lands on, every time. It is the universal hub from which a user reaches everything: their identity verification status, the services they provide, the services they consume, all 38 industries, AI tools, wallet, franchise dashboards, and the DMO complaint system."),
    P("This document specifies the dashboard down to every zone, every component, every button, every interaction, every edge case, and every founder lock. It is the definitive build reference for the frontend engineering team in Sprint 1."),
    callout("The founder's vision (locked)", "Same layout for every user, on every device, in every language. Profile button always top-right. AI float always bottom-right. Logo always top-left. Accessibility-first, not as an afterthought. AI integrated on every screen — EHB is an ocean, AI is the water."),
    Spacer(),
    P("The dashboard has 9 distinct zones, organised into a 5-region layout: top bar, hero strip, left sidebar, main content (with sub-zones), and AI float. It uses the MS Fluent public-user theme by default, but switches to iOS Diamond if the user is a franchisee, or to Dark Glass if the user is an internal officer."),

    // LAYOUT
    H1("Layout Overview — The 9 Zones"),
    table3([
      ["#", "Zone", "Purpose"],
      ["1", "Top Bar (locked)", "Logo · search · language · notifications · help · profile"],
      ["2", "Hero Strip", "6 identity KPI badges (PSS · CRB · STL · Wallet · Franchise · DMO)"],
      ["3", "Left Sidebar", "Universal navigation — 10 items"],
      ["4", "AI Insight Card", "One smart action recommendation, refreshed daily"],
      ["5", "What I'm Providing", "Services the user sells (with performance)"],
      ["6", "What I'm Consuming", "Services the user buys (with appointments)"],
      ["7", "Quick Actions Grid", "6 most-used actions in one tap"],
      ["8", "Trust Journey + Earnings", "Progress bars + 7-day earnings chart"],
      ["9", "Notifications + AI Float", "Recent notifications + always-on AI helper"]
    ], [800, 3000, 5560]),

    // ZONE 1
    new Paragraph({ children: [new PageBreak()] }),
    H1("Zone 1 — Top Bar (Locked)"),
    P("The top bar appears on every screen in EHB, in every theme. It is locked — the order and position of elements never changes. This creates a universal navigation feel: a user switches between any industry or dashboard and never gets lost."),
    H2("Elements (left to right)"),
    table3([
      ["Element", "Position", "Behaviour"],
      ["EHB Logo", "Top-left (LOCKED)", "Click → reload to dashboard home / scroll to top"],
      ["Global Search", "Centre", "Search any service, seller, industry, certificate, transaction. AI-powered, STL-weighted."],
      ["Language Switcher", "Top-right", "Toggle Urdu ↔ English (RTL flip). Persists per user."],
      ["Notifications Bell", "Top-right", "Red badge with unread count. Click → Notification Center."],
      ["Help / DMO", "Top-right", "AI support first, then human DMO officer escalation."],
      ["Profile Button", "Top-right (LOCKED)", "Avatar with initials. Click → Profile & Settings."]
    ], [2400, 2400, 4560]),
    Spacer(),
    callout("Locked positions", "Logo is always top-left. Profile is always top-right. These positions never change — across all screens, all themes, all devices. This is a founder lock — frontend engineers cannot move them.", BLUE, "E8EAF6"),

    // ZONE 2
    H1("Zone 2 — Hero Strip (Identity At A Glance)"),
    P("Right below the top bar, a deep-blue gradient strip shows the user's identity and standing in EHB at a single glance. Six KPI badges are arranged left-to-right, each clickable to its detail page."),
    H2("The 6 KPI Badges"),
    table3([
      ["Badge", "Example", "Detail page on click"],
      ["PSS — Personal Security Score", "L4", "PSS verification ladder (UF-02)"],
      ["CRB — Certification, Refill & Background", "L3", "CRB department page (only if user is a seller)"],
      ["STL — Service Trust Level", "78 / 100", "STL score breakdown and recovery path"],
      ["Wallet", "PKR 12,400", "Wallet view (top-up / withdraw / send / history)"],
      ["Franchise tier", "Sub L3", "Franchise dashboard (only if user is a franchisee)"],
      ["DMO open complaints", "0", "DMO complaint center"]
    ], [3000, 2000, 4360]),
    Spacer(),
    P("Above the badges: 'Salam, [Name]' welcome line + a verified badge if PSS L3+ + a small status line ('Active · last login 2h ago · Bahria Enclave Islamabad')."),

    // ZONE 3
    H1("Zone 3 — Left Sidebar Navigation"),
    P("A narrow 60-pixel-wide icon column on the left. Hover to expand into a label. Collapsible on mobile. Contains 10 universal nav items that work the same for every user role."),
    H2("Navigation items (top to bottom)"),
    table2([
      ["Order", "Nav item"],
      ["1", "Dashboard (current home — highlighted)"],
      ["2", "My Services (Provider mode — what you sell)"],
      ["3", "My Purchases (Consumer mode — what you buy)"],
      ["4", "Wallet"],
      ["5", "AI Marketplace (11 subscription tiers, 6 flagships)"],
      ["6", "My Franchise (only if franchisee)"],
      ["7", "38 Industries Browse"],
      ["8", "My Certificates (blockchain-verified gallery)"],
      ["9", "Settings (theme · language · accessibility · profile)"],
      ["10", "Help / DMO escalation"]
    ], 1500, 7860),

    // ZONE 4
    H1("Zone 4 — AI Insight Card"),
    P("A premium gold-accented card immediately below the hero strip. It contains one — and only one — AI-generated smart action recommendation for the user today. This is the platform's daily intelligence engine surfacing the single most valuable thing the user could do right now."),
    H2("Components"),
    Bullet("Eyebrow label: 'AI INSIGHT FOR TODAY' (small caps, tracked-out)"),
    Bullet("Recommendation message: 1-2 sentences, plain language, with key numbers in bold"),
    Bullet("Primary CTA button: one-tap action that takes the user directly to the relevant flow"),
    Bullet("Secondary 'Remind me later' button"),
    H2("Example messages"),
    Bullet("'Your tutoring STL can reach 85 — your CRB refill is due in 47 days. Refill now to keep your level.' → CTA: Start refill"),
    Bullet("'3 new student requests in your area — respond now while interest is fresh.' → CTA: View requests"),
    Bullet("'Your earnings are up 23% this month — consider raising your rate by 5%.' → CTA: Adjust pricing"),
    Spacer(),
    callout("AI personalisation rules", "The AI Insight is generated from the user's PSS / CRB / STL / DMO / wallet / activity signals. It refreshes daily at 9 AM Pakistan time. It is never generic. It always proposes ONE specific action — never a list.", GOLD),

    // ZONES 5 & 6
    new Paragraph({ children: [new PageBreak()] }),
    H1("Zones 5 & 6 — Providing and Consuming (the Two-Column Heart)"),
    P("This is the most important part of the dashboard. EHB's unique insight is that every user is simultaneously a provider and a consumer of services. The dashboard mirrors that duality with two side-by-side columns."),
    H2("Zone 5 — What I'm Providing (left column)"),
    P("Shows the services the user sells, each as a card. The header has a 'View all →' link. Each service card contains:"),
    Bullet("Service icon (industry-specific colour)"),
    Bullet("Service name (e.g. 'Tutoring')"),
    Bullet("Industry tag and active count (e.g. 'HPS · 3 active students')"),
    Bullet("This month's earnings in green (+PKR 18,000)"),
    Bullet("Trust pills: STL number, CRB level, refill countdown"),
    P("Below the cards, a dashed-border '+ Add a service' card opens the CRB seller-onboarding flow (UF-09)."),
    H2("Zone 6 — What I'm Consuming (right column)"),
    P("Shows the services the user buys, each as a card. Same shape as Providing for visual consistency."),
    Bullet("Service icon (industry-specific)"),
    Bullet("Provider name (e.g. 'Dr. Ayesha Khan')"),
    Bullet("Industry tag and status (e.g. 'WMS · 1 plumber pending')"),
    Bullet("Next appointment date / pending action (right-aligned, coloured by urgency)"),
    Bullet("Trust pills: provider verification badge, urgency"),
    P("Below the cards, a 'Browse all 38 industries' card opens the industry drill-down."),

    // ZONE 7
    H1("Zone 7 — Quick Actions Grid"),
    P("A 6-button grid of the most frequently used actions, each one tap away. Position: below the Providing/Consuming row, before the trust/earnings row."),
    table3([
      ["Action", "Icon", "Goes to"],
      ["Pay", "Cash", "Wallet pay flow"],
      ["Withdraw", "Arrow-down", "Wallet withdraw flow (AML check)"],
      ["Complaint", "Message-report", "DMO complaint form"],
      ["AI Lawyer", "Gavel", "AI Lawyer module (L3+ subscription)"],
      ["Book", "Calendar+", "Booking flow for any service"],
      ["Certificates", "Certificate", "Blockchain-verified cert gallery"]
    ], [2200, 2000, 5160]),

    // ZONE 8
    H1("Zone 8 — Trust Journey + Earnings"),
    H2("Left half — Trust Journey progress bars"),
    P("Four horizontal progress bars, one for each component of the user's trust standing:"),
    Bullet("PSS: filled 40% (L4 of 10) · blue bar"),
    Bullet("CRB: filled 30% (L3 of 10) · teal bar"),
    Bullet("STL: filled 78% (78 of 100) · gold bar"),
    Bullet("DMO: filled 92% ('Clean' — no recent complaints) · purple bar"),
    P("Header: 'Your trust journey'. Right-side link: 'Climb →' opens the appropriate ladder."),
    H2("Right half — Earnings chart (last 7 days)"),
    P("A clean SVG area chart of the user's daily earnings over the past 7 days. Header shows the week total (PKR 50,400) and the highest day is marked with a callout (+12k peak). Below the chart, day labels Mon-Sun. A subtle dashed horizontal line shows the user's daily average."),

    // ZONE 9
    H1("Zone 9 — Notifications Panel + AI Float"),
    H2("Notifications panel"),
    P("A card below the trust/earnings row, listing the 4 most recent notifications. Each row has an icon (colour-coded by type), a one-line description, and a time-ago stamp on the right."),
    P("Example rows:"),
    Bullet("New student request — Grade 9 Math · 2h ago"),
    Bullet("Tutoring payout received PKR 6,000 · 1d ago"),
    Bullet("Your STL went up to 78 · 2d ago"),
    Bullet("CRB refill due in 30 days — renew · 3d ago"),
    P("Header link: 'View all →' opens the full Notification Center."),
    H2("AI Float (bottom-right, locked)"),
    P("A 48-pixel circular button with a gradient blue-to-indigo background, gold border, and a robot icon. Always visible, always bottom-right, on every screen, in every theme. Click opens the AI panel — the user's AI Marketplace tier determines which AI flagships are available (L0 free has AI Tutor 5 questions/day; L10 supreme has all 6 flagships in Robot mode)."),

    // FOUNDER LOCKS
    new Paragraph({ children: [new PageBreak()] }),
    H1("Founder Locks (Immutable Design Rules)"),
    P("These rules are LOCKED by the founder. The frontend engineering team cannot modify them, even at a CTO's request — only the founder, via a formal change request, can amend a locked rule."),
    table3([
      ["#", "Locked rule", "Reason"],
      ["1", "Logo always top-left", "Universal brand anchor — never moves"],
      ["2", "Profile button always top-right", "Zero confusion when switching screens / industries / themes"],
      ["3", "AI float always bottom-right", "AI is the medium of EHB — present on every surface"],
      ["4", "Search bar always top-bar centre", "One global search, always at hand"],
      ["5", "Same dashboard layout for every user", "Roles change content, never structure"],
      ["6", "Urdu toggle on every screen", "Pakistan's primary language is Urdu — first-class support"],
      ["7", "Three themes only", "MS Fluent (public), iOS Diamond (franchise), Dark Glass (internal)"],
      ["8", "Revenue split visualisation always shows locked percentages", "HQ 50 · Sub 20 · Master 10 · Agent 10 · Reserve 10"],
      ["9", "Accessibility is never optional", "Voice input, icon-first, screen reader, large text — built in"],
      ["10", "AI insight card refreshes daily at 9 AM Pakistan time", "Predictable, anticipated, not surprise-based"]
    ], [600, 3600, 5160]),

    // INTERACTIONS
    H1("Interaction Map — What Each Click Does"),
    P("Every interactive element on the dashboard has a defined destination. No dead buttons."),
    table3([
      ["Element clicked", "Goes to", "Behaviour notes"],
      ["EHB logo", "Dashboard top", "Scrolls to top of dashboard"],
      ["Search", "Search results", "AI-powered, STL-weighted ranking"],
      ["Urdu toggle", "Stays", "Live language flip (RTL when Urdu)"],
      ["Notifications bell", "Notification Center", "Marks unread as seen on open"],
      ["Profile button", "Profile & Settings", "Account, theme, accessibility, certificates, logout"],
      ["PSS badge", "PSS ladder (UF-02)", "Climb levels with appropriate evidence"],
      ["CRB badge", "CRB department page", "Verification + exams + refills + multimedia proofs"],
      ["STL badge", "STL breakdown", "Composite score components and recovery path"],
      ["Wallet amount", "Wallet view", "Top-up, withdraw, send, history"],
      ["Franchise tier badge", "Franchise dashboard", "Tier-specific (Online OF / Sub / Master / Corporate / Country)"],
      ["DMO badge", "DMO complaint centre", "File a complaint, track status, see resolution"],
      ["AI Insight CTA", "Deep-linked action", "Opens the exact relevant flow (e.g. CRB refill)"],
      ["Providing card", "Service detail screen", "Performance, students/customers, edit, add availability"],
      ["Consuming card", "Booking detail", "Reschedule, message provider, cancel, AI pre-check"],
      ["+ Add a service", "CRB seller onboarding", "Requires PSS L3+; routes through industry exam + physical verification"],
      ["Browse all 38 industries", "Industry drill-down", "AI search + industry grid"],
      ["Quick action: Pay", "Wallet pay flow", "Pick recipient, amount, confirm"],
      ["Quick action: Withdraw", "Wallet withdraw flow", "AML check, DMO review if flagged"],
      ["Quick action: Complaint", "DMO complaint form", "AI-categorises severity, evidence upload"],
      ["Quick action: AI Lawyer", "AI Lawyer module", "L3+ subscription required; 50+ document templates"],
      ["Quick action: Book", "Booking flow", "Find provider, calendar, escrow"],
      ["Quick action: Certificates", "Cert gallery", "QR + blockchain hash; scan to verify"],
      ["AI float", "AI panel", "Subscription-tier-gated; Assistant / Agent / Robot modes"]
    ], [2700, 2500, 4160]),

    // EMPTY STATES
    new Paragraph({ children: [new PageBreak()] }),
    H1("Empty States (New User)"),
    P("A brand-new user — just completed PSS L1 phone OTP, no services bought or sold yet — sees a friendly empty version of the dashboard:"),
    Bullet("Hero strip: PSS L1, CRB N/A, STL 0, Wallet PKR 0, no franchise badge, DMO 0"),
    Bullet("AI Insight: 'Welcome to EHB! Verify your CNIC to reach PSS L2 and unlock the marketplace.' → CTA: Start verification"),
    Bullet("Providing column: empty state — 'Aap abhi tak kuch nahi bech rahe. Sell on EHB' card with big friendly CTA"),
    Bullet("Consuming column: empty state — 'Browse 38 industries to find services you trust' card"),
    Bullet("Quick actions: 6 buttons all available but Pay/Withdraw show 'Top up wallet first' tooltip"),
    Bullet("Trust journey: all bars near-empty, 'climb your first level' CTA"),
    Bullet("Earnings chart: replaced with 'Sell your first service to start earning' empty state"),
    Bullet("Notifications: 'Welcome to EHB. Verify your account to unlock alerts.'"),

    // EDGE CASES
    H1("Edge Cases"),
    table3([
      ["Case", "Dashboard behaviour", "Recovery action"],
      ["PSS decayed (missed refill)", "Yellow banner at top: 'PSS renew karein — kuch features paused.'", "CTA opens PSS re-verification"],
      ["Account suspended by DMO", "Dashboard becomes read-only. Red banner: 'Aap ka account review mein hai.'", "Link to DMO status page; appeal after 7 days"],
      ["Account banned (catastrophic)", "Dashboard replaced with appeal page; no other access.", "Network-wide blacklist; LEA referral if applicable"],
      ["Wallet balance zero", "Wallet KPI shows 'PKR 0 — Top up' as a CTA chip", "Tap → top-up flow (JazzCash, Easypaisa, UBL, RAAST)"],
      ["No services, no purchases", "Both columns show empty-state CTAs", "Encourage one action — add a service OR browse"],
      ["Slow / low bandwidth", "Skeleton screens stream first, cards fill in progressively", "Core layout always under 1.2 seconds on 3G"],
      ["User is a franchise owner", "Extra 'My Franchise' row appears between Hero and AI Insight", "Tier-specific iOS-Diamond-themed card"],
      ["User is a DMO officer", "Dashboard adds 'Officer Queue' row showing assigned cases", "Dark Glass theme variant available in Settings"]
    ], [2400, 4200, 2760]),

    // MOBILE
    H1("Mobile Adaptation"),
    P("On screens under 760 pixels wide, the left sidebar collapses behind a hamburger icon, and the two-column Providing/Consuming layout stacks vertically. The hero strip's 6 KPI badges become a horizontally scrollable row. The quick actions grid stays as 3 columns by 2 rows. AI float and profile button positions remain locked."),

    // ACCESSIBILITY
    H1("Accessibility (LOCKED · Mandatory)"),
    Bullet("WCAG 2.1 AA minimum across all dashboard surfaces; AAA where achievable"),
    Bullet("Voice-first input available on every text field (mic icon)"),
    Bullet("Icon-first mode toggle in Settings — turns every action into a big icon for low-literacy users"),
    Bullet("Screen-reader labels on every interactive element (aria-label, role)"),
    Bullet("Large-text mode (125% / 150% / 200% scaling, layout preserved)"),
    Bullet("High-contrast mode (toggleable)"),
    Bullet("Colour-blind safe: STL badges show shape + number + colour (never colour-only)"),
    Bullet("Keyboard navigation: logical tab order on every screen, focus rings visible"),
    Bullet("RTL support for Urdu (mirrors the layout, profile stays visually 'top-right')"),
    Bullet("Minimum touch target 44 by 44 px on mobile"),

    // DATA SOURCES
    new Paragraph({ children: [new PageBreak()] }),
    H1("Data Sources (API Endpoints)"),
    P("Each dashboard zone is fed by a specific backend endpoint. All endpoints are under /api/v1/dashboard and require an authenticated user token."),
    table3([
      ["Zone", "Endpoint", "Refresh"],
      ["Top bar", "GET /api/v1/auth/me", "On load + on profile change"],
      ["Hero KPIs", "GET /api/v1/dashboard/kpis", "On load + every 5 minutes"],
      ["AI Insight", "GET /api/v1/ai/insight/daily", "Daily at 9 AM PKT (cached)"],
      ["Providing cards", "GET /api/v1/services/providing", "On load + on service edit"],
      ["Consuming cards", "GET /api/v1/services/consuming", "On load + every 2 minutes"],
      ["Quick actions counts", "GET /api/v1/dashboard/quick-counts", "On load + on action complete"],
      ["Trust journey", "GET /api/v1/trust/journey", "On load + on PSS/CRB/STL change"],
      ["Earnings chart", "GET /api/v1/wallet/earnings?days=7", "On load + on payout received"],
      ["Notifications", "GET /api/v1/notifications?limit=4", "Real-time via WebSocket"]
    ], [3000, 3800, 2560]),

    // CROSS-REFS
    H1("Cross-References to Related Documents"),
    P("This dashboard specification connects to and depends on the following project documents:"),
    Bullet("USER-FLOW-01-PUBLIC-LANDING-PAGE.md — how a new user arrives"),
    Bullet("USER-FLOW-02-PSS-LADDER.md — the PSS verification journey"),
    Bullet("USER-FLOW-03-HOME-DASHBOARD.md — the original UF-03 flow document"),
    Bullet("3-departments/PSS.md — Personal Security Score canonical spec (v3.1)"),
    Bullet("3-departments/CRB.md — Certification, Refill & Background spec (v2.2)"),
    Bullet("3-departments/DMO.md — Digital Management Office spec"),
    Bullet("3-departments/STL.md — Service Trust Level spec (v1.2)"),
    Bullet("BANKING-CANONICAL.md — UBL Islamic Banking integration"),
    Bullet("FRANCHISE-100-PERCENT-CLOSEOUT.md — 5+1 franchise model details"),
    Bullet("MASTER-ADMIN-PANEL-COMPLETE.md — the admin counterpart of this dashboard"),
    Bullet("EHB-AI-OCEAN-MANIFESTO.md — 'AI is the medium' principle"),
    Bullet("EHB-UIUX-PROTOTYPE-AUTO-BUILDER skill v2.0 — the skill that builds these specs"),

    // CLOSING
    H1("Closing"),
    P("The EHB Main Dashboard is the single most important screen in the platform. Every founder lock, every accessibility rule, every layout decision in this specification is designed to make EHB feel like one trustworthy product to a Pakistani user who may be visiting for the first time on a slow phone in a regional language."),
    P("When the engineering team implements this dashboard correctly, EHB will feel calm, capable, and clearly verified — which is exactly the trust layer Pakistan needs."),
    Spacer(),
    Pmix([
      new TextRun({ text: "— Muhammad Rafi", bold: true, color: BLUE, size: 24 }),
      new TextRun({ text: ", Founder, EHB Technologies (SMC-Private) Limited", color: GRAY, size: 22 })
    ]),
    new Paragraph({
      children: [new TextRun("")],
      border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: GOLD, space: 1 } },
      spacing: { before: 100, after: 200 }
    }),
    P("END OF DOCUMENT", { bold: true, color: GOLD, size: 22 })
  ]
}];

const doc = new Document({
  creator: "Muhammad Rafi · EHB Technologies",
  title: "EHB Main Dashboard Specification",
  description: "Specification of the EHB Main Dashboard — 9 zones, founder locks, behaviour, edge cases, accessibility, API endpoints.",
  styles: {
    default: { document: { run: { font: "Calibri", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Calibri", color: BLUE },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Calibri", color: BLUE },
        paragraph: { spacing: { before: 260, after: 140 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Calibri", color: BLUE },
        paragraph: { spacing: { before: 180, after: 100 }, outlineLevel: 2 } }
    ]
  },
  numbering: {
    config: [
      { reference: "bullets",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }
    ]
  },
  sections
});

Packer.toBuffer(doc).then(buf => {
  const out = "/sessions/stoic-vibrant-keller/mnt/ehb_2026_4/EHB-MAIN-DASHBOARD-SPECIFICATION.docx";
  fs.writeFileSync(out, buf);
  console.log("✓ Wrote:", out, "(" + (buf.length / 1024).toFixed(1) + " KB)");
});
