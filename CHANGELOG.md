# Changelog

All notable changes to the Abdul-wahab Ashour portfolio project are documented in this file.

## [1.2.1] — 2026-11-29
### Changed
- Replaced Kamo Pizza project images (`hero-mockup.jpg`, `home-screen.jpg`, `menu-screen.jpg`) with the newly supplied screenshots.
- Compacted project detail gallery image sizes in `ProjectDetailPage.css` (capped widths/heights and 2-column secondary grid) for Kamo Pizza, Eat Well, and Nile Lens.
- Refined tablet and mobile responsive spacing (`global.css`, `HeroSection.css`, `ProjectDetailPage.css`, `PullCordSwitch.css`) so the right-side mobile navigation rail never overlaps content.

## [1.2.0] — 2026-11-29
### Added
- Added `PullCordSwitch.tsx` inside the Hero section only: a hanging lamp pull-cord with ambient breeze sway, quadratic Bezier rope curvature, and interactive click/drag spring physics that toggles the entire site between Light Mode and Dark Mode (`data-theme="dark"` in `tokens.css`).

## [1.1.2] — 2026-11-29
### Changed
- Updated `PixelatedPortrait.tsx` and `portfolioData.ts` to use the supplied crisp black-and-white portrait (`ABDUL-WAHAB B&W.png`) as the base layer and reveal the full-color portrait (`ABDUL-WAHAB.png`) smoothly around the cursor/touch position.

## [1.1.1] — 2026-11-29
### Changed
- Upgraded `CircularProjectOrbit.tsx` to a true 3D concave panoramic cylinder carousel (`requestAnimationFrame` + CSS 3D `perspective` & `rotateY`) so project previews curve smoothly behind the portrait with taller outer edges and continuous unhurried rotation.

## [1.1.0] — 2026-11-29
### Changed
- Redesigned the portfolio to a crisp **White / Black / Red** editorial theme across all sections and project detail pages (`tokens.css`, `AtmosphericBackground.css`, `Navbar.css`, section stylesheets).
- Updated `HeroSection` to match the designer's composition: centered interactive pixelated portrait anchored at the bottom, continuous 3D-perspectived looping project ribbon behind the portrait (`CircularProjectOrbit.tsx`), minimal `HI I'm ABDUL-WAHAB / Working as UI/UX-designer` typography on the left, and clean pill navbar at the top.
- Added subtle architectural dot grid, radial rings, and soft floating rose-red light clouds to the white background.

## [1.0.0] — 2026-11-29
### Added
- Initialized React + TypeScript + Vite project in `abdulwahab-portfolio`.
- Established CSS design system tokens (`src/styles/tokens.css`) with deep black/charcoal surfaces, red accent spectrum, and `Syne` / `Plus Jakarta Sans` / `JetBrains Mono` typography.
- Implemented atmospheric floating blurry red light clouds background (`AtmosphericBackground.tsx`).
- Implemented responsive navigation (`Navbar.tsx`): auto-hiding desktop navbar on scroll down/up and vertical right-side mobile icon rail with tooltips.
- Implemented interactive single-source HTML5 Canvas pixelated portrait (`PixelatedPortrait.tsx`) with feathered cursor hover and mobile tap-and-drag full-color reveal.
- Implemented continuous circular project preview orbit (`CircularProjectOrbit.tsx`) behind the hero portrait.
- Implemented custom desktop cursor (`CustomCursor.tsx`) with `"View Project"` contextual labels.
- Implemented all 7 homepage sections in exact order: Hero, Projects (Kamo, Eat Well, Nile Lens), Services (01–05 interactive expandable list), About Me, Skills & Tools (Figma emphasized as Primary Design Tool, no arbitrary percentages), Experience & Education (DEPI training & Egyptian German College of Technology in Assiut), and Contact (Email, WhatsApp, LinkedIn, Behance + honest Email/WhatsApp message composer).
- Implemented dedicated `/projects/:slug` project detail pages with red overlay page transitions (`PageTransition.tsx`).
- Added SEO metadata, custom SVG favicon, and `prefers-reduced-motion` accessibility support.
- Copied and web-optimized portrait and project screenshots into `src/assets/`.
