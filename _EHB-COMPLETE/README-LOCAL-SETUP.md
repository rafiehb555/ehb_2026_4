# EHB V1 — Naye PC Per Setup & Local Live Guide

Ye guide batati hai ke is project ko ek naye computer per kaise chalana hai. Roman Urdu + English dono mein.

---

## 1. Project mein kya hai

Ye 5 modules ka collection hai. Har module ka apna **backend (NestJS/Nx)** aur **frontend (Next.js)** hai (landing ke siwa).

| Module | Frontend URL | Backend (API) port |
|---|---|---|
| Landing page | http://localhost:3000 | — |
| EHB Main (identity) | http://localhost:4000 | 5000 |
| PSS (verification) | http://localhost:4001 | 3001 |
| GoSellr (marketplace) | http://localhost:4002 | 3002 |
| JPS (jobs) | http://localhost:4006 | 3006 |

---

## 2. Pehle ye install karein (Prerequisites)

1. **Node.js v18 ya v20 (LTS)** — https://nodejs.org
2. **MongoDB Community Server** — https://www.mongodb.com/try/download/community
   - Saare backends `mongodb://localhost:27017` use karte hain, is liye MongoDB ka local hona **zaroori** hai.
   - Install ke baad MongoDB service chalti rehni chahiye (Windows service ban jati hai).
3. **Redis** (sirf PSS backend ke liye) — Windows per asaan tareeqa: [Memurai](https://www.memurai.com/) ya Docker (`docker run -d -p 6379:6379 redis`). Agar PSS use nahi karna to chhod sakte hain.
4. **Git** (optional) — agar version control chahiye.

> Bina MongoDB ke: frontends khul jayenge magar login/data wale pages kaam nahi karenge.

---

## 3. Naye PC per steps

1. ZIP file (`EHB-V1-portable.zip`) ko naye PC per copy karein aur **extract** karein.
2. Extract ki hui folder ke andar **`SETUP.bat`** ko double-click karein.
   - Ye Node check karega aur har module mein `npm install` chala dega. (Pehli baar 5–15 min, internet zaroori.)
3. MongoDB (aur agar chahiye to Redis) chalu karein.
4. **`START-ALL.bat`** double-click karein.
   - Har service apni window mein khulegi, aur 25 second baad browser khud khul jayega.
5. Band karne ke liye **`STOP-ALL.bat`** chalayein (ya windows close kar dein).

---

## 4. Environment files (.env)

Har backend mein pehle se ek `.env` file hai (MongoDB URI, JWT secret, ports waghaira). Naye PC per ye ZIP ke andar aa jati hain — alag se banane ki zaroorat nahi.

Agar aap MongoDB ko kisi aur jagah/port per chala rahe hain, to har `*/backend/.env` mein `MONGODB_URI` update karein.

> **Security note:** `.env` files mein secrets hote hain (JWT secret, SMTP password). Ye ZIP private rakhein — public/GitHub per na daalein.

---

## 5. Manual tareeqa (agar .bat na chalein)

Har service ke liye alag terminal kholein:

```bat
:: Backends
cd ehb-main\backend     && npm run start:dev
cd ehb-pss\backend      && npm run start:dev
cd ehb-gosellr\backend  && npm run start:dev
cd ehb-jps\backend      && npm run start:dev

:: Frontends
cd ehb-landing      && npm run dev
cd ehb-main\frontend     && npm run dev
cd ehb-pss\frontend      && npm run dev
cd ehb-gosellr\frontend  && npm run dev
cd ehb-jps\frontend      && npm run dev
```

---

## 6. Troubleshooting

| Masla | Hal |
|---|---|
| `node not recognized` | Node.js install karein, PC restart karein. |
| Backend turant band ho jata hai / Mongo error | MongoDB chalu karein (port 27017). |
| PSS backend error (Redis) | Redis/Memurai chalayein, ya PSS skip karein. |
| `Port already in use` | `STOP-ALL.bat` chalayein, phir dobara start. Ya us port ka purana process band karein. |
| Page nahi khul raha | Us service ki CMD window mein error parhein; compile hone ka intezar karein (pehli baar slow). |
| `npm install` fail | Internet check karein; `npm cache clean --force` phir SETUP dobara. |

---

## 7. ZIP mein kya NAHI hai

Size kam rakhne ke liye ZIP se ye nikaal diye gaye hain (SETUP.bat inhe dobara bana deta hai):

- `node_modules/` (har jagah)
- `.next/`, `dist/`, build caches
- `.git/`

Is liye naye PC per **SETUP.bat chalana zaroori hai** — wahi dependencies download karega.
