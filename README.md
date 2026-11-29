# Abdul-wahab Ashour — Personal UI/UX Portfolio

A modern, animation-rich personal portfolio website for **Abdul-wahab Ashour** (Junior UI/UX Designer | IT Student, Hurghada, Egypt).

## Technologies Used
- **React 18** + **TypeScript**
- **Vite** (build tool & dev server)
- **Framer Motion** (reveals, accordions, page transitions)
- **React Router DOM** (client-side routing for `/projects/:slug`)
- **Lucide React** (navigation and UI icons)
- **HTML5 Canvas** (single-source grayscale pixelated portrait with cursor/touch full-color reveal)

## Getting Started

### Prerequisites
- Node.js (LTS recommended)

### Installation
```bash
cd abdulwahab-portfolio
npm install
```

### Development
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Production Build
```bash
npm run build
npm run preview
```

## Project Structure
```text
abdulwahab-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── portrait/          # Designer transparent portrait
│   │   └── projects/          # Optimized screenshots for Kamo, Eat Well, Nile Lens
│   ├── components/            # Reusable UI, Canvas portrait, Orbit, Cursor, Navbar
│   ├── data/
│   │   └── portfolioData.ts   # Central content & project data
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   ├── pages/                 # HomePage & ProjectDetailPage
│   ├── sections/              # 7 homepage sections in exact order
│   ├── styles/                # Design tokens (tokens.css) & global styles
│   ├── App.tsx
│   └── main.tsx
├── PROJECT_CONTEXT.md
├── CHANGELOG.md
└── README.md
```

## Updating Content & Replacing Images
1. **Update Text, Links, or Projects:** Edit `src/data/portfolioData.ts`.
2. **Replace Images:** Place optimized `.jpg` or `.png` files in `src/assets/portrait/` or `src/assets/projects/<project-slug>/` and update the imports in `src/data/portfolioData.ts`.
