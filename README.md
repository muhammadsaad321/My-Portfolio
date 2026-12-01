# Muhammad Saad — Ultra-Luxury Backend Architect Portfolio

An executive, high-craft dark portfolio engineered with **React (Vite + TypeScript + Tailwind CSS + Framer Motion)** on the frontend and **Node.js + Express** on the backend.

Designed with an **editorial luxury aesthetic**: Cormorant Garamond display serif paired with Space Grotesk & JetBrains Mono, Deep Obsidian Matte (`#050507`), champagne metallic hairlines, layered ambient lighting, engraved hairline frames, film grain, and a 4-preset Luxury Accent Switcher.

---

## 💎 Quick Feature Highlights

1. **Luxury Design System & Theme Engine**:
   - **4 Luxury Accent Presets** in the navbar:
     - 🌟 **Champagne Gold** (`#D4AF37`) — Default Executive
     - 💎 **Titanium Cyan** (`#38BDF8`)
     - 🌿 **Emerald Noir** (`#10B981`)
     - 🔮 **Royal Amethyst** (`#A855F7`)
   - Persisted across reloads in `localStorage`.
   - Responsive **Lenis smooth scrolling** and magnetic subtle cursor physics.

2. **Single-File Media & Project Management (`src/data/portfolioData.ts`)**:
   - Every single piece of project content, description, metrics, GitHub links, live URLs, portrait image, and code snippet is located in:
     👉 [portfolioData.ts](file:///c:/Users/MI%20LAPTOPS/Downloads/My%20Portfolio/frontend/src/data/portfolioData.ts)
   - You can edit your portfolio without touching any UI component!

3. **7 Full-Page Sections**:
   - **Luxury Hero**: Editorial layout with **Executive System Metrics & Live Stack Card** (interactive tabs: `.NET 8`, `Laravel`, `Redis/SQL`, realistic benchmark latency/throughput, and code snippet preview).
   - **Signature Metrics & Infinite Stack Marquee**: Animated counters (`15+ Production Systems`, `2+ Years Exp`, `99.9% Reliability`, `3.52 GPA`) and continuous tech marquee.
   - **Flagship Projects Showcase**:
     - Filter tabs: `All Projects` | `PHP / Laravel` | `.NET / C#` | `Enterprise Systems`.
     - Hero spotlight for Flagship #1 (**MVMH**) + luxury 2-column gallery for all 8 projects.
     - **16:9 Media Frames** supporting both real screenshot images and automatic looping video previews on hover.
     - **Slide-Over Architecture Drawer**: Clicking *"Architecture Case Study"* slides in a drawer detailing the Problem, Solution, Key REST Endpoints (`GET`, `POST`), Database Design, and Performance Benchmarks.
   - **About Bento Grid**: Executive portrait card, University of Sindh honors degree, interactive VS Code viewer (`Architect.cs`, `Stack.json`, `Principles.md`), and core backend service pillars.
   - **Career Timeline**: Vertical luxury timeline with gold milestone nodes covering GeeksRoot, ICreativez, LiftUp AI, and Freelance.
   - **Contact Concierge with 2-Step OTP Verification**: Real 6-digit email confirmation flow backed by Express and Nodemailer.
   - **Luxury Footer**: Monogram, copyright, social channels, and smooth scroll to top.

---

## 📁 Project Structure

```
My Portfolio/
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   │   └── me.jpg                # Drop your real portrait photo here!
│   │   ├── projects/                 # Drop project screenshots here (e.g. mvmh.jpg, only-strength.jpg)
│   │   ├── videos/                   # Drop looping hover preview videos here
│   │   └── Muhammad_Saad_Resume.pdf  # Drop your resume PDF here!
│   ├── src/
│   │   ├── data/
│   │   │   └── portfolioData.ts      # ⭐ CENTRAL FILE: Add/Edit all projects & content here
│   │   ├── hooks/
│   │   │   └── useLuxuryTheme.tsx    # Luxury Accent Theme Switcher
│   │   ├── components/
│   │   │   ├── sections/
│   │   │   │   ├── LuxuryHeroSection.tsx
│   │   │   │   ├── LuxuryMetricsAndMarquee.tsx
│   │   │   │   ├── LuxuryProjectsSection.tsx
│   │   │   │   ├── LuxuryAboutBentoSection.tsx
│   │   │   │   ├── LuxuryExperienceSection.tsx
│   │   │   │   └── LuxuryContactSection.tsx
│   │   │   └── ui/
│   │   │       ├── LuxuryHeaderHUD.tsx
│   │   │       ├── LuxuryFooter.tsx
│   │   │       └── CustomCursor.tsx
│   │   ├── App.tsx                   # Full-page composition with Lenis
│   │   └── main.tsx
│   └── package.json
├── backend/
│   ├── src/
│   │   └── server.js                 # Express API, Nodemailer, 6-digit OTP, Rate Limiting
│   ├── .env.example                  # SMTP configuration
│   └── package.json
└── README.md
```

---

## 🚀 Running Locally

### 1. Start the Frontend (Vite)
```bash
cd frontend
npm install
npm run dev
# Running on http://localhost:3000
```

### 2. Start the Backend (Express API)
```bash
cd backend
npm install
npm run dev
# Running on http://localhost:5000
```

> **Note on Email OTP:** In development mode without SMTP credentials in `.env`, the backend will print the generated 6-digit OTP code directly to your terminal console so you can test the verification flow instantly without configuring an email account!

---

## 📸 How to Upload Your Real Media

All media paths are configured in [frontend/src/data/portfolioData.ts](file:///c:/Users/MI%20LAPTOPS/Downloads/My%20Portfolio/frontend/src/data/portfolioData.ts):

1. **Your Portrait Photo**:
   - Save your image to `frontend/public/images/me.jpg`.
   - If missing, the site gracefully falls back to the high-res executive placeholder automatically.

2. **Project Screenshots & Videos**:
   - Drop your screenshots in `frontend/public/projects/` (e.g., `mvmh.jpg`, `os.png`).
   - Drop optional hover preview videos in `frontend/public/videos/` (e.g., `mvmh.mp4`).
   - Update the `image` or `videoPreview` property in `portfolioData.ts`.

3. **Your Resume**:
   - Place your PDF at `frontend/public/Muhammad_Saad_Resume.pdf`. The *"Download CV / Resume"* button links directly to it.

---

## 🌐 Production Deployment

### Option A: Unified Express Deployment (Single Server on Render / Railway)
The Express backend is already configured to serve the built Vite `frontend/dist` directory:
```bash
# In frontend:
npm run build

# In backend:
npm start
# Express will serve both the API endpoints and the full static frontend!
```

### Option B: Decoupled Deployment
- **Frontend**: Deploy `frontend/` on **Vercel** or **Netlify** (Build Command: `npm run build`, Output Directory: `dist`).
- **Backend**: Deploy `backend/` on **Render**, **Railway**, or **Fly.io**, and set `FRONTEND_URL` in your backend environment variables.
