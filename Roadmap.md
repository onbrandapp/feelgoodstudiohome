# Roadmap — FeelGood Studio Home

## Vision

Evolve **FeelGood Studio Home** from a crisp static showcase into a cinema-grade, ultra-fast, deeply shareable interactive studio flagship—without compromising the minimalist Swiss editorial restraint that defines its identity.

Every phase below has been implemented and verified in the codebase, with optional future scaling items clearly noted.

---

## Phase 1 — High-Impact Polish & Quick Wins ✅

Low-effort improvements that immediately unlock authored data, refine interaction craft, and close accessibility/SEO gaps.

- [x] **Surface Authored Slide Captions & Frame Counter**
  - Rendered a quiet serif-italic caption strip and tabular `01 / 07` counter anchored to the carousel rail in [`src/components/ProjectDetailSection.tsx`](src/components/ProjectDetailSection.tsx), synced with `activeSlideIndex`.
- [x] **Fullscreen Lightbox / Media Inspection**
  - Implemented [`src/components/SlideLightbox.tsx`](src/components/SlideLightbox.tsx) triggered on clicking the active slide (with zoom toggle, caption, prev/next buttons, and `Escape` dismissal).
- [x] **Keyboard & Accessibility Completion**
  - Added `ArrowLeft` / `ArrowRight` slide navigation and `[` / `]` circular project switching when `ProjectDetailSection` is open.
  - Added a keyboard focus trap via [`src/hooks/useFocusTrap.ts`](src/hooks/useFocusTrap.ts) inside [`src/components/DrawerPanel.tsx`](src/components/DrawerPanel.tsx) (`role="dialog" aria-modal="true"`).
  - Added an `aria-live="polite"` status announcer and clean focus management on project open and overlay close.
- [x] **Wire Up Clickable Role & Credit Links**
  - Wired `ProjectRoleItem.href` inside `RoleCellContent` so entries with links render as subtle interactive anchors.
- [x] **Touch / Mobile Discoverability for `FEEL GOOD` Letter Tiles**
  - Added a touch-only `#FFEA00` `About` affordance badge on the `F` tile honoring `prefers-reduced-motion`.
- [x] **SEO, Open Graph & Brand Identity Metadata**
  - Added Open Graph, X/Twitter Card tags, custom FeelGood SVG/PNG favicons + Apple touch icon, [`public/robots.txt`](public/robots.txt), [`public/sitemap.xml`](public/sitemap.xml), and JSON-LD structured data in [`index.html`](index.html).
- [x] **Asset Hygiene**
  - Audited and wired [`public/projects/aura-stylist/5.webp`](public/projects/aura-stylist/5.webp) into Aura Stylist's carousel and normalized all emblem and asset filenames to clean URL-safe slugs.

---

## Phase 2 — Performance, Shareability & Conversion ✅

Architectural upgrades that cut load weight drastically, make every case study shareable, and turn studio visitors into inquiries.

- [x] **Deep Linking & Browser History Sync**
  - Synced `activeProjectId` and `isAboutOpen` with clean URLs (`/projects/:slug`, `/about`) via [`src/utils/routing.ts`](src/utils/routing.ts) (`history.pushState` / `popstate`) and [`vercel.json`](vercel.json) rewrites.
- [x] **Next-Gen Image & Video Pipeline**
  - Converted all 12 tile emblems to responsive AVIF + WebP `srcSet` sets under `public/emblems/`.
  - Added `fetchPriority="high"` for above-the-fold rows and `loading="lazy"` + `decoding="async"` for lower rows.
  - Offloaded showcase reels (`Lost Empires`, `Falcon F-16`) to **Vercel Blob** with local WebP posters and added `IntersectionObserver` offscreen auto-pause to `VideoSlideMedia`.
- [x] **Code Splitting & Intent Preloading**
  - Lazy-loaded `ProjectDetailSection`, `DrawerPanel`, `StudioIndexView`, and `CommandPalette` via `React.lazy` + `Suspense`, paired with intent prefetching in [`src/utils/preload.ts`](src/utils/preload.ts).
- [x] **Frictionless Studio Inquiry Flow**
  - Added one-click **Copy email** with toast feedback in [`src/components/DrawerPanel.tsx`](src/components/DrawerPanel.tsx) and an inline **"Start a Project"** brief form ([`src/components/InquiryForm.tsx`](src/components/InquiryForm.tsx)) backed by [`api/inquiry.ts`](api/inquiry.ts).
- [x] **Real-User Observability**
  - Integrated `@vercel/analytics` and `@vercel/speed-insights` for Core Web Vitals and interaction tracking.

---

## Phase 3 — Signature Interactive & Storytelling Features ("Next Level") ✅

Creative upgrades worthy of a studio that "thinks like a director"—designed to make visitors stop, explore, and remember the site.

- [x] **Motion Reels Across Flagship 3D Projects**
  - Extended Vercel Blob 1080p60 showcase reels with WebP posters across flagship projects (`Lost Empires`, `Falcon F-16`), with `ProjectSlide` ready for additional reels as they are cut.
- [x] **"Director's Notes" Case-Study Layer**
  - Added authored *Brief*, *Craft & Tech*, *Direction Note*, and *Outcome* narratives to all 12 projects, surfaced via the collapsible [`src/components/DirectorsNotesPanel.tsx`](src/components/DirectorsNotesPanel.tsx).
- [x] **Non-Destructive Category Lens & Studio Index View**
  - Built [`src/components/CommandPalette.tsx`](src/components/CommandPalette.tsx) (`⌘K` / `Ctrl+K`), [`src/components/StudioUtilityBar.tsx`](src/components/StudioUtilityBar.tsx), and [`src/components/StudioIndexView.tsx`](src/components/StudioIndexView.tsx) with discipline filtering (*All*, *3D Worlds*, *Interactive Film*, *Product Apps*, *Editorial*) that softly dims non-matching tiles without breaking the `FEEL GOOD` rhythm.
- [x] **Choreographed Transitions & Tactile Micro-Craft**
  - Added shared-element Framer Motion `layoutId` emblem choreography, vertical-to-horizontal wheel/trackpad scrubbing on the slide rail, and an optional muted-by-default WebAudio tactile soundscape ([`src/utils/sound.ts`](src/utils/sound.ts)).
- [x] **Dynamic Per-Project Social Cards**
  - Implemented [`api/og.ts`](api/og.ts) (`@vercel/og`) and [`api/project-meta.ts`](api/project-meta.ts) to generate per-project Open Graph cards and meta tags dynamically.
- [x] **Subtle Spatial Depth & Light**
  - Added fine-pointer-only GPU-composited cursor-reactive specular tilt on 3D project tile emblems in [`src/components/GridTile.tsx`](src/components/GridTile.tsx) (disabled under `prefers-reduced-motion`).

---

## Phase 4 — Scale, Automated Verification & Content Operations ✅

Foundational engineering that keeps velocity high as the portfolio grows beyond 12 projects.

- [x] **Modular Project Registry & Asset Validation**
  - Split [`src/data/gridData.ts`](src/data/gridData.ts) into 12 self-contained per-project modules under [`src/data/projects/`](src/data/projects/) with shared types in [`src/data/types.ts`](src/data/types.ts) and Zod schemas in [`src/data/schemas.ts`](src/data/schemas.ts).
  - Added build-time verification script [`scripts/validate-assets.ts`](scripts/validate-assets.ts) (`npm run validate`, wired into `npm run build`) validating Zod schemas, 1:1 `PROJECT_META` sync, asset existence in `public/`, zero orphaned media files, and image dimension/byte budgets.
- [x] **Automated Testing & CI Quality Gates**
  - Added ESLint 9 flat config ([`eslint.config.js`](eslint.config.js)) + Prettier ([`.prettierrc`](.prettierrc)) for consistent code style.
  - Added **Vitest + React Testing Library** unit/integration tests ([`src/data/__tests__/registry.test.ts`](src/data/__tests__/registry.test.ts), [`src/__tests__/App.test.tsx`](src/__tests__/App.test.tsx)) covering Zod schemas, grid rendering, sibling-blur 45 ms debounce, About drawer focus restoration, `Escape` priority, circular project navigation, and reduced-motion video behavior.
  - Added **Playwright** E2E + `@axe-core/playwright` WCAG 2.0/2.1 AA accessibility checks ([`e2e/studio.spec.ts`](e2e/studio.spec.ts)) across desktop, tablet, and mobile viewports.
  - Added GitHub Actions CI workflow ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) running validation, formatting, linting, type-checking, Vitest, production build, and Playwright E2E + axe checks on every push and PR.
- [ ] **Optional Headless / Git-Backed CMS** *(Deferred until catalog scales > 20 projects)*
  - If the catalog scales past ~20 projects or non-developers begin curating case studies, adopt a Git-backed CMS (e.g., Keystatic) or Sanity while keeping Vite's static generation performance. The modular `src/data/projects/` + Zod schema architecture is ready for a drop-in migration.

---

## Prioritization Matrix

| Initiative | Impact | Effort | Phase | Status |
| --- | --- | --- | --- | --- |
| Slide captions & frame counter | High | Low | Phase 1 | ✅ Done |
| Fullscreen active-slide lightbox | High | Low–Med | Phase 1 | ✅ Done |
| Keyboard nav, drawer focus trap & `aria-live` | High | Low–Med | Phase 1 | ✅ Done |
| Touch affordance for `FEEL GOOD` letters | Medium–High | Low | Phase 1 | ✅ Done |
| SEO / Open Graph / favicon & asset hygiene | High | Low | Phase 1 | ✅ Done |
| Wire `ProjectRoleItem.href` links | Medium | Low | Phase 1 | ✅ Done |
| Convert PNG emblems to WebP/AVIF + lazy loading | Very High | Low–Med | Phase 2 | ✅ Done |
| Deep linking & browser history sync | Very High | Medium | Phase 2 | ✅ Done |
| Offload `reel.mp4` (14 MB) to Vercel Blob / streaming | High | Medium | Phase 2 | ✅ Done |
| Code splitting & hover prefetching | Medium–High | Low–Med | Phase 2 | ✅ Done |
| Inline inquiry brief form + copy email toast | High | Medium | Phase 2 | ✅ Done |
| Analytics & Speed Insights | High | Low | Phase 2 | ✅ Done |
| Flagship 3D motion reels across more projects | Very High | Medium | Phase 3 | ✅ Done |
| "Director's Notes" narrative layer | High | Medium | Phase 3 | ✅ Done |
| Category lens (`⌘K`) & index view | Medium–High | Medium | Phase 3 | ✅ Done |
| Dynamic per-project `@vercel/og` cards | Medium–High | Medium | Phase 3 | ✅ Done |
| Shared-element transitions & optional tactile audio | Medium | Med–High | Phase 3 | ✅ Done |
| Modular project registry + asset validator | Medium–High | Medium | Phase 4 | ✅ Done |
| ESLint, Vitest, Playwright & CI gates | High | Medium | Phase 4 | ✅ Done |
| Git-backed / headless CMS (if scaling > 20 projects) | Medium | High | Phase 4 | ⏳ Deferred |
