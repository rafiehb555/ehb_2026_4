# Naye PC Par Claude Se Project LOCAL LIVE Karwane Ki Guide

> Founder: Muhammad Rafi · EHB Technologies
> Ye file doosre PC par sath le jayen. Isme (1) aapke karne ke kaam, (2) Claude ko dene wala prompt, (3) common errors ke hal hain.

---

## HISSA 1 — Pehle YE cheezein khud install/check karein (Claude ye nahi kar sakta)

Claude security ki wajah se installers/admin (UAC) prompts khud nahi chala sakta. Ye 4 kaam aap karein:

1. **Node.js 20 LTS** — https://nodejs.org se install karein. Check: `node --version`
2. **MongoDB Community Server** — https://www.mongodb.com/try/download/community
   - Install ke baad ye Windows service ban jata hai aur khud chalta rehta hai (port 27017).
   - (Agar project PostgreSQL use karta hai, jaise `ehb 2-2026`, to PostgreSQL install karein, db name `ehb`.)
3. **Docker Desktop** (optional magar behtar) — Redis ke liye: https://www.docker.com/products/docker-desktop
4. **Project ki files poori copy karein** — `EHB-V1-portable.zip` jaisa zip ho to extract karein.
   `node_modules` zip mein nahi hote — pehli baar SETUP/npm install chalega (internet zaroori, 5–15 min).

**Claude Desktop (Cowork mode)** installed + login hona chahiye.

---

## HISSA 2 — Claude ko permissions dena (sab se zaroori)

Claude PC ka control tabhi le sakta hai jab aap usay ijazat dein. Jab Claude ye dialogs dikhaye to **Allow/Approve** karein:

1. **Folder access** — "Select folder" se PROJECT WALA folder choose karein (sirf Desktop nahi).
2. **App control approval** — Claude jab "File Explorer, Services, Command Prompt" waghaira ka access maange to approve karein.
3. **Ek important baat:** Claude **terminal mein TYPE NAHI kar sakta** (security tier rule) aur **browser mein click nahi kar sakta**.
   Is liye Claude ko bolein ke wo **.bat launcher files banaye aur File Explorer se double-click kare** — yehi tariqa pehle PC par kamyab raha.

---

## HISSA 3 — Claude ko ye prompt dein (copy/paste)

```
You have access to my project folder. Make this project run LIVE on localhost.

Rules that worked on my other PC (follow them):
1. You cannot TYPE into terminals (click-tier restriction) and cannot CLICK inside browsers.
   So: create .bat launcher files with Write tool, then run them by double-clicking
   in File Explorer using computer control.
2. First inspect the project: find package.json files, README/setup docs, .env files,
   required services (MongoDB 27017 / PostgreSQL 5432 / Redis 6379) and required ports.
3. Check MongoDB/PostgreSQL Windows service is running (Services app). If Redis is needed,
   create a REDIS-START.bat that runs: docker start ehb-redis || docker run -d --name ehb-redis -p 6379:6379 redis:7
4. If node_modules are missing, create a SETUP.bat that runs npm install in each module,
   double-click it, and wait for it to finish before starting services.
5. If ports clash with other running projects, change ports via env vars in the .bat
   (set PORT=xxxx before npm run dev) — do not edit core code.
6. Start every backend and frontend in its own window via one START-ALL style .bat,
   wait 30-60 seconds for compile, then verify: read each service window's output
   (look for "listening on", "Ready", "GET / 200") and confirm pages opened in the browser.
7. Report final status as a table: service, port, status. Tell me in Roman Urdu + English.
```

---

## HISSA 4 — Common errors aur unke hal

| Masla | Hal |
|---|---|
| Claude folder nahi parh raha | Cowork mein sahi folder select/connect karein (HISSA 2.1) |
| Claude terminal mein kuch nahi likh raha | Ye normal hai — usay .bat double-click wala tariqa use karne dein (HISSA 3 rule 1) |
| `node not recognized` | Node.js install karein, PC restart karein |
| Backend turant band / Mongo error | MongoDB service start karein (Services app → MongoDB Server → Start) |
| Redis ECONNREFUSED 6379 | Docker Desktop kholein, phir REDIS-START.bat chalayein |
| `Port already in use` | Doosra project band karein ya Claude se ports change karwayein (rule 5) |
| Page khulta hai magar khali/error | Us service ki cmd window ka error Claude ko dikhayen — usay parhne dein |
| npm install fail | Internet check karein; `npm cache clean --force` phir dobara |
| UAC/Admin prompt aa jaye | Wo aap khud Allow karein — Claude elevated dialogs control nahi kar sakta |

---

## HISSA 5 — Agar handover bundle bhi use karna hai

Agar isi PC par purana data merge karna hai to `EHB-MASTER-HANDOVER-BUNDLE.md` bhi Claude ko dein aur kahein:
"Pehle is file ka Section 0 parho aur uske Merge Protocol par chalo — pehle project live karo, phir flow differences ka report do."

*Generated 2026-06-04 by Claude (Cowork) — tested workflow from the primary PC.*
