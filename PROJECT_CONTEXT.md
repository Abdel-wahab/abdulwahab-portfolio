# PROJECT_CONTEXT.md — Abdul-wahab Ashour Portfolio

> Main source of truth for future sessions. Always read this file and `README.md` before modifying the project.

## 1. Project Purpose
A production-quality, animation-rich personal UI/UX portfolio website for **Abdul-wahab Ashour**, presenting him as a Junior UI/UX Designer who combines user-centered creative thinking with a technical background in Information Technology.

## 2. Designer Information (Verified)
- **Name:** Abdul-wahab Ashour
- **Professional Title:** Junior UI/UX Designer | IT Student
- **Location:** Hurghada, Egypt
- **Email:** `mosahopa@gmail.com`
- **Phone / WhatsApp:** `+201028723629` (`https://wa.me/201028723629`)
- **LinkedIn:** `https://www.linkedin.com/in/abdulwahab-mohamed-6b9393357/`
- **Behance:** `https://www.behance.net/hobamohamed1`

*Rule: Do not invent additional personal details, clients, companies, awards, certifications, or arbitrary skill percentages.*

## 3. Website Section Structure (Exact Order)
The homepage (`src/pages/HomePage.tsx`) renders sections in this exact order:
1. **Hero** (`#hero`, `src/sections/HeroSection.tsx`)
2. **Projects / Selected Works** (`#projects`, `src/sections/ProjectsSection.tsx`)
3. **Services** (`#services`, `src/sections/ServicesSection.tsx`)
4. **About Me** (`#about`, `src/sections/AboutSection.tsx`)
5. **Skills & Tools** (`#skills`, `src/sections/SkillsSection.tsx`)
6. **Experience & Education** (`#experience`, `src/sections/ExperienceSection.tsx`)
7. **Contact** (`#contact`, `src/sections/ContactSection.tsx`)

Project details are rendered at `/projects/:slug` (`src/pages/ProjectDetailPage.tsx`).

## 4. Design Direction & Color Palette
Defined in `src/styles/tokens.css`:
- **Backgrounds:** Void Black (`#050506`), Deep Charcoal (`#0b0b0e`), Elevated Surface (`#121217`), Deep Red-Black (`#1a0306`).
- **Red Accent Spectrum:** Primary Red (`#e11d2e`), Bright Red (`#ff2e40`), Crimson (`#b91c28`), Deep Red (`#6b0812`).
- **Typography:** `Syne` (Display/Headings), `Plus Jakarta Sans` (Body/UI), `JetBrains Mono` (Indices, dates, technical tags).
- **Atmospheric Environment:** `AtmosphericBackground.tsx` renders 3 slow-drifting blurry red light clouds, radial vignette, and subtle film grain.

## 5. Animations & Interactions
- **Interactive Pixelated Portrait (`src/components/PixelatedPortrait.tsx`):** Single-source `<canvas>` implementation using `abdul-wahab.png`. Generates a pixel-aligned grayscale pixelated layer (30 columns wide, `imageSmoothingEnabled = false`) and reveals the crisp full-color portrait inside a softly feathered radial mask following cursor hover (desktop) or tap-and-drag (mobile/touch).
- **Circular Project Preview Orbit (`src/components/CircularProjectOrbit.tsx`):** Continuous 38s orbital rotation behind the portrait showcasing `Kamo`, `Eat Well`, and `Nile Lens` at varied depths and scales. Pauses on hover; clickable to open project details.
- **Custom Cursor (`src/components/CustomCursor.tsx`):** Desktop-only (`hover: hover` and `pointer: fine`) dot + spring-lerped ring that expands on interactive elements and shows `"View Project"` when hovering `[data-cursor-label]` targets.
- **Navigation (`src/components/Navbar.tsx`):** Desktop floating glassmorphic navbar that hides on scroll down and reappears on scroll up, with active section indicator. Mobile uses a vertical right-side icon rail with tooltips.
- **Animated Typography (`src/components/AnimatedText.tsx`):** Word-by-word reveal with white/muted-to-red transitions.
- **Page Transitions (`src/components/PageTransition.tsx`):** Expanding red radial overlay transition between `/` and `/projects/:slug`.
- **Reduced Motion:** `useReducedMotion` hook and `@media (prefers-reduced-motion: reduce)` disable continuous/heavy animations.

## 6. Project Content & Asset Locations
All images are stored in `src/assets/` (optimized copies of the originals in `d:\Portfolio\`):
- **Portrait:** `src/assets/portrait/abdul-wahab.png` (1000×1431 transparent PNG)
- **Project 01 — Kamo (`kamo`):** `src/assets/projects/kamo/` (`hero-mockup.jpg`, `home-screen.jpg`, `menu-screen.jpg`)
- **Project 02 — Eat Well (`eat-well`):** `src/assets/projects/eat-well/` (`hero-mockup.jpg`, `mockup-1.jpg`, `mockup-2.jpg`)
- **Project 03 — Nile Lens (`nile-lens`):** `src/assets/projects/nile-lens/` (`hero-mockup.jpg`, `home-screen.jpg`, `login-screen.jpg`)

All project copy, services, skills, experience (DEPI training 2025–2026), and education (Egyptian German College of Technology in Assiut 2023–2027) live in `src/data/portfolioData.ts`.

## 7. Technology Stack
- React 18 + TypeScript
- Vite 6
- React Router DOM 7
- Framer Motion 11
- GSAP 3 (installed for optional advanced timeline/scroll choreography)
- Lucide React (icons)

## 8. Completed Features, Pending & Known Notes
- **Completed:** Full design system, atmospheric red-cloud background, desktop & mobile navigation, single-source canvas pixelated portrait reveal (mouse + touch), circular project orbit, custom cursor, all 7 homepage sections in exact order, dedicated `/projects/:slug` detail pages, red overlay page transitions, SEO meta tags, reduced-motion support.
- **Contact Form Decision:** No backend email service is configured; `ContactSection.tsx` provides a functional "Start a Conversation" composer that launches the visitor's email client (`mailto:`) or WhatsApp (`wa.me/201028723629`) with prefilled text.
- **Pending / Future Enhancements:** Add a backend form endpoint (e.g., Formspree/Resend) if direct in-page submission is desired later; add new projects by appending to `PROJECTS` in `src/data/portfolioData.ts`.
