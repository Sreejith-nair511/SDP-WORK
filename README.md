# SDP Mastery

An interactive design pattern learning platform built with Next.js. Covers the most important Gang of Four patterns through animated visualizations, live demos, code examples, and viva preparation material.

---

## Overview

SDP Mastery is a web application designed to help software engineering students and developers understand design patterns at a deeper level. Rather than static text, each pattern is presented with an interactive demo, side-by-side code comparisons, real-world mappings, and a curated set of viva questions with copyable answers.

---

## Patterns Covered

**Creational**
- Singleton
- Abstract Factory

**Structural**
- Adapter
- Composite

**Behavioral**
- Observer
- Iterator
- MVC (Model-View-Controller)

---

## Features

- Interactive animated demos for every pattern
- Live sparkline chart in the Observer demo showing real-time price changes
- Animated file system tree in the Composite demo with recursive size calculation
- Abstract Factory demo with live UI theme switching (Light, Dark, Ocean)
- Adapter demo showing interface translation between payment providers
- Iterator demo with visual collection traversal and state tracking
- MVC demo with live model state display and controller flow animation
- Side-by-side code comparison (with and without the pattern)
- Viva question panel with keyword tags and one-click answer copying
- Command palette (Ctrl+K / Cmd+K) for quick pattern navigation
- Floating minimap for in-page navigation on pattern detail pages
- Full dark and light theme support via next-themes
- Responsive layout with mobile navigation drawer and bottom summary sheet
- Custom SVG favicon with theme-aware variants

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Theming | next-themes |
| Font | Geist (Sans + Mono) |
| Package Manager | pnpm |

---

## Getting Started

**Prerequisites:** Node.js 18+ and pnpm installed.

```bash
# Clone the repository
git clone https://github.com/Sreejith-nair511/SDP-WORK.git
cd SDP-WORK

# Install dependencies
pnpm install

# Start the development server
pnpm run dev:safe
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> Use `pnpm run dev:safe` instead of `pnpm dev` to avoid Turbopack memory issues on machines with limited RAM. For production use, run `pnpm build && pnpm start`.

---

## Project Structure

```
.
├── app/
│   ├── globals.css          # Tailwind v4 theme variables and custom utilities
│   ├── layout.tsx           # Root layout with ThemeProvider and metadata
│   ├── page.tsx             # Home page with pattern catalog
│   └── pattern/[id]/
│       └── page.tsx         # Dynamic pattern detail page
├── components/
│   ├── demos/               # Interactive demo components (one per pattern)
│   ├── ui/                  # shadcn/ui base components
│   ├── sidebar.tsx          # Desktop navigation sidebar
│   ├── mobile-nav-drawer.tsx
│   ├── mobile-summary-sheet.tsx
│   ├── right-panel.tsx      # Viva questions panel
│   ├── hero-section.tsx
│   ├── concept-breakdown.tsx
│   ├── real-world-mapping.tsx
│   ├── comparison-panel.tsx
│   ├── code-block.tsx
│   ├── floating-minimap.tsx
│   ├── command-palette.tsx
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
├── lib/
│   ├── patterns.ts          # All pattern data (concepts, code, viva questions)
│   └── utils.ts
├── public/
│   ├── icon.svg             # Custom favicon
│   ├── icon-light-32x32.svg
│   ├── icon-dark-32x32.svg
│   └── apple-icon.svg
├── next.config.mjs
├── tailwind.config.ts
└── package.json
```

---

## Available Scripts

```bash
pnpm dev          # Development server with Turbopack
pnpm dev:safe     # Development server without Turbopack (lower memory usage)
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # Run ESLint
```

---

## Adding a New Pattern

1. Add the pattern data object to `lib/patterns.ts` following the existing `Pattern` interface.
2. Create a demo component in `components/demos/your-pattern-demo.tsx`.
3. Import and render the demo in `app/pattern/[id]/page.tsx` with the appropriate `id` check.

---

## License

MIT
