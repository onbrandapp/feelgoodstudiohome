# FeelGood Studio Home

Flagship portfolio and interactive studio index for **FeelGood Studio** (`feelgoodstorytelling`) — a minimalist editorial showcase of interactive worlds, tactile digital products, and cinematic web experiences.

## Live Links & Channels

- **Production Site**: https://feelgoodstudio-hq.vercel.app
- **GitHub Repository**: https://github.com/onbrandapp/feelgoodstudiohome
- **Email**: [feelgoodstudio2026@gmail.com](mailto:feelgoodstudio2026@gmail.com)
- **YouTube**: [@FeelGoodStudio2026](https://www.youtube.com/@FeelGoodStudio2026)
- **X**: [@feelgood2026](https://x.com/feelgood2026)
- **TikTok**: [@feelgood.studio](https://www.tiktok.com/@feelgood.studio)

## Key Highlights

- **20-Tile `FEEL GOOD` Swiss Editorial Grid**: 8 kinetic letter tiles spelling `FEEL GOOD` interwoven with 12 interactive project tiles across hairline `#E5E7EB` dividers — rendered as a 5×4 grid on desktop (`lg`), 3 columns on tablet (`md`), and 2 columns on mobile.
- **Sibling-Blur Focus Interaction**: On fine pointers (`mouse` / `pen`), hovering any project tile softly blurs sibling project artwork (`blur(6px)`) with a 45ms debounce to avoid flicker across hairline borders.
- **Kinetic About Drawer**: Clicking any `FEEL GOOD` letter tile opens a spring-animated About drawer (`stiffness: 320, damping: 34, mass: 0.9`) that pushes the main canvas aside on desktop, supports swipe-to-dismiss on mobile, locks body scroll, restores focus on close, and hosts the 4-column studio quick-action footer (Email, YouTube, X, TikTok).
- **Expandable Project Case-Study Stage**: Selecting a project tile expands an inline detail stage directly above the grid (turning the active tile into a hairline close `×`) featuring:
  - Per-project accent theming (`accentColor` and contrast-paired `accentTextColor`)
  - Desktop control bar (`FG` home monogram, prev/next project buttons with hover thumbnail previews, year, rotated `role` strip, 2×3 tech/credits matrix, and `launch` CTA) plus dedicated tablet/mobile header layout
  - Horizontal drag-to-scroll and click-to-advance screenshot/video carousel with intrinsic aspect-ratio measurement, hover chevrons, dot indicators, and a reduced-motion-aware video player (`Lost Empires` and `Falcon F-16` showcase reels)
- **Accessibility & Motion Discipline**: Honors `prefers-reduced-motion` globally via Framer Motion's `<MotionConfig reducedMotion="user">` and a CSS fallback in `src/index.css`, supports `Escape` dismissal (prioritizing the About drawer over the active project), and provides descriptive `aria-label` / `aria-expanded` attributes across controls.

## Featured Projects

All 12 portfolio entries are defined in [`src/data/gridData.ts`](src/data/gridData.ts):

| # | Project | Year | Highlights | Live Site |
| --- | --- | --- | --- | --- |
| 1 | **Lost Empires** | 2026 | WebGL / Three.js, GPU sand particles, spatial audio, 1080p60 showcase reel | [Launch](https://feelgoodstudio-lostempires.vercel.app/) |
| 2 | **Falcon F-16** | 2026 | React / Three.js, flight physics HUD, canyon flight course, 1080p60 showcase reel | [Launch](https://feelgoodstudio-f16.vercel.app/) |
| 3 | **FeelGood** | 2026 | Spatial canvas, 5-chapter interactive story, daylight engine | [Launch](https://feelgoodstudio-storytelling.vercel.app/) |
| 4 | **Forma** | 2026 | Three.js / 3D, architectural blueprint layers, precision HUD | [Launch](https://feelgoodstudio-forma.vercel.app/) |
| 5 | **Immersive World** | 2026 | Three.js / WebGL, 3D Cloud Courier world engine, direct nav mode | [Launch](https://feelgoodstudio-portfolio.vercel.app/) |
| 6 | **Dream Big** | 2026 | Scroll canvas, NitroFire product drop UI, motion direction | [Launch](https://feelgoodstudio-basketball.vercel.app/) |
| 7 | **Bathys** | 2026 | Three.js / WebGL, custom caustics, WebAudio sonar | [Launch](https://feelgoodstudio-bathys.vercel.app/) |
| 8 | **Mind2Canvas** | 2026 | Framer Motion, AI art curation, editorial grid | [Launch](https://mind2canvas.framer.website/) |
| 9 | **3D Architecture** | 2026 | Three.js / 3D, archival monument scenes, light & VR modes | [Launch](https://feelgoodstudio-3darchitecture.vercel.app/) |
| 10 | **Lifestats** | 2026 | Next.js / React, health & sleep UI, Firebase sync | [Launch](https://feelgoodstudio-lifestats.vercel.app/) |
| 11 | **Aura Stylist** | 2026 | Gemini AI stylist, CIELAB color engine, offline-first PWA | [Launch](https://feelgoodstudio-aura-stylist.vercel.app/) |
| 12 | **Lunara** | 2026 | React Native / Expo, AI sleep coach, ambient soundscapes | [Launch](https://feelgoodstudio-lunara.vercel.app/) |

## Tech Stack

Exact packages from [`package.json`](package.json):

- **UI Framework**: `react` `^19.1.0`, `react-dom` `^19.1.0`
- **Language**: `typescript` `~5.8.3` (strict mode, split app/node configs)
- **Bundler / Dev Server**: `vite` `^6.3.5`, `@vitejs/plugin-react` `^4.4.1`
- **Styling**: `tailwindcss` `^4.1.7`, `@tailwindcss/vite` `^4.1.7`
- **Animation**: `framer-motion` `^12.15.0`
- **Icons**: `lucide-react` `^0.511.0`
- **Typography**: Google Fonts `Bitter` (editorial serif) & `Inter` (geometric sans) loaded in [`index.html`](index.html)
- **Hosting / CI**: Vercel (GitHub `main` integration, `vite` preset)

## Project Structure

```text
feelgoodstorytelling/
├── index.html                        # Document shell, metadata, and Google Fonts
├── package.json                      # Scripts and dependencies
├── tsconfig.json                     # Project references root
├── tsconfig.app.json                 # Strict browser TypeScript config
├── tsconfig.node.json                # Strict Vite config TypeScript config
├── vite.config.ts                    # Vite + React + Tailwind v4 plugins
├── Readme.md                         # Project overview and usage guide
├── Architect.md                      # Technical architecture and design system
├── Roadmap.md                        # Phased feature and enhancement roadmap
├── vercel.json                       # SPA rewrites, /projects/:slug meta rewrite & immutable cache headers
├── api/
│   ├── inquiry.ts                    # Vercel Function for inline brief submission (Resend + Custom Metrics)
│   ├── og.ts                         # Dynamic per-project 1200×630 Open Graph cards (@vercel/og)
│   └── project-meta.ts               # Rewrites HTML social meta tags for /projects/:slug share links
├── public/
│   ├── emblems/                      # Optimized responsive AVIF & WebP project tile emblems
│   ├── og-emblems/                   # 280px PNG emblems consumed exclusively by api/og.ts
│   ├── project-holder.svg            # Placeholder tile emblem SVG
│   └── projects/<slug>/              # Slide WebP stills + Lost Empires reel poster (reel.mp4 hosted on Vercel Blob)
└── src/
    ├── main.tsx                      # React 19 StrictMode root mount
    ├── index.css                     # Tailwind v4 @theme tokens & reduced-motion rules
    ├── vite-env.d.ts                 # Vite client type declarations
    ├── App.tsx                       # Top-level state coordination & responsive grid shell
    ├── data/
    │   └── gridData.ts               # Typed content registry (About, footer links, 20 tiles)
    └── components/
        ├── GridTile.tsx              # Memoized letter, project, and placeholder tiles
        ├── DrawerPanel.tsx           # About slide-out drawer & 4-column quick-action footer
        └── ProjectDetailSection.tsx  # Expandable case-study header, metadata matrix & carousel
```

## Local Development

Prerequisites: Node.js and npm.

```bash
# Install dependencies
npm install

# Start Vite development server with HMR
npm run dev

# Type-check (tsc -b) and build production bundle to dist/
npm run build

# Preview the production build locally
npm run preview
```

## Updating Content

All portfolio copy, links, and media references live in [`src/data/gridData.ts`](src/data/gridData.ts):

- **About Drawer Copy**: Edit `ABOUT_DRAWER_CONTENT`.
- **Footer Social / Contact Links**: Edit `STUDIO_FOOTER_LINKS` (icons are mapped in `renderFooterIcon` inside [`src/components/DrawerPanel.tsx`](src/components/DrawerPanel.tsx)).
- **Projects & Grid Order**: Edit `GRID_TILES`. Each `project` entry defines its tile image (`public/*.png`), `accentColor`, `accentTextColor`, `techRoles`, `credits`, `liveUrl`, and `slides` (`public/projects/<slug>/...`). `PROJECT_TILES` is derived automatically for circular prev/next navigation.
- **Role Icons**: `ProjectRoleIcon` supports 32 Lucide icon keys mapped in `renderRoleIcon` inside [`src/components/ProjectDetailSection.tsx`](src/components/ProjectDetailSection.tsx).

## Deployment

The site is connected to Vercel via GitHub (`onbrandapp/feelgoodstudiohome`, production branch `main`) using the `vite` framework preset:

- Every push to `main` automatically triggers a production deployment to `https://feelgoodstudio-hq.vercel.app`.
- Non-production branches create preview deployments (protected by Vercel Authentication; production is publicly accessible).
- **Optional Email Delivery (`api/inquiry.ts`)**: Set `RESEND_API_KEY` (plus optional `INQUIRY_FROM_EMAIL` and `INQUIRY_TO_EMAIL`) in Vercel Environment Variables to send inline project briefs directly via Resend. Until configured, the form gracefully offers pre-filled `mailto:` and one-click **Copy Brief** actions.

## Further Documentation

- [`Architect.md`](Architect.md) — component topology, state coordination, design tokens, build pipeline, and architectural trade-offs.
- [`Roadmap.md`](Roadmap.md) — prioritized enhancements across UX polish, performance, deep linking, storytelling, and testing.
