# Roadmap — FeelGood Studio Home

## Vision

Evolve **FeelGood Studio Home** from a crisp static showcase into a cinema-grade, ultra-fast, deeply shareable interactive studio flagship—without compromising the minimalist Swiss editorial restraint that defines its identity.

Every item below is grounded directly in the current codebase and ordered from high-leverage quick wins to next-level storytelling capabilities.

---

## Phase 1 — High-Impact Polish & Quick Wins

Low-effort improvements that immediately unlock authored data, refine interaction craft, and close accessibility/SEO gaps.

- **Surface Authored Slide Captions & Frame Counter**
  - *Why*: All 62 slides in [`src/data/gridData.ts`](src/data/gridData.ts) already carry carefully written editorial `caption` strings (e.g., `"CH.05 — The Pavilion"`, `"World 03/04 — Rome · The Flavian Amphitheatre"`), yet today they only appear inside dot `aria-label` attributes.
  - *Upgrade*: Render a quiet serif-italic caption strip and tabular `01 / 07` counter anchored cleanly to the carousel rail in [`src/components/ProjectDetailSection.tsx`](src/components/ProjectDetailSection.tsx), synced with `activeSlideIndex`.
- **Fullscreen Lightbox / Media Inspection**
  - *Why*: Clicking an inactive slide scrolls to it, but clicking the *active* slide is currently a no-op.
  - *Upgrade*: Open a distraction-free fullscreen lightbox when clicking the active slide (with zoom toggle, caption, prev/next buttons, and `Escape` dismissal) so high-resolution 3D architecture, HUD charts, and UI studies can be admired at full scale.
- **Keyboard & Accessibility Completion**
  - Add `ArrowLeft` / `ArrowRight` slide navigation and `[` / `]` project switching when `ProjectDetailSection` is open.
  - Add a proper keyboard focus trap inside [`src/components/DrawerPanel.tsx`](src/components/DrawerPanel.tsx) (`role="dialog" aria-modal="true"`) so Tab cannot drift into the background grid.
  - Announce active project switches via an `aria-live="polite"` region and move focus cleanly into the detail header on project open.
- **Wire Up Clickable Role & Credit Links**
  - `ProjectRoleItem.href` is already typed in [`src/data/gridData.ts`](src/data/gridData.ts) but unused inside `RoleCellContent`. Rendering entries with `href` as subtle interactive links lets you credit collaborators, link technical breakdowns, or point to open-source demos.
- **Touch / Mobile Discoverability for `FEEL GOOD` Letter Tiles**
  - Because `isFinePointer` disables hover on touch devices, mobile visitors never see the `#FFEA00` `About` badge and may not realize the typographic tiles open the studio drawer.
  - *Upgrade*: Add a quiet touch-only affordance (e.g., a subtle corner dot/micro-label on the `F` tile or a single gentle first-visit pulse honoring `prefers-reduced-motion`).
- **SEO, Open Graph & Brand Identity Metadata**
  - [`index.html`](index.html) currently has only `<title>` and `<meta name="description">`.
  - Add Open Graph (`og:title`, `og:description`, `og:image`, `og:url`), X/Twitter Card tags, a custom FeelGood `oo` / `FG` favicon + Apple touch icon set, `public/robots.txt`, `public/sitemap.xml`, and JSON-LD `Organization` / `CreativeWork` structured data.
- **Asset Hygiene**
  - Audit [`public/projects/aura-stylist/5.webp`](public/projects/aura-stylist/) (present on disk but unreferenced in `src/data/gridData.ts`) — either add it to Aura Stylist's carousel or remove it.
  - Normalize filenames containing spaces (`The Colosseum .png`, `Project Holder.svg`) to clean URL-safe slugs (e.g., `colosseum.png`, `project-holder.svg`) to avoid encoded `%20` paths.

---

## Phase 2 — Performance, Shareability & Conversion

Architectural upgrades that cut load weight drastically, make every case study shareable, and turn studio visitors into inquiries.

- **Deep Linking & Browser History Sync**
  - Sync `activeProjectId` and `isAboutOpen` with clean URLs (e.g., `/projects/lost-empires`, `/about`) using `history.pushState` / `popstate` (or a lightweight router) plus a `vercel.json` SPA rewrite rule.
  - Result: Every project becomes directly linkable from social posts, decks, and emails, and browser Back/Forward buttons behave naturally.
- **Next-Gen Image & Video Pipeline**
  - Convert the 12 tile emblem PNGs (**~5.4 MiB** total — led by `Aura-Stylist.png` at 2.2 MB, `Forma.png` at 1.1 MB, and `The Colosseum .png` at 589 KB) to optimized WebP/AVIF with responsive `srcSet` sizes (projected **75–85%** reduction in initial image payload).
  - Add `fetchPriority="high"` for above-the-fold rows (1–2) and `loading="lazy"` + `decoding="async"` for rows 3–4.
  - Move `public/projects/lostempires/reel.mp4` (**14 MB**) and future showcase reels out of Git into **Vercel Blob** or adaptive HLS streaming (Mux / Cloudflare Stream) to keep repository clones fast and playback instant across mobile networks.
  - Add an `IntersectionObserver` to `VideoSlideMedia` so looping reels automatically pause when scrolled offscreen.
- **Code Splitting & Intent Preloading**
  - Lazy-load `ProjectDetailSection` and `DrawerPanel` with `React.lazy` + `Suspense` so initial page paint doesn't parse carousel/drawer code upfront (shrinking the current ~420 KB eager JS bundle).
  - Prefetch a project's first slide image (and video poster) on tile pointer-enter / focus so opening a case study feels instantaneous.
- **Frictionless Studio Inquiry Flow**
  - Visitors without a desktop `mailto:` handler hit friction on the email icon.
  - Add a one-click **Copy email** button with subtle toast confirmation in the About drawer, plus an optional minimal **"Start a Project"** inline brief form (project type, timeline, message) backed by a Vercel Function + Resend (with spam protection).
- **Custom Domain, Public Access & Real-User Observability**
  - Attach a primary custom studio domain (bypassing the default `*.vercel.app` SSO protection prompt for public visitors) or configure Deployment Protection intentionally.
  - Add `@vercel/analytics` and `@vercel/speed-insights` to measure Core Web Vitals (LCP, INP, CLS), top-viewed projects, and `launch` CTA click-through rates.

---

## Phase 3 — Signature Interactive & Storytelling Features ("Next Level")

Creative upgrades worthy of a studio that "thinks like a director"—designed to make visitors stop, explore, and remember the site.

- **Motion Reels Across Flagship 3D Projects**
  - `ProjectSlide` already supports `kind: 'video'`, currently used only on `Lost Empires`. Extend short, seamless 1080p60/WebM-optimized motion reels to `Falcon F-16`, `Forma`, `Bathys`, `Immersive World`, and `Dream Big` so the flagship work feels alive on first open.
- **"Director's Notes" Case-Study Layer**
  - Extend `ProjectTileItem` with an optional concise narrative tab inside the detail stage (*Brief*, *Craft & Tech*, *Direction Note*, *Outcome*) — collapsed by default so the visual-first carousel stays pure, yet ready for prospective clients and press who want the story behind the frames.
- **Non-Destructive Category Lens & Studio Index View**
  - Offer a minimal toggle (e.g., triggered from a subtle utility cue or command shortcut `⌘K`) to switch between the signature `FEEL GOOD` visual grid and a crisp editorial list/index view, or filter by discipline (*All*, *3D Worlds*, *Interactive Film*, *Product Apps*, *Editorial*).
  - Non-matching tiles simply soften using the existing sibling-blur aesthetic—never breaking the `FEEL GOOD` typographic rhythm.
- **Choreographed Transitions & Tactile Micro-Craft**
  - Explore shared-element Framer Motion `layoutId` choreography connecting a clicked grid emblem into the detail header's navigation preview.
  - Support vertical-to-horizontal wheel/trackpad scrubbing inside the screenshot rail (with smooth snap points).
  - Experiment with an optional, **muted-by-default** subtle WebAudio soundscape/click layer for tactile studio polish—honoring FeelGood Studio's spatial audio craft without surprising visitors.
- **Dynamic Per-Project Social Cards**
  - Pair deep linking with a Vercel Function using `@vercel/og` to generate bespoke Open Graph share images on the fly using each project's title, artwork, year, and `accentColor`.
- **Subtle Spatial Depth & Light**
  - Consider a restrained, GPU-composited cursor-reactive specular tilt or parallax layer on 3D project tile emblems (strictly fine-pointer only and disabled under `prefers-reduced-motion`) to give sculptural PNGs physical presence inside the flat Swiss grid.

---

## Phase 4 — Scale, Automated Verification & Content Operations

Foundational engineering that keeps velocity high as the portfolio grows beyond 12 projects.

- **Modular Project Registry & Asset Validation**
  - Split [`src/data/gridData.ts`](src/data/gridData.ts) (828 lines) into per-project modules under `src/data/projects/` validated with Zod schemas so adding a case study is a single self-contained file.
  - Add a build-time verification script that asserts every `imageSrc`, `slide.src`, and `poster` exists inside `public/`, flags orphaned media files (like `aura-stylist/5.webp`), and checks image dimensions/byte budgets.
- **Automated Testing & CI Quality Gates**
  - Add ESLint + Prettier configs for consistent code style.
  - Add **Vitest + React Testing Library** unit/integration tests covering grid rendering, sibling-blur debounce behavior, About drawer open/close/focus restoration, `Escape` priority, circular project navigation, and reduced-motion video behavior.
  - Add **Playwright** E2E + visual regression snapshots across desktop, tablet, and mobile viewports (plus axe accessibility assertions).
  - Add a GitHub Actions workflow wired to **Vercel Deployment Checks** so pull requests must pass lint, type-check, build, and E2E checks before merge.
- **Optional Headless / Git-Backed CMS**
  - If the catalog scales past ~20 projects or non-developers begin curating case studies, adopt a Git-backed CMS (e.g., Keystatic) or Sanity while keeping Vite's static generation performance.

---

## Prioritization Matrix

| Initiative | Impact | Effort | Phase |
| --- | --- | --- | --- |
| Slide captions & frame counter | High | Low | Phase 1 |
| Fullscreen active-slide lightbox | High | Low–Med | Phase 1 |
| Keyboard nav, drawer focus trap & `aria-live` | High | Low–Med | Phase 1 |
| Touch affordance for `FEEL GOOD` letters | Medium–High | Low | Phase 1 |
| SEO / Open Graph / favicon & asset hygiene | High | Low | Phase 1 |
| Wire `ProjectRoleItem.href` links | Medium | Low | Phase 1 |
| Convert PNG emblems to WebP/AVIF + lazy loading | Very High | Low–Med | Phase 2 |
| Deep linking & browser history sync | Very High | Medium | Phase 2 |
| Offload `reel.mp4` (14 MB) to Vercel Blob / streaming | High | Medium | Phase 2 |
| Code splitting & hover prefetching | Medium–High | Low–Med | Phase 2 |
| Inline inquiry brief form + copy email toast | High | Medium | Phase 2 |
| Custom domain + Analytics & Speed Insights | High | Low | Phase 2 |
| Flagship 3D motion reels across more projects | Very High | Medium | Phase 3 |
| "Director's Notes" narrative layer | High | Medium | Phase 3 |
| Category lens (`⌘K`) & index view | Medium–High | Medium | Phase 3 |
| Dynamic per-project `@vercel/og` cards | Medium–High | Medium | Phase 3 |
| Shared-element transitions & optional tactile audio | Medium | Med–High | Phase 3 |
| Modular project registry + asset validator | Medium–High | Medium | Phase 4 |
| ESLint, Vitest, Playwright & CI gates | High | Medium | Phase 4 |
| Git-backed / headless CMS (if scaling > 20 projects) | Medium | High | Phase 4 |
