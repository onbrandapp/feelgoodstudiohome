# Architecture — FeelGood Studio Home

This document describes the technical architecture, state model, component responsibilities, design system, and operational trade-offs of **FeelGood Studio Home** (`feelgoodstorytelling`).

## 1. Architectural Principles & Overview

- **Static SPA + Vercel Functions**: Client-side React 19 + TypeScript application bundled by Vite 6 into code-split static assets served from Vercel's edge CDN, paired with Node.js Fluid Compute Vercel Functions (`api/inquiry.ts`, `api/og.ts`, `api/project-meta.ts`) for Resend email delivery, dynamic `@vercel/og` social cards, per-project HTML meta rewrites, and Vercel Custom Metrics. Clean SPA URLs (`/about`, `/projects/<slug>`) sync via `history.pushState`/`popstate` and `vercel.json` rewrites.
- **Interactive Storytelling & Tactile Craft**: Supports multi-source WebM/MP4 video reels, collapsible **Director's Notes** (`DirectorsNotesPanel.tsx`, hotkey `N`), non-destructive discipline filtering + **Editorial Index** view (`StudioIndexView.tsx`), a `⌘K` command menu (`CommandPalette.tsx`), a floating utility bar (`StudioUtilityBar.tsx`), shared-element `layoutId` choreography, wheel-to-horizontal carousel scrubbing with snap points, fine-pointer GPU specular tile tilt, and optional muted-by-default WebAudio cues (`src/utils/sound.ts`).
- **Single Typed Content Source**: Every piece of editorial content—drawer copy, quick-action links, grid ordering, project themes, role metadata, and slide decks—is authored in one strongly typed module: [`src/data/gridData.ts`](src/data/gridData.ts) (828 lines).
- **Swiss Editorial Grid + Restrained Physics**: Hairline structural dividers are produced cleanly via CSS Grid `gap-px` over a `#E5E7EB` surface rather than overlapping per-cell borders, paired with calibrated Framer Motion spring physics and fine-pointer guards so desktop feels tactile without breaking touch ergonomics.

## 2. System & Component Topology

```mermaid
flowchart TD
    HTML["index.html (Google Fonts: Bitter, Inter)"] --> Main["src/main.tsx (StrictMode root)"]
    CSS["src/index.css (Tailwind v4 @theme & reduced motion)"] --> Main
    Main --> App["src/App.tsx (State, media queries, Escape & scroll lock)"]
    Data["src/data/gridData.ts (ABOUT_DRAWER_CONTENT, STUDIO_FOOTER_LINKS, GRID_TILES, PROJECT_TILES)"] --> App

    App --> MC["MotionConfig reducedMotion='user'"]
    MC --> MotionMain["motion.main (shifts right on desktop when About opens)"]
    MC --> Drawer["DrawerPanel.tsx (About dialog, mobile swipe, 4-col footer)"]

    MotionMain --> Detail["ProjectDetailSection.tsx (Expandable case-study stage)"]
    MotionMain --> Grid["section (5x4 / 3-col / 2-col gap-px hairline grid)"]
    Grid --> Tiles["20x memoized GridTile.tsx (8 Letter + 12 Project)"]

    Detail --> Header["Dual Headers: Desktop Bar + Tablet/Mobile Bar"]
    Detail --> Stage["Accent Title Sidebar + Horizontal Drag Carousel"]
    Stage --> SlideCard["ProjectSlideCard (dynamic aspect ratio measurement)"]
    SlideCard --> Video["VideoSlideMedia (reduced-motion autoplay + toggle)"]

    Public["public/ (~26 MB static emblems, WebP slides, reel.mp4)"] --> Tiles
    Public --> SlideCard
    Public --> Video
```

## 3. State Management & Coordination (`src/App.tsx`, 223 lines)

All application state lives in `App.tsx` with unidirectional prop flow—no external state store is needed.

### State Atoms
- `hoveredProjectId: string | null` — Tracks the currently hovered project tile so sibling project tiles blur (`blur(6px)`) while letter tiles remain crisp.
- `isAboutOpen: boolean` — Controls visibility of `DrawerPanel` and the horizontal shift (`min(40vw, 560px)`) of `<motion.main>` on desktop.
- `activeProjectId: string | null` — Controls which project case study is expanded inside `ProjectDetailSection` (clicking the active tile again collapses it; opening a project closes the About drawer and smoothly scrolls to `top: 0`).

### Refs & Timing Guards
- `lastFocusedTileRef: React.MutableRefObject<HTMLElement | null>` — Records the triggering letter or project button so closing the About drawer returns keyboard focus via `requestAnimationFrame`.
- `hoverClearTimerRef: React.MutableRefObject<number | null>` — Implements a **45ms debounce** when exiting a project tile before clearing `hoveredProjectId`, preventing sibling-blur flicker as the cursor crosses 1px hairline grid gaps. Cleared on unmount and on click/leave transitions.

### Responsive Breakpoints & Effects
- Custom `useMediaQuery(query)` hook wraps `window.matchMedia` with change listeners:
  - `isDesktop`: `(min-width: 1024px)` — enables the push-canvas drawer shift.
  - `isMobile`: `(max-width: 767px)` — enables horizontal drag-to-dismiss on `DrawerPanel`.
- **Derived Circular Navigation**: Computes `activeProjectIndex`, `activeProject`, `prevProject`, and `nextProject` modulo `PROJECT_TILES.length` so header navigation loops seamlessly across all 12 projects.
- **Body Scroll Lock**: Saves and restores `document.body.style.overflow` while `isAboutOpen` is `true`.
- **Keyboard Dismissal**: Global `keydown` listener handles `Escape`, closing `isAboutOpen` first if both overlays were ever active, or collapsing `activeProjectId` otherwise.

## 4. Component Deep Dives

### `src/data/gridData.ts` (828 lines)
- Defines a discriminated union `GridTileItem = LetterTileItem | ProjectTileItem | PlaceholderTileItem`.
  - Current `GRID_TILES` holds **20 tiles**: 8 `letter` tiles (`F`, `E`, `E`, `L`, `G`, `O`, `O`, `D`) and 12 `project` tiles.
  - `placeholder` tiles remain supported (referencing `PLACEHOLDER_ICON_SRC = '/project-holder.svg'`) for future grid expansion.
- `ProjectRoleIcon` enumerates 32 icon keys; `ProjectRoleItem` accepts `label`, optional `subtitle`, `icon`, and optional `href` (currently unused in rendering—noted in `Roadmap.md`).
- `ProjectSlide` supports `kind?: 'image' | 'video'`, `poster`, and `format?: SlideFormat` (`'standard' | 'hd' | 'classic' | 'widescreen' | 'ultrawide'`). Across the 12 projects there are **67 slides** (65 WebP stills + 2 MP4 reels with posters).
- `StudioFooterLink` types `icon: 'email' | 'youtube' | 'x' | 'tiktok'` plus `external?: boolean`.
- Exports derived `PROJECT_TILES` filtered from `GRID_TILES` to preserve grid order during prev/next navigation.

### `src/components/GridTile.tsx` (190 lines)
- Wrapped in `React.memo` to avoid unnecessary re-renders across the 20-tile grid.
- Uses `isFinePointer(e)` (`e.pointerType === 'mouse' || e.pointerType === 'pen'`) so touch taps never trigger sticky hover states.
- Three render paths:
  1. **Placeholder**: Static centered SVG emblem.
  2. **Letter Tile**: Slides the glyph toward top-left (`x: '-18%', y: '-20%', scale: 0.54`) with `LETTER_EASE = [0.22, 1, 0.36, 1]` and reveals the `#FFEA00` bold `About` badge on fine-pointer hover or `:focus-visible`. Resets hover state when `isAboutOpen` turns `true`.
  3. **Project Tile**: When `isActiveProject`, renders a minimal hairline diagonal `×` (`vectorEffect="non-scaling-stroke"`) to close the detail stage. Otherwise renders the centered emblem with dynamic CSS `filter: blur(6px)` when another project is hovered (`will-change-[filter]`).

### `src/components/ProjectDetailSection.tsx` (853 lines)
- Mounted inside `<AnimatePresence initial={false}>`, animating `height: 0 ↔ 'auto'` and `opacity` over `0.45s` using `EASE_OUT_EXPO = [0.22, 1, 0.36, 1]`.
- **Dual Responsive Header Architecture**:
  - Desktop (`lg:flex`): `HomeMonogramButton` (`FG` grid monogram morphing to `Home` icon on hover), prev/next `ProjectNavArrowButton` (morphing chevron to target project thumbnail preview on hover), neutral `#F9F7F7` spacer, animated year cell, vertical rotated accent `role` label, staggered 2×3 `RoleCellContent` metadata grid (`renderRoleIcon` switches across 32 Lucide icons), and accent-filled `launch` anchor.
  - Tablet/Mobile (`lg:hidden`): Compact single-row action bar with an explicit close `×`, stacked accent title banner on `< md`, and responsive 1–2 column role/credit grid.
- **Horizontal Carousel**:
  - Vertical accent-colored project title sidebar on `md+` paired with a dark `#58595B` scroll rail.
  - Mouse drag-to-scroll tracks `dragStateRef` (`> 6px` movement sets `didDrag = true` so dragging does not accidentally fire slide click-to-advance).
  - `ProjectSlideCard` measures intrinsic media dimensions on load (`naturalWidth / naturalHeight` for images, `videoWidth / videoHeight` for videos, plus cached `img.complete` check) and applies `aspectRatio` dynamically—falling back to `getFallbackAspectRatio(format)` (`2560/1080`, `16/9`, `1024/595`, `4/3`, or `16/10`) to prevent layout shift before media loads.
  - `VideoSlideMedia` disables `autoPlay` when `prefers-reduced-motion: reduce` matches, plays muted/loop/`playsInline` with `preload="metadata"`, and renders an accent-colored play/pause pill button.
  - Hover chevron controls (`sm+`) and `role="tablist"` pill indicators stay synced via `updateSliderState`, which finds the slide nearest `scrollLeft + paddingLeft`.

### `src/components/DrawerPanel.tsx` (179 lines)
- Exports shared `DRAWER_SPRING` (`type: 'spring', stiffness: 320, damping: 34, mass: 0.9`) so the drawer surface and `<motion.main>` push animation stay perfectly phase-locked.
- Renders a subtle clickable backdrop (`bg-[#0F1116]/[0.05]`) and `role="dialog" aria-modal="true"` drawer surface (`100dvh` full-width on mobile, up to `520px` on tablet, `min(40vw, 560px)` with `min-w-[400px]` on desktop).
- Mobile swipe-to-dismiss triggers `onClose()` when `info.offset.x < -80 || info.velocity.x < -380`.
- Focuses the top-right close button (`X`) via `requestAnimationFrame` when opened.
- Bottom 4-column `grid-cols-4` footer renders `Mail`, `Youtube` (Lucide outline icons at `strokeWidth={1.6}`), custom `XGlyph` (`19×19` filled mark balanced optically with 22px icons), and custom `TikTokGlyph` (`22×22` outline mark), with yellow hover tint and sliding `#00AEFF` underline indicator.

## 5. Styling & Design System (`src/index.css`, 46 lines)

- Uses Tailwind CSS v4 CSS-first configuration (`@import "tailwindcss"` and `@theme`):
  - `--font-sans`: `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
  - `--font-serif`: `"Bitter", Georgia, "Times New Roman", serif`
  - `--color-ink`: `#0f1116`
  - `--color-hairline`: `#e5e7eb`
  - `--color-fg-yellow`: `#ffea00` (selection highlight, letter hover badge, drawer accent bar, footer hover tint)
  - `--color-fg-blue`: `#00aeff` (focus-visible outlines, footer hover underline)
- **Per-Project Dynamic Theming**: Each project carries its own `accentColor` and hand-tuned `accentTextColor` (`#0F1116` or `#FFFFFF`) applied inline to the `role` rail, `launch` CTA, rotated title sidebar, active tab pill, role icon glyphs, and video play/pause pill.
- **Utilities & Fallbacks**: `.no-scrollbar` hides native scrollbars across WebKit, Firefox, and legacy Edge; a global `@media (prefers-reduced-motion: reduce)` rule collapses CSS transition/animation durations to `0.01ms`.

## 6. Build, Assets & Deployment Pipeline

- **TypeScript**: Split project references ([`tsconfig.json`](tsconfig.json) → [`tsconfig.app.json`](tsconfig.app.json) and [`tsconfig.node.json`](tsconfig.node.json)) enforcing `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`, and `noUncheckedSideEffectImports: true`.
- **Vite Build**: `npm run build` runs `tsc -b && vite build`, emitting a single-chunk SPA bundle into `dist/` (currently ~420 KB JS / ~130 KB gzip, ~28.8 KB CSS / ~6.4 KB gzip, `index.html` ~0.94 KB).
- **Static Media (`public/` + Vercel Blob)**:
  - Optimized responsive emblems under `public/emblems/` (AVIF + WebP `srcSet` sizes; **91–95%** smaller than the original ~5.4 MiB PNGs) + `project-holder.svg` (6 KB) + `transparent.png` (retained for OG/JSON-LD logo).
  - 67 local WebP slide/poster assets under `public/projects/`; the 1080p60 showcase reels (`lostempires/reel.mp4` and `f16/reel.mp4`) are offloaded to **Vercel Blob** (`public` store `feelgoodstudio-media`).
- **Hosting, Routing & Observability**: Connected directly to GitHub (`onbrandapp/feelgoodstudiohome`, branch `main`) on Vercel (`feelgoodstudiohome`, `vite` preset, primary URL `https://feelgoodstudio-hq.vercel.app`). `vercel.json` configures immutable caching on `/emblems/*` and `/projects/*` plus SPA fallback rewrites excluding `/api/*`. SSO Deployment Protection is scoped to `preview` deployments only, and `@vercel/analytics` + `@vercel/speed-insights` are enabled.

## 7. Accessibility & Current Architectural Trade-offs

### What Is Implemented Well
- Clear button semantics, `aria-expanded` state on letters/project tiles, `aria-modal="true"` on the About drawer, and `role="tablist"` / `role="tab"` on carousel dots.
- Global reduced-motion support across both Framer Motion and CSS, plus `autoPlay` suppression on video slides.
- Focus restoration to the triggering tile on About drawer close and explicit `Escape` handling.
- Touch-safe hover guards via `isFinePointer`.

### Current Trade-offs (Addressed in [`Roadmap.md`](Roadmap.md))
- **Ephemeral Client State Only**: No URL routing or history sync—individual projects and the About drawer cannot be deep-linked or navigated with browser Back/Forward buttons.
- **No Drawer Focus Trap / Project Focus Management**: Tabbing while the About drawer is open can escape into the obscured grid behind it, and opening a project does not announce changes via `aria-live` or move keyboard focus into the detail stage.
- **Eager Asset & Bundle Loading**: All 12 large PNG emblems load immediately without `loading="lazy"` or responsive `srcSet`; `ProjectDetailSection` and `DrawerPanel` are bundled eagerly in the single JS chunk; `lostempires/reel.mp4` (14 MB) is stored directly in Git.
- **Unused Schema Capabilities**: Slide `caption` strings are authored for all 62 slides but only surfaced inside `aria-label`, and `ProjectRoleItem.href` is typed in `gridData.ts` without being rendered as a link.
- **No Automated Tests or CI Lint Gates**: Verification currently relies on `tsc -b && vite build` and manual inspection.
