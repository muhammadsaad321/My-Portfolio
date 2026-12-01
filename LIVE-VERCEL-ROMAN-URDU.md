# Live kaise karein — Step by Step (Roman Urdu)

Yeh guide aapko **Roman Urdu** mein samjhata hai ke is portfolio ko **live** kaise karein.
Project ke do hisse hain:

- **Frontend** (`frontend/`) — React + Vite + TypeScript → **Vercel pe** jata hai.
- **Backend** (`backend/`) — Node + Express API (admin, contact/OTP, SMTP, projects) → **alag host pe** jata hai.

---

## ⚠️ Sab se pehle padh lein (bahut zaroori)

**Backend ko Vercel-serverless pe MAT lagayein.** Wajah:

- Admin ka data (`backend/data/projects.json`, `inquiries.json`, `settings.json`) **local files** mein save hota hai. Vercel serverless ka **filesystem read-only** hai aur har request **naya instance** banata hai → **admin ka Add/Delete project, inquiry, SMTP settings gayab** ho jayenge.
- **OTP + admin login in-memory** hain. Vercel serverless mein **OTP verify aur admin session toot jayega**.
- Backend `app.listen` + `express.static` use karta hai (single server), jo Vercel serverless ke liye ready nahi.

**Recommended:** **Frontend → Vercel**, **Backend → Render / Railway / Fly / koi VPS** (persistent disk wali jagah).

> Agar aap sirf **frontend** live karna chahte hain (backend pehle se alag hosted hai), to sirf **Part 1** karein.

---

## Cheezein jo pehle se ready hain

- `frontend/vercel.json` — Vite settings + SPA rewrite (`/admin` + routes kaam karenge).
- `VITE_API_BASE` — backend ka URL set kar sakte hain (`frontend/.env.example` mein documented).
- `backend/.gitignore` — `.env`, `node_modules`, `data/settings.json` commit na hon.
- Backend `dotenv` `backend/.env` ko **kisi bhi folder se** load karta hai.
- Build check: `npm run build` chal chuka hai (typecheck + vite).

---

## Part 0 — Tayari

1. **GitHub account** + project **GitHub repo** mein push karein.
   - **Commit NA karein**: `backend/.env`, `frontend/.env`, `node_modules`, `dist`, `.next`. (`.gitignore` mein hain.)
   - **Koi password / key / secret commit na karein.** SMTP password sirf host ki **Environment Variables** mein.
2. **Vercel account** banayein (vercel.com).
3. **Backend host account** banayein: Render / Railway / Fly (ya VPS).
4. **SMTP ready rakhein**: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`.
   - `SMTP_PASS` = **SMTP app password**; normal account password nahi.
   - Gmail ho to: Google Account → Security → **2-Step Verification** ON → **App passwords** → 16-char password banayein.
5. **Admin password** soch lein: `ADMIN_PASSWORD` (strong rakhein).

---

## Part 1 — Frontend ko Vercel pe live karein

1. Vercel dashboard → **Add New… → Project** → apni GitHub repo **Import** karein.
2. **Root Directory** chunein: `frontend`.
3. **Framework Preset**: **Vite** (auto). `frontend/vercel.json` apne aap apply hoga.
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Environment Variables** add karein (Project → Settings → Environment Variables):
   - `VITE_API_BASE` = `https://<aapka-backend-host>` (backend ka URL, bina trailing `/`).
     - **Same-domain proxy** chahiye to khaali rakhein; lekin alag backend ke liye yeh sab se simple hai.
   - Scope: Production (chahein to Preview bhi).
5. **Deploy** dabayein.
6. Deploy hone ke baad **Vercel URL** milega, kuch `https://<aapki-app>.vercel.app`.
   - Public site `/` aur **admin `/admin`** dono khulni chahiye. SPA routing `vercel.json` rewrite se kaam karti hai.
   - `VITE_API_BASE` sirf **build time** pe embed hota hai → env badalne ke baad **redeploy** karein.

---

## Part 2 — Backend ko persistent host pe live karein (Render example)

> Railway / Fly / VPS pe bhi same concept.

### 2.1 Service banayein

1. Host dashboard → **New Web Service** → apni repo import karein.
2. **Root Directory**: `backend`.
3. **Runtime**: Node.js.
4. **Build Command**: `npm install`
5. **Start Command**: `npm start`  (`node src/server.js`)
6. **Persistent Disk** attach karein `backend/data` ke liye (taaki `projects.json`, `inquiries.json`, `settings.json` bachein).

### 2.2 Backend ki Environment Variables (host par, koi secret repo mein NAHI)

```
PORT=5000
NODE_ENV=production

# Apni Vercel frontend URL (CORS) — bina trailing slash
FRONTEND_URL=https://<aapki-app>.vercel.app

# Admin login password (strong) — /admin
ADMIN_PASSWORD=<strong-admin-password>

# SMTP email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=<smtp-user-email>
SMTP_PASS=<smtp-app-password>
SMTP_FROM_NAME=Muhammad Saad Concierge
CONTACT_RECEIVER_EMAIL=<kahan-email-aaye>
```

- `SMTP_SECURE=true` sirf port **465** ke liye; port **587** pe `false` (STARTTLS).
- `backend/.env.example` sirf **template** hai. Host par **`.env` file nahi**, host ki **Environment Variables** use karein.

### 2.3 Backend URL milne ke baad

- Wapas **Vercel → frontend → `VITE_API_BASE`** ko backend ki **exact URL** pe set karein (bina trailing `/`, bina `/api`), phir **redeploy** karein.
- Backend ke `FRONTEND_URL` ko apni **Vercel URL** pe set karein (CORS), phir backend **restart** karein.

---

## Part 3 — Check karein ke sab kaam kar raha hai

1. **Backend health**: browser mein `https://<backend-url>/api/health` → `{ "status": "online", ... }`.
2. **Projects**: `https://<backend-url>/api/projects` → projects list. Public site ke **Projects** section live dikhni chahiye.
3. **Contact form** (public site): email daal kar OTP request karein → OTP email aaye → **6-digit code** daal karein → inquiry submit. (SMTP theek hai agar email aata hai.)
4. **Admin**: `https://<aapki-app>.vercel.app/admin`
   - `ADMIN_PASSWORD` se login.
   - **Inquiries**, **Projects**, **Settings** tab.
5. **SMTP verify (admin)**: **Settings → SMTP → Verify connection** → “SMTP connection and authentication verified.”
   - **Send test email** → apne inbox check karein.
6. **Admin projects test**: **Add project** karein, public site pe check karein, phir **Delete** karein. Inquiry ka status/delete bhi test karein.

---

## Part 4 — Admin `/admin` se kya manage hota hai

- **Inquiries**: unread/read/replied, delete, reply link.
- **Projects**: **Add**, **Edit**, **Delete**, **reorder**, **featured**; poora case study + endpoints + media. Public site live update. (`portfolioData.ts` static fallback bhi hai.)
- **Settings → SMTP**: host / port / user / password / secure / from / receiver; **Verify** + **Send test email**. Password server-side store hota hai, **wapas show nahi**; admin-saved settings `.env` ko override karti hain.

---

## Part 5 — Optional: Vercel CLI se khud deploy

Account + login aapke paas ho to:

```bash
# ek baar
npx vercel login

# frontend root se
cd frontend
npx vercel            # preview
npx vercel --prod     # production
```

- `VITE_API_BASE` ko **Environment Variables** mein set karein (upar) ya CLI se `npx vercel env add`.
- Ya Vercel dashboard (Part 1) use karein — recommended.

---

## Common dikkatein + hal

- **Admin login nahi hota** → `ADMIN_PASSWORD` host par sahi set; backend restart; `FRONTEND_URL` CORS sahi; admin `/admin` se kholein.
- **Contact / OTP kaam nahi** → SMTP env check; admin **Settings → Verify**; Gmail **App Password**; `SMTP_PORT=587` + `SMTP_SECURE=false`; `CONTACT_RECEIVER_EMAIL`.
- **`/api` 404 / CORS error** → `VITE_API_BASE` = backend URL; backend `FRONTEND_URL` = Vercel URL; backend restart; frontend redeploy.
- **Admin ka data gayab** → backend pe **persistent disk** `backend/data`; **Vercel-serverless backend use NAHI karna**.
- **`/admin` blank** → SPA rewrite `vercel.json`; root directory `frontend`.
- **OTP verify fail** → 5-min expiry; sahi code; rate-limit ke baad thoda ruk ke retry; SMTP email aaya kya?

---

## Final checklist

- [ ] `backend/.env` / `frontend/.env` **commit nahi**; koi **secret repo mein nahi**.
- [ ] Frontend Vercel root = `frontend`; build `npm run build`; output `dist`.
- [ ] `VITE_API_BASE` = backend URL (bina trailing slash); redeploy.
- [ ] Backend persistent host; `npm start`.
- [ ] `PORT`, `NODE_ENV`, `FRONTEND_URL`, `ADMIN_PASSWORD`, `SMTP_*`, `CONTACT_RECEIVER_EMAIL` set.
- [ ] Backend **persistent disk** `backend/data`.
- [ ] CORS `FRONTEND_URL` = Vercel URL.
- [ ] Health + `/api/projects` + admin login + SMTP **Verify** + **Send test email** + contact OTP test.
- [ ] **SMTP app password rotate** karein agar kabhi kisi ko share kiya ho.

---

## Chota version (sab se tez)

1. `frontend` ko **Vercel** pe deploy karein, root=`frontend`, `VITE_API_BASE=<backend-url>`.
2. `backend` ko **Render / Railway** pe `npm start`, persistent disk + env (`FRONTEND_URL=<vercel-url>`, `ADMIN_PASSWORD`, `SMTP_*`).
3. Vercel redeploy + backend restart.
4. `/api/health`, `/api/projects`, `/admin`, admin **Settings → SMTP → Verify + Send test email**, contact **OTP** test karein.

Koi secret kahin share ya commit nahi karna. Kuch samajh na aaye to seedha poochein.
