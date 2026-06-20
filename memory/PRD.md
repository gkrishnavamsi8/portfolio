# PRD — Krishna Vamsi Gangisetty Portfolio

## Problem Statement (verbatim)
> Create a stunning portfolio website.

## User Profile
- **Name:** Krishna Vamsi Gangisetty
- **Role:** Software Developer (Java Backend · Cloud · Applied AI)
- **Tagline:** Building scalable backend systems with Java, Microservices, Cloud, and AI-powered engineering solutions.
- **Stack focus:** Java 17, Spring Boot, Kafka, AWS, Kubernetes, OpenShift, Spring AI / MCP / RAG.
- **Notable:** Amdocs (Comcast & AT&T telecom platforms), IEEE publication.

## Personas
1. **Senior engineering hiring manager** scanning for stack fit, scale signals, and quality of writing.
2. **Recruiter** speed-skimming for keywords (Java, Kafka, AWS, Spring AI).
3. **Peer engineer / collaborator** evaluating depth via project narratives & blog posts.

## Core Requirements (static)
- Dark techy theme (navy/black base, electric blue accents), SaaS-grade polish.
- Sections: Hero, About, Projects (4 featured), Skills (tabbed categories), Experience (timeline), Research & Certifications, Blog, Contact form.
- Animated background (distributed-systems node graph), smooth scrolling, mobile-first responsive.
- Contact form persists submissions to MongoDB (email integration deferred).
- Resume download.

## Architecture / Implementation
- **Backend:** FastAPI (`/app/backend/server.py`) — `POST /api/contact`, `GET /api/contact`, MongoDB via Motor.
- **Frontend:** React (CRA + craco), Tailwind, framer-motion, shadcn/ui (Tabs, Input, Textarea, Button, Sonner).
- **Components:** `src/components/portfolio/{Navbar,Hero,About,Projects,Skills,Experience,Research,Blog,Contact,Footer,NetworkBackground}.jsx`.
- **Data:** Static portfolio data in `src/data/portfolio.js`.
- **Resume:** `/app/frontend/public/resume.txt` served at `/resume.txt`.
- **DevServer fix:** `craco.config.js` translates legacy `onBefore/AfterSetupMiddleware` and `https` props to webpack-dev-server v5 equivalents.

## What's Implemented (2026-06-20)
- [x] Dark themed portfolio with custom fonts (Outfit / IBM Plex Sans / JetBrains Mono)
- [x] Animated canvas network background in Hero
- [x] Bento-style Projects grid with 4 featured projects
- [x] Tabbed Skills section (6 categories)
- [x] Alternating timeline Experience section
- [x] Research / Certifications cards
- [x] Blog list (4 placeholder articles)
- [x] Contact form → MongoDB (`POST /api/contact`)
- [x] Resume download (txt)
- [x] Mobile responsive nav + smooth scrolling
- [x] Backend + frontend full test suite passed (100% / 100%)

## Backlog / Future Improvements
- **P1:** Add Resend email integration so contact submissions also email gangisettykrishnavamsi@gmail.com (user deferred this).
- **P1:** Replace placeholder résumé .txt with a real PDF.
- **P2:** Connect blog list to real posts (MDX or external CMS) and add per-article pages.
- **P2:** Wire GitHub / LinkedIn URLs to actual profiles.
- **P2:** Add a small case-study page per featured project (metrics, architecture diagram, lessons).
- **P3:** SEO meta + Open Graph image, sitemap, Plausible/PostHog analytics for contact-form conversion.
- **P3:** Internationalize for ES/EN, add light theme toggle if desired.

## Next Tasks
1. Add Resend API key + email-on-submit when user is ready.
2. Drop in real résumé PDF.
3. Replace social link placeholders (GitHub, LinkedIn) with real URLs.
