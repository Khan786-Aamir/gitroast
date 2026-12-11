# 🔥 GitRoast

**GitRoast** is an AI-powered GitHub profile roast and developer analysis platform built with Next.js 15 App Router, TypeScript, Tailwind CSS, Octokit, Groq AI, `@vercel/og`, Upstash Redis, and Vercel Analytics.

Users enter any public GitHub username and receive a tailored, witty AI roast backed by real GitHub metrics—repositories, stars, forks, programming languages, README coverage, and recent commit patterns—with zero database, zero authentication, and zero permanent user data storage.

---

## ✨ Features

- **4 Roast Modes:** Switch dynamically between **Savage Roast**, **Friendly Roast**, **Senior Engineer Roast**, and **Startup Founder Roast**.
- **Real GitHub Analysis (`lib/github.ts`):** Uses Octokit to inspect public user data, top repositories, stars, forks, language breakdown, README coverage, and recent public push/commit patterns.
- **Configurable Groq AI (`lib/ai.ts` & `lib/prompts.ts`):** Generates structured JSON roasts with developer archetypes, coding habits, strengths, weaknesses, actionable improvements, and multi-axis scores. Model is configurable via `GROQ_MODEL`.
- **Dynamic OG Share Cards (`/api/og`):** Generates crisp `1200×630` PNG cards using `@vercel/og` optimized for X/Twitter and social previews.
- **Temporary Caching & Rate Limiting (`lib/cache.ts`, `lib/ratelimit.ts`):** Powered by Upstash Redis (`@upstash/redis` & `@upstash/ratelimit`) with automatic in-memory fallback for local development.
- **Privacy-First:** No database, no login, and no permanent storage of GitHub user profiles.

---

## 📁 Project Structure

```text
src/
├── app/
│   ├── api/
│   │   ├── og/route.tsx         # Dynamic 1200x630 share card generator (@vercel/og)
│   │   └── roast/route.ts       # Main GitHub + Groq roast API endpoint
│   ├── u/[username]/page.tsx    # Dynamic result page with SEO & OG metadata
│   ├── globals.css              # Tailwind & dark glassmorphism theme utilities
│   ├── layout.tsx               # Root layout, fonts, ToastProvider, Vercel Analytics
│   └── page.tsx                 # SaaS landing page
├── components/
│   ├── ErrorState.tsx
│   ├── FeatureCard.tsx
│   ├── Footer.tsx
│   ├── GithubInput.tsx
│   ├── Hero.tsx
│   ├── LanguageChart.tsx
│   ├── LoadingSkeleton.tsx
│   ├── Navbar.tsx
│   ├── ProfileCard.tsx
│   ├── RoastCard.tsx
│   ├── RoastResultView.tsx
│   ├── ScoreCard.tsx
│   ├── ShareButton.tsx
│   └── ToastProvider.tsx
└── lib/
    ├── ai.ts                    # Groq client & structured roast generation
    ├── cache.ts                 # Upstash Redis temporary cache (+ local fallback)
    ├── github.ts                # Octokit REST API fetching & metric extraction
    ├── prompts.ts               # System/user prompts & 4 roast personalities
    ├── ratelimit.ts             # Upstash sliding-window rate limiter (+ local fallback)
    └── types.ts                 # Shared TypeScript interfaces
```

---

## 🛠️ Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in the variables in `.env.local`:

| Variable | Required | Description |
| --- | --- | --- |
| `GROQ_API_KEY` | **Yes** | Your Groq API key from [console.groq.com](https://console.groq.com). |
| `GROQ_MODEL` | No | Groq model ID (defaults to `llama-3.3-70b-versatile`). |
| `GITHUB_TOKEN` | Recommended | GitHub Personal Access Token (public read scope) to increase GitHub REST API rate limit from 60 to 5,000 req/hr. |
| `UPSTASH_REDIS_REST_URL` | Prod Recommended | Upstash Redis REST URL for distributed caching & rate limiting. Falls back to in-memory cache/limiter locally if omitted. |
| `UPSTASH_REDIS_REST_TOKEN` | Prod Recommended | Upstash Redis REST Token. |
| `NEXT_PUBLIC_APP_URL` | No | Canonical URL used for Open Graph metadata (defaults to `http://localhost:3000`). |

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✅ Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

---

## 🚀 Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project into **[Vercel](https://vercel.com/new)**.
3. In **Project Settings → Environment Variables**, add:
   - `GROQ_API_KEY`
   - `GROQ_MODEL` (e.g. `llama-3.3-70b-versatile`)
   - `GITHUB_TOKEN` (strongly recommended for production traffic)
   - `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` (via Upstash Integration or manual paste)
   - `NEXT_PUBLIC_APP_URL` set to your production domain (e.g. `https://gitroast.vercel.app`)
4. Click **Deploy**. Vercel Analytics (`@vercel/analytics`) and the Edge OG Image route (`/api/og`) work out of the box on Vercel.
