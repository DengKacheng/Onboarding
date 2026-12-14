# Onboarding Autopilot — Deploy-Ready Website

Yes — this is how you turn it into a real website you can actually use.

## What changed vs. the preview
- Booking form NO LONGER saves to the demo preview database (`records.create` / `audit_requests` removed).
- Every "Book" button now opens your Calendly link.
- One place to edit it: top of `App.tsx`:
  ```
  const CALENDLY_URL = "https://calendly.com/YOUR_CALENDLY_LINK/30min";
  ```
  Replace `YOUR_CALENDLY_LINK` with your real Calendly username/link. That's it.

## Files
- `App.tsx` — the whole page (hero, problem, 5 automations, included + pricing, how it works, FAQ, booking)
- `index.css` — the real design system: --navy #071126, --accent #FFC531, Space Grotesk + DM Sans
- `main.tsx`, `index.html`, `vite.config.ts`, `tailwind.config.js`, `package.json` — Vite + React + Tailwind setup

## How to make it a real website (pick ONE, ~10 min)

### Option A — Easiest: Vercel (recommended)
1. Go to vercel.com → New Project → Import from GitHub (or drag-and-drop via Vercel CLI)
2. Put these files in a folder like this:
   ```
   onboarding-autopilot/
     package.json, vite.config.ts, tailwind.config.js, index.html
     src/App.tsx, src/index.css, src/main.tsx
   ```
   (Move App.tsx / index.css / main.tsx into `src/`, keep the rest at the root)
3. Vercel auto-detects Vite → Deploy → you get `https://onboarding-autopilot.vercel.app`
4. Later: add your own domain in Vercel → Domains (e.g. onboardingautopilot.com)

### Option B — Netlify
1. Same folder structure as above, push to GitHub
2. netlify.com → Add new site → Import from GitHub
3. Build command: `npm run build` • Publish directory: `dist`
4. Deploy → live link

### Option C — Local test first
```bash
npm install
npm run dev
# open http://localhost:5173
npm run build   # creates dist/ you can upload anywhere
```

## Before you send it to agencies
1. Replace CALENDLY_URL in App.tsx
2. Check the $2,000 price + 7-day timeline still match what you want to sell
3. Optional: add your name / email in the footer

## Do NOT do this
- Don't send people the preview link from this chat — that database is demo-only and the link can break.
- Don't leave CALENDLY_URL as YOUR_CALENDLY_LINK — bookings will go nowhere.
