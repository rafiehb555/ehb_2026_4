# EHB UI/UX PROTOTYPE HUB — USAGE GUIDE

**File:** `D:\ehb_2026_4\EHB-UIUX-PROTOTYPE.html`
**Created:** 2026-05-13
**For:** Muhammad Rafi, Founder
**Type:** Living interactive HTML prototype — single file · no install needed

---

## YEH KYA HAI? (What Is This)

Ek **single HTML file** jo aap ke browser mein khulti hai aur EHB ka pora UI/UX prototype hub bani hai.

Aap ne jo bola tha:
> "Ek aisi file banaein HTML based ho · UI/UX develop ho · jaise mere paas EHB home page ban ke aaye · jis button per click karoon agay next page per chala jaaun"

Yeh bilkul wahi hai. Aur is se zyada.

---

## KAISAY KHOLAIN? (How To Open)

1. File location: `D:\ehb_2026_4\EHB-UIUX-PROTOTYPE.html`
2. Double-click karein → browser mein khul jayegi (Chrome / Edge / koi bhi)
3. Bas. Koi install nahi · koi internet zaroori nahi.

---

## ANDAR KYA HAI? (What's Inside)

### 1. EHB Home Page
- Logo top-left (LOCKED)
- Profile button top-right (LOCKED)
- AI chat float bottom-right (LOCKED)
- 3 theme switcher: Public · Franchise · Internal
- Hero section + stats (11 departments · 38 industries · 700+ AI points)
- Sab departments + industries cards · clickable

### 2. 11 Department Pages
Har department ka apna page:
- PSS · CRB · JPS · DMO · Wallet · Franchise · AI Marketplace · Admin Panel · Home Dashboard · STL · Blockchain
- Har page mein 4 tabs:
  - **UI / Screens** — UI cards (jo screens banni hain)
  - **User Flow** — step-by-step user journey
  - **User Stories** — with acceptance criteria
  - **Integration Map** — kis department/industry se connect hota hai

### 3. Industry Pages
- Phase 1 & 2 (8 industries): HPS · GSM · OBS · ELS · WMS · LAW · TPS · AGR — deep pages
- Phase 3+ (30 industries): grid view · catalog-ready

### 4. Franchise Page
- 5+1 tiers: Online OF · Sub · Master · Corporate · Country
- Revenue split visualization (LOCKED 50/20/10/10/10)

### 5. Project Files Page
- Jab aap koi project file folder mein daalein · agent use yahan link kar dega

### 6. How To Use Page
- Pora workflow andar hi explained hai

---

## AAP K SAWAAL KA JAWAB — KYA KYA FAYDA HOGA?

Aap ne 4 faiday bataye thay. Yeh sab is file mein **built-in** hain:

### Fayda 1: UI/UX Fully Ready Ho Jayega
> "Jis bhi page per jo bhi card ya koi bhi data kam ho ga · ham agent ko prompt de kar usse complete karwa lenge"

**Kaisay hota hai:**
- Har incomplete section per ek **yellow prompt box** hai
- Us mein ek ready-made prompt likha hai
- "Copy Prompt" button dabao → prompt copy ho jata hai
- Agent ko paste karo → agent us section ko complete kar deta hai
- Status dot yellow/red se green ho jata hai

**Status dots:**
- 🟢 Green = Complete
- 🟡 Yellow = Partial
- 🔴 Red = Needs Build

### Fayda 2: User Flow + User Story Sath Sath Likhta Rahega
> "Sath sath user flow aur user story bhi agent likhta rahega"

**Kaisay hota hai:**
- Jab aap agent ko ek section ka prompt dete hain · prompt mein ye 4 cheezein ek saath maangi jati hain:
  1. UI cards
  2. User flow (journey steps)
  3. User stories (with acceptance criteria)
  4. Integration mapping
- Matlab **ek prompt = 4 cheezein complete**
- Sab kuch ek hi file mein · hamesha sync mein

### Fayda 3: HTML-Based UI/UX Ready Ho Raha Hai
> "Sath sath ham HTML file based UI/UX bhi ready kar rahe hain"

**Kaisay hota hai:**
- Yeh file khud HTML hai · browser mein chalti hai
- Jaise jaise sections complete hote hain · prototype grow karta hai
- Aap khud dekh sakte hain · click kar sakte hain · navigate kar sakte hain
- 3 themes test kar sakte hain

### Fayda 4: Mapping + Department/Franchise/Industry Integration
> "Sath sath mapping aur integration bhi ho rahi hai"

**Kaisay hota hai:**
- Har page ka 4th tab "Integration Map" hai
- Yeh dikhata hai konsa department/industry kis se connect hai
- Example: PSS ka integration map dikhata hai → CRB · DMO · Wallet · Home Dashboard
- Pori system ki wiring ek jagah visible

### Fayda 5 (Bonus): Project Files Add Ho Jayengi
> "Agar main folder ke andar koi project ki file daalta hoon to woh bhi add ho jayegi"

**Kaisay hota hai:**
- "Project Files" page hai
- Jab aap koi file `D:\ehb_2026_4\` mein daalein
- Agent ko bolo: "Add [filename] to EHB-UIUX-PROTOTYPE.html"
- Agent us file ko relevant page mein link kar dega

---

## STEP-BY-STEP WORKFLOW (Aap Kaisay Use Karenge)

### Step 1: File Kholo
`D:\ehb_2026_4\EHB-UIUX-PROTOTYPE.html` double-click

### Step 2: Koi Page Kholo
Home page se koi bhi card click karo (e.g., "WMS — Wellness & Medical Services")

### Step 3: Incomplete Section Dhoondo
Yellow ya red dot wala section · ya yellow prompt box

### Step 4: Prompt Copy Karo
"Copy Prompt" button dabao

### Step 5: Agent Ko Do
Cowork mein agent ko paste karo

### Step 6: Agent Complete Karega
Agent EHB_DATA object edit karega · UI cards + flow + stories + integration sab add karega

### Step 7: File Refresh Karo
Section ab complete (green dot)

### Step 8: Repeat
Har incomplete section ke liye yehi · jab tak pora prototype 100% na ho jaye

---

## EK MISAAL (Example)

**Aap:** WMS industry page kholtay hain
**Aap dekhte hain:** "Pharmacy Order" card pe red dot · "Lab Test Booking" pe red dot
**Aap:** Yellow prompt box mein "Copy Prompt" dabate hain
**Prompt copy hota hai:**
```
Complete the EHB WMS — Wellness & Medical Services screens in EHB-UIUX-PROTOTYPE.html.
Edit the EHB_DATA object for this section. Provide:
1. uiCards[] — each with icon, title, desc, status
2. userFlow[] — step-by-step user journey
3. userStories[] — each with id, text, ac
4. integrations[] — which departments/industries this connects to
Follow EHB locks: profile top-right, AI float bottom-right, 3 themes, accessibility-first, AI integration mandatory.
```
**Aap:** Cowork agent ko paste karte hain
**Agent:** WMS ke saare screens design karta hai · user flow likhta hai · 5 user stories banata hai · integration map complete karta hai
**Aap:** File refresh · WMS ab 100% green

---

## YEH FILE KYUN POWERFUL HAI

| Pehle (Without This File) | Ab (With This File) |
|---|---|
| UI/UX alag document mein | Sab ek HTML file mein · clickable |
| User flow alag jagah | Har page mein integrated |
| User stories alag library | Har page ke sath attached |
| Integration mapping confusing | Visual integration map har page pe |
| Progress track karna mushkil | Status dots se instant pata |
| Designer ko samjhana mushkil | Designer file khol kar dekhe |
| Agent ko har baar context dena | Prompt ready · bas copy-paste |

---

## DESIGNER ONBOARDING MEIN ISKA ROLE

Jab aap designer hire karein (Day -3):
1. Usse yeh file do
2. Wo browser mein khol kar pori EHB UI/UX samajh jayega
3. 3 themes dekh lega
4. Har department/industry ka structure samajh jayega
5. Phir wo Figma mein high-fidelity design banayega is structure ke base pe

**Yeh file = designer ka blueprint.**

---

## CTO ONBOARDING MEIN ISKA ROLE

Jab CTO hire ho (Day -2):
1. Yeh file khol kar pora frontend scope dekh lega
2. EHB_DATA object dekh kar data model samajh jayega
3. Har page ka UI + flow + stories + integration ek jagah mil jayega
4. Sprint 1 planning is file ke base pe karega

**Yeh file = CTO ka frontend spec.**

---

## TECHNICAL DETAILS (CTO Ke Liye)

- **Single file:** No build · no dependencies · no install
- **Data-driven:** Saara content `EHB_DATA` JavaScript object mein
- **Router:** Hash-free · simple show/hide page navigation
- **Themes:** CSS variables · 3 themes (fluent/diamond/dark)
- **Extensible:** Agent sirf `EHB_DATA` object edit karta hai · structure same rehta hai
- **Status system:** `'done' | 'partial' | 'empty'` har section pe
- **Locks enforced:** Profile top-right · AI float bottom-right · logo top-left · hardcoded

### Agent Kaisay Extend Karega

Agent sirf `EHB_DATA` object mein edit karta hai:
```javascript
EHB_DATA.industries.WMS.uiCards = [
  { icon:"...", title:"...", desc:"...", status:"done" },
  // agent yahan naye cards add karta hai
];
EHB_DATA.industries.WMS.userFlow = [ "step 1", "step 2", ... ];
EHB_DATA.industries.WMS.userStories = [ { id, text, ac }, ... ];
EHB_DATA.industries.WMS.integrations = [ "...", "..." ];
```
Structure kabhi nahi badalta · sirf data bharta jata hai.

---

## CURRENT STATUS (Jab Yeh File Bani)

| Section | Status |
|---|---|
| Home Dashboard | 🟢 Complete |
| PSS · CRB · JPS · DMO · Wallet · Franchise · AI · Admin · Home Dashboard · STL · Blockchain | 🟢 Sample content (UI cards + flow + 2 stories + integration each) |
| HPS · GSM · OBS · ELS (Phase 1) | 🟢 Sample content filled |
| WMS · LAW (Phase 2) | 🟡 Partial — needs more screens |
| TPS · AGR (Phase 2) | 🔴 Empty — needs full build |
| Phase 3+ (30 industries) | 🟡 Catalog grid only |
| Franchise tiers | 🟢 Complete |
| Project Files | 🔴 Empty — add your files |

**Aap ka kaam:** Jo bhi 🟡 ya 🔴 hai · usko prompt de kar 🟢 karwao. Dheere dheere pora prototype 100% ho jayega.

---

## DOCUMENT STATUS

- **Created:** 2026-05-13
- **Companion file:** `EHB-UIUX-PROTOTYPE.html` (the actual prototype)
- **Owner:** Founder · Designer · CTO
- **Update:** Grows continuously as agent fills sections
- **Distribution:** Founder · Designer (Day -3) · CTO (Day -2) · frontend engineers (Sprint 1)
