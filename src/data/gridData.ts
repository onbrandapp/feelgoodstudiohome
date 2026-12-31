import { PROJECT_DISCIPLINES, type ProjectDiscipline } from './projectMeta'

export { PROJECT_DISCIPLINES, type ProjectDiscipline }

export interface AboutDrawerContent {
  id: string
  eyebrow: string
  headline: string
  paragraphs: string[]
}

export type ProjectRoleIcon =
  | 'box'
  | 'sparkles'
  | 'volume'
  | 'compass'
  | 'landmark'
  | 'cpu'
  | 'gauge'
  | 'activity'
  | 'pen'
  | 'plane'
  | 'layers'
  | 'book'
  | 'sun'
  | 'film'
  | 'crosshair'
  | 'building'
  | 'flame'
  | 'bag'
  | 'zap'
  | 'award'
  | 'globe'
  | 'cloud'
  | 'waves'
  | 'anchor'
  | 'palette'
  | 'layout'
  | 'image'
  | 'smartphone'
  | 'heart'
  | 'shirt'
  | 'moon'
  | 'shield'

export interface ProjectRoleItem {
  label: string
  subtitle?: string
  icon: ProjectRoleIcon
  href?: string
}

export type SlideFormat = 'standard' | 'hd' | 'classic' | 'widescreen' | 'ultrawide'

export interface ProjectVideoSource {
  src: string
  type: string
}

export interface ProjectSlide {
  src: string
  alt: string
  caption: string
  kind?: 'image' | 'video'
  poster?: string
  format?: SlideFormat
  sources?: ProjectVideoSource[]
}

export interface ProjectDirectorsNotes {
  brief: string
  craft: string
  direction: string
  outcome: string
}

export interface LetterTileItem {
  id: string
  type: 'letter'
  letter: string
  hoverLabel: string
}

export interface ProjectTileItem {
  id: string
  slug: string
  type: 'project'
  title: string
  year: string
  discipline: ProjectDiscipline
  liveUrl: string
  accentColor: string
  accentTextColor: string
  imageSrc: string
  imageAvifSrcSet: string
  imageWebpSrcSet: string
  imageSizes?: string
  imageAlt: string
  imageSizeClass: string
  slideFormat?: SlideFormat
  techRoles: ProjectRoleItem[]
  credits: ProjectRoleItem[]
  directorsNotes: ProjectDirectorsNotes
  slides: ProjectSlide[]
}

export interface PlaceholderTileItem {
  id: string
  type: 'placeholder'
  label: string
}

export type GridTileItem =
  | LetterTileItem
  | ProjectTileItem
  | PlaceholderTileItem

export interface StudioFooterLink {
  id: string
  label: string
  href: string
  icon: 'email' | 'youtube' | 'x' | 'tiktok'
  external?: boolean
}

export const STUDIO_EMAIL = 'feelgoodstudio2026@gmail.com'

export const PLACEHOLDER_ICON_SRC = '/project-holder.svg'

export const ABOUT_DRAWER_CONTENT: AboutDrawerContent = {
  id: 'about',
  eyebrow: 'About',
  headline: 'A studio that thinks like a director.',
  paragraphs: [
    'FeelGood Studio builds interactive worlds, tactile digital products, and cinematic web experiences designed to hold attention without raising their voice. Every project begins with a single frame—what should this feel like before a visitor reads a single word?',
    'Sitting between film direction, 3D craft, and modern front-end engineering, we partner with founders and creative teams who want more than a template. We obsess over pacing, spatial clarity, lighting, and the small physical details that make a screen feel alive.',
    'From historical reconstructions and product drop environments to minimalist editorial flagships, our work turns complex stories into places people want to explore.',
  ],
}

export const STUDIO_FOOTER_LINKS: StudioFooterLink[] = [
  {
    id: 'email',
    label: 'Email FeelGood Studio',
    href: 'mailto:feelgoodstudio2026@gmail.com',
    icon: 'email',
  },
  {
    id: 'youtube',
    label: 'FeelGood Studio on YouTube',
    href: 'https://www.youtube.com/@FeelGoodStudio2026',
    icon: 'youtube',
    external: true,
  },
  {
    id: 'x',
    label: 'FeelGood Studio on X',
    href: 'https://x.com/feelgood2026',
    icon: 'x',
    external: true,
  },
  {
    id: 'tiktok',
    label: 'FeelGood Studio on TikTok',
    href: 'https://www.tiktok.com/@feelgood.studio',
    icon: 'tiktok',
    external: true,
  },
]

export const GRID_TILES: GridTileItem[] = [
  // =========================================================================
  // Page 1 — Row 1 (FEEL top)
  // =========================================================================
  {
    id: 'letter-f',
    type: 'letter',
    letter: 'F',
    hoverLabel: 'About',
  },
  {
    id: 'project-colosseum',
    slug: 'lost-empires',
    type: 'project',
    title: 'Lost Empires',
    year: '2026',
    discipline: '3D Worlds',
    liveUrl: 'https://feelgoodstudio-lostempires.vercel.app/',
    accentColor: '#aa8661',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/lost-empires-632.webp',
    imageAvifSrcSet: '/emblems/lost-empires-320.avif 320w, /emblems/lost-empires-632.avif 632w',
    imageWebpSrcSet: '/emblems/lost-empires-320.webp 320w, /emblems/lost-empires-632.webp 632w',
    imageAlt: '3D sculptural model of the Roman Colosseum for Lost Empires',
    imageSizeClass: 'w-[78%] h-[78%]',
    slideFormat: 'hd',
    techRoles: [
      { label: 'WEBGL / THREE.JS', icon: 'box' },
      { label: 'GPU SAND PARTICLES', icon: 'sparkles' },
      { label: 'SPATIAL AUDIO', icon: 'volume' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Direction', icon: 'compass' },
      { label: 'EPOCH ARCHIVE', subtitle: 'Interactive World', icon: 'landmark' },
    ],
    directorsNotes: {
      brief:
        'Reimagine ancient monuments as a living gallery where four lost civilizations emerge out of drifting sand rather than static museum photographs.',
      craft:
        'Real-time WebGL and Three.js paired with custom GPU particle shaders for sand transitions, spatial audio beds, and a 1080p60 showcase reel streamed from Vercel Blob.',
      direction:
        'Frame every civilization like a quiet architectural tracking shot—slow parallax, gilded exhibition framing, and generous warm negative space.',
      outcome:
        'A flagship interactive archive spanning Egypt, Persia, Rome, and Greece that invites visitors to linger inside history directly in the browser.',
    },
    slides: [
      {
        src: 'https://zbkqphhmnjnwj1vb.public.blob.vercel-storage.com/projects/lostempires/reel.mp4',
        sources: [
          {
            src: 'https://zbkqphhmnjnwj1vb.public.blob.vercel-storage.com/projects/lostempires/reel.mp4',
            type: 'video/mp4',
          },
        ],
        poster: '/projects/lostempires/reel-poster.webp',
        kind: 'video',
        format: 'hd',
        alt: 'EPOCH Lost Empires 1080p60 showcase reel preview',
        caption: 'Showcase Reel — EPOCH Lost Empires',
      },
      {
        src: '/projects/lostempires/1.webp',
        format: 'classic',
        alt: 'EPOCH Lost Empires grand gallery hero with gilded frames for Egypt, Persia, Rome, and Greece',
        caption: 'Grand Gallery — Echoes Beyond the Frame',
      },
      {
        src: '/projects/lostempires/2.webp',
        format: 'hd',
        alt: 'EPOCH World 01/04 Egypt featuring the Great Sphinx and Pyramids of the Giza Plateau',
        caption: 'World 01/04 — Egypt · The Giza Plateau',
      },
      {
        src: '/projects/lostempires/3.webp',
        format: 'hd',
        alt: 'EPOCH World 02/04 Persia featuring The Gate of All Nations at Persepolis',
        caption: 'World 02/04 — Persia · The Gate of All Nations',
      },
      {
        src: '/projects/lostempires/4.webp',
        format: 'hd',
        alt: 'EPOCH World 03/04 Rome featuring The Flavian Amphitheatre Colosseum',
        caption: 'World 03/04 — Rome · The Flavian Amphitheatre',
      },
      {
        src: '/projects/lostempires/5.webp',
        format: 'hd',
        alt: 'EPOCH World 04/04 Greece featuring the Parthenon on the Acropolis of Athens',
        caption: 'World 04/04 — Greece · The Acropolis of Athens',
      },
      {
        src: '/projects/lostempires/6.webp',
        format: 'hd',
        alt: 'EPOCH Passage 05/06 The Ancient Gateway leading to the Sand Monuments Archive',
        caption: 'Passage 05/06 — The Ancient Gateway',
      },
    ],
  },
  {
    id: 'project-f16',
    slug: 'falcon-f16',
    type: 'project',
    title: 'Falcon F-16',
    year: '2026',
    discipline: 'Interactive Film',
    liveUrl: 'https://feelgoodstudio-f16.vercel.app/',
    accentColor: '#6b6e73',
    accentTextColor: '#FFFFFF',
    imageSrc: '/emblems/falcon-f16-640.webp',
    imageAvifSrcSet: '/emblems/falcon-f16-320.avif 320w, /emblems/falcon-f16-640.avif 640w',
    imageWebpSrcSet: '/emblems/falcon-f16-320.webp 320w, /emblems/falcon-f16-640.webp 640w',
    imageAlt: 'F-16 Fighting Falcon aircraft model',
    imageSizeClass: 'w-[88%] h-[88%]',
    slideFormat: 'hd',
    techRoles: [
      { label: 'REACT / THREE.JS', icon: 'cpu' },
      { label: 'FLIGHT PHYSICS HUD', icon: 'gauge' },
      { label: 'INTERACTIVE CHARTS', icon: 'activity' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Design & Dev', icon: 'pen' },
      { label: 'AEROSPACE STUDY', subtitle: '3D Showcase', icon: 'plane' },
    ],
    directorsNotes: {
      brief:
        'Turn five decades of F-16 engineering heritage into a taut, tactile web dossier balancing dramatic aviation cinematography with real flight-envelope clarity.',
      craft:
        'React and Three.js paired with crisp telemetry HUD overlays, an interactive corner-speed simulator, a playable desert canyon flight course, a 3D variant configurator, and a 1080p60 Awwwards showcase reel streamed from Vercel Blob.',
      direction:
        'Use storm-cloud slate and sunset vapor-cone contrast with disciplined monospace readouts so dense aerospace metrics read effortlessly at a glance.',
      outcome:
        'An approachable interactive monograph where enthusiasts can move seamlessly from operational history into performance physics and live canyon flight without leaving the page.',
    },
    slides: [
      {
        src: 'https://zbkqphhmnjnwj1vb.public.blob.vercel-storage.com/projects/f16/reel.mp4',
        sources: [
          {
            src: 'https://zbkqphhmnjnwj1vb.public.blob.vercel-storage.com/projects/f16/reel.mp4',
            type: 'video/mp4',
          },
        ],
        poster: '/projects/f16/reel-poster.webp',
        kind: 'video',
        format: 'hd',
        alt: 'Falcon F-16 1080p60 Awwwards showcase reel preview',
        caption: 'Showcase Reel — Falcon F-16 (Awwwards)',
      },
      {
        src: '/projects/f16/1.webp',
        format: 'hd',
        alt: 'Falcon F-16 hero screen with 3D aircraft in dark storm clouds and Master of the Unseen Sky headline',
        caption: '00 Hero — Master of the Unseen Sky',
      },
      {
        src: '/projects/f16/2.webp',
        format: 'hd',
        alt: 'Close-up 3D study of the F-16 golden tinted frameless bubble canopy with cockpit chapter copy',
        caption: '01 Canopy Study — A Frameless Bubble',
      },
      {
        src: '/projects/f16/3.webp',
        format: 'hd',
        alt: 'Falcon F-16 supersonic performance chapter with Mach 2.05 bow shock cone and F110 afterburner callouts',
        caption: '02 Performance — Supersonic Bow Shock',
      },
      {
        src: '/projects/f16/4.webp',
        format: 'hd',
        alt: 'Falcon F-16 turn performance chapter with 9g banking jet and interactive turn rate versus airspeed telemetry chart',
        caption: '03 Turn Performance — Corner Speed Simulator',
      },
      {
        src: '/projects/f16/5.webp',
        format: 'hd',
        alt: 'Falcon F-16 interactive flight mode chase camera trailing the jet through desert canyon course gates',
        caption: '04 Flight Mode — Desert Canyon Course (Chase Cam)',
      },
      {
        src: '/projects/f16/6.webp',
        format: 'hd',
        alt: 'Falcon F-16 interactive flight mode cockpit view with green HUD pitch ladder over desert canyon sunset',
        caption: '04 Flight Mode — Interactive Cockpit HUD',
      },
      {
        src: '/projects/f16/7.webp',
        format: 'hd',
        alt: 'Falcon F-16 3D variant configurator showcasing the Block 60 Desert Falcon with interactive stores and lighting controls',
        caption: '05 Variants — One Airframe, Five Decades',
      },
      {
        src: '/projects/f16/8.webp',
        format: 'hd',
        alt: 'Falcon F-16 finale screen with oversized serif FALCON typography behind the aircraft silhouette and Sortie Complete header',
        caption: 'Sortie Complete — Return to Base',
      },
    ],
  },
  {
    id: 'letter-e-1',
    type: 'letter',
    letter: 'E',
    hoverLabel: 'About',
  },
  {
    id: 'project-feelgood-mark',
    slug: 'feelgood',
    type: 'project',
    title: 'FeelGood',
    year: '2026',
    discipline: 'Interactive Film',
    liveUrl: 'https://feelgoodstudio-storytelling.vercel.app/',
    accentColor: '#ffee44',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/feelgood-344.webp',
    imageAvifSrcSet: '/emblems/feelgood-344.avif 344w',
    imageWebpSrcSet: '/emblems/feelgood-344.webp 344w',
    imageAlt: 'FeelGood Studio oo smiley mark with blue and yellow arc',
    imageSizeClass: 'w-[64%] h-[64%]',
    techRoles: [
      { label: 'SPATIAL CANVAS', icon: 'layers' },
      { label: '5-CHAPTER STORY', icon: 'book' },
      { label: 'DAYLIGHT ENGINE', icon: 'sun' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Creative Tech', icon: 'sparkles' },
      { label: 'INTERACTIVE FILM', subtitle: 'Direction', icon: 'film' },
    ],
    directorsNotes: {
      brief:
        'Articulate the FeelGood Studio ethos as a walkable five-chapter narrative rather than a conventional agency deck.',
      craft:
        'A bespoke spatial canvas sequenced across five chapters—Blank Canvas, Form & Aesthetic, Worlds We Built, and The Pavilion—lit by a real-time daylight engine.',
      direction:
        'Anchor the journey in sunlit glass galleries, restrained Swiss typography, and the signature blue-to-yellow smile arc so optimism feels architectural.',
      outcome:
        'A memorable studio manifesto that demonstrates pacing, lighting, and restraint before asking a prospective partner to read a single bullet point.',
    },
    slides: [
      {
        src: '/projects/storytelling/1.webp',
        alt: 'FeelGood Studio storytelling intro screen displaying the oo smile logo and Enter Experience button',
        caption: 'Intro — From Intuition to Experience',
      },
      {
        src: '/projects/storytelling/2.webp',
        alt: 'Chapter 01 The Blank Canvas sunlit modern studio gallery with wall logo',
        caption: 'CH.01 — The Blank Canvas',
      },
      {
        src: '/projects/storytelling/3.webp',
        alt: 'Chapter 02 Form and Aesthetic design room with color swatches and widescreen wireframes',
        caption: 'CH.02 — Form & Aesthetic',
      },
      {
        src: '/projects/storytelling/4.webp',
        alt: 'Chapter 04 Exhibition Hall featuring the Neo-Sector interactive spatial exhibit card',
        caption: 'CH.04 — The Worlds We Built',
      },
      {
        src: '/projects/storytelling/5.webp',
        alt: 'Chapter 05 The Pavilion glass architectural studio overlooking a reflecting pool',
        caption: 'CH.05 — The Pavilion',
      },
    ],
  },

  // =========================================================================
  // Page 1 — Row 2 (FEEL bottom)
  // =========================================================================
  {
    id: 'project-forma',
    slug: 'forma',
    type: 'project',
    title: 'Forma',
    year: '2026',
    discipline: '3D Worlds',
    liveUrl: 'https://feelgoodstudio-forma.vercel.app/',
    accentColor: '#4CE0FF',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/forma-640.webp',
    imageAvifSrcSet: '/emblems/forma-320.avif 320w, /emblems/forma-640.avif 640w',
    imageWebpSrcSet: '/emblems/forma-320.webp 320w, /emblems/forma-640.webp 640w',
    imageAlt: 'Architectural blue-roofed timber pagoda for Forma',
    imageSizeClass: 'w-[78%] h-[78%]',
    techRoles: [
      { label: 'THREE.JS / 3D', icon: 'box' },
      { label: 'BLUEPRINT LAYERS', icon: 'compass' },
      { label: 'PRECISION HUD', icon: 'crosshair' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Visualization', icon: 'building' },
      { label: 'WINTER PAVILION', subtitle: 'Spatial Study', icon: 'layers' },
    ],
    directorsNotes: {
      brief:
        'Present a winter architectural pavilion as an interactive design study—bridging raw atmosphere, structural drawings, and commission inquiries.',
      craft:
        'Three.js 3D staging layered with interactive blueprint scanlines, ground-plan circulation overlays, and a multi-timezone atelier brief flow.',
      direction:
        'Contrast dark reflective winter water and crisp cyan blueprint hairlines to celebrate both quiet materiality and surgical precision.',
      outcome:
        'A calm, gallery-grade architectural monograph that lets clients toggle seamlessly between lived atmosphere and technical intent.',
    },
    slides: [
      {
        src: '/projects/forma/intro-1.webp',
        format: 'ultrawide',
        alt: 'Forma loading screen preparing viewport for Study 01 Structure to Atmosphere',
        caption: 'Intro — Structure Loaded · Preparing Viewport',
      },
      {
        src: '/projects/forma/intro-2.webp',
        format: 'ultrawide',
        alt: 'Forma 01 Three-Quarter Approach showing Silent Monolith in Winter Solitude pavilion over frozen reflective water',
        caption: '01 Three-Quarter Approach — Silent Monolith in Winter Solitude',
      },
      {
        src: '/projects/forma/1.webp',
        alt: 'Forma atmospheric winter pavilion architectural visualization reflected in dark water',
        caption: 'Study 01 — 04 Atmosphere',
      },
      {
        src: '/projects/forma/2.webp',
        alt: 'Forma interactive blueprint and material scanline overlay dissecting the winter pavilion',
        caption: 'Study 01 — 02 Material Scanline',
      },
      {
        src: '/projects/forma/3.webp',
        alt: 'Forma Inside the Design interactive ground plan highlighting circulation and lighting',
        caption: 'Study 02 — Ground Plan Experience Layer',
      },
      {
        src: '/projects/forma/4.webp',
        alt: 'Forma commissions and contact interface with global studio timezones and brief form',
        caption: 'Commissions — Global Atelier Brief',
      },
    ],
  },
  {
    id: 'letter-e-2',
    type: 'letter',
    letter: 'E',
    hoverLabel: 'About',
  },
  {
    id: 'project-immersive',
    slug: 'immersive-world',
    type: 'project',
    title: 'Immersive World',
    year: '2026',
    discipline: '3D Worlds',
    liveUrl: 'https://feelgoodstudio-portfolio.vercel.app/',
    accentColor: '#FFB07C',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/immersive-world-640.webp',
    imageAvifSrcSet: '/emblems/immersive-world-320.avif 320w, /emblems/immersive-world-640.avif 640w',
    imageWebpSrcSet: '/emblems/immersive-world-320.webp 320w, /emblems/immersive-world-640.webp 640w',
    imageAlt: 'Cloud Courier character on a futuristic hoverboard for Immersive World',
    imageSizeClass: 'w-[78%] h-[78%]',
    slideFormat: 'standard',
    techRoles: [
      { label: 'THREE.JS / WEBGL', icon: 'box' },
      { label: '3D WORLD ENGINE', icon: 'globe' },
      { label: 'DIRECT NAV MODE', icon: 'compass' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: '3D Portfolio', icon: 'sparkles' },
      { label: 'CLOUD COURIER', subtitle: 'Interactive', icon: 'cloud' },
    ],
    directorsNotes: {
      brief:
        'Reinvent the studio portfolio as a playable courtyard where visitors explore projects on a hoverboard—without stranding anyone who prefers instant navigation.',
      craft:
        'Custom Three.js / WebGL world engine linking blossom-lined plazas, an interactive Projects exhibition hall, and a Direct Mode drawer.',
      direction:
        'Pair warm peach sunlight and tactile Cloud Courier character framing with instant modals so playfulness never obscures clarity.',
      outcome:
        'Two harmonious ways to experience the studio catalog—curious exploration on desktop and frictionless direct access anywhere.',
    },
    slides: [
      {
        src: '/projects/immersive/1.webp',
        alt: 'Cloud Courier FeelGood Studio interactive 3D portfolio hero landing screen',
        caption: 'Hero — Cloud Courier World',
      },
      {
        src: '/projects/immersive/5.webp',
        alt: 'Cloud Courier 3D world view hoverboarding down the blossom-lined courtyard toward the Projects pavilion',
        caption: '3D World — Hoverboard Plaza',
        format: 'ultrawide',
      },
      {
        src: '/projects/immersive/6.webp',
        alt: 'Inside the Cloud Courier 3D Projects Gallery showcasing F-16 Falcon, Lost Empires, and app exhibits',
        caption: '3D Gallery — Interactive Exhibition Hall',
        format: 'ultrawide',
      },
      {
        src: '/projects/immersive/7.webp',
        alt: 'Interactive project exhibition modal for Lunara displayed inside the 3D gallery',
        caption: 'Exhibition — Project Case Preview',
        format: 'ultrawide',
      },
      {
        src: '/projects/immersive/2.webp',
        alt: 'Direct Navigation drawer listing destinations and projects 01 through 07',
        caption: 'Navigation — Direct Mode Drawer',
      },
      {
        src: '/projects/immersive/3.webp',
        alt: 'About FeelGood Studio modal highlighting capabilities and studio metrics',
        caption: 'About — Crafting Digital Worlds',
      },
      {
        src: '/projects/immersive/4.webp',
        alt: 'Post Office Cloud Courier Dispatch contact modal with project inquiry form',
        caption: 'Contact — Cloud Courier Post Office',
      },
    ],
  },
  {
    id: 'project-underground',
    slug: 'dream-big',
    type: 'project',
    title: 'Dream Big',
    year: '2026',
    discipline: 'Interactive Film',
    liveUrl: 'https://feelgoodstudio-basketball.vercel.app/',
    accentColor: '#FF5A36',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/dream-big-500.webp',
    imageAvifSrcSet: '/emblems/dream-big-320.avif 320w, /emblems/dream-big-500.avif 500w',
    imageWebpSrcSet: '/emblems/dream-big-320.webp 320w, /emblems/dream-big-500.webp 500w',
    imageAlt: 'Official leather basketball representing the Dream Big experience',
    imageSizeClass: 'w-[66%] h-[66%]',
    techRoles: [
      { label: 'SCROLL CANVAS', icon: 'flame' },
      { label: 'PRODUCT DROP UI', icon: 'bag' },
      { label: 'MOTION DIRECTION', icon: 'zap' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Art Direction', icon: 'sparkles' },
      { label: 'HERO 1 EDITION', subtitle: 'Pre-Order', icon: 'award' },
    ],
    directorsNotes: {
      brief:
        'Stage the Hero 1 basketball sneaker launch as a visceral scroll-driven reveal leading directly into a limited-edition pre-order reservation.',
      craft:
        'Frame-accurate scroll canvas choreography shifting from a rain-slicked Chicago dusk court through the NitroFire ember eruption into a clean size-picker modal.',
      direction:
        'Build kinetic tension with restrained camera timing—let the spark glow and wet asphalt reflections hold the screen before surfacing commerce.',
      outcome:
        'A high-energy launch experience proving theatrical storytelling and focused conversion UI can occupy the exact same frame.',
    },
    slides: [
      {
        src: '/projects/basketball/1.webp',
        alt: 'Dream Big Hero 1 hero view on a rain-slicked Chicago skyline streetball court at dusk',
        caption: 'Hero — Elevate Your Flight',
      },
      {
        src: '/projects/basketball/2.webp',
        alt: 'Dream Big scroll sequence transitioning to the glowing NitroFire basketball shoe in embers',
        caption: 'Scroll Sequence — NitroFire Emergence',
      },
      {
        src: '/projects/basketball/3.webp',
        alt: 'Dream Big peak flame eruption showcasing the Hero 1 sneaker surrounded by sparks and debris',
        caption: 'Flame Series — Full NitroFire Reveal',
      },
      {
        src: '/projects/basketball/4.webp',
        alt: 'Dream Big limited edition pre-order reservation modal with size grid and pricing',
        caption: 'Limited Drop — Pre-Order Reservation',
      },
    ],
  },
  {
    id: 'letter-l',
    type: 'letter',
    letter: 'L',
    hoverLabel: 'About',
  },

  // =========================================================================
  // Page 2 — Row 3 (GOOD top)
  // =========================================================================
  {
    id: 'project-bathys',
    slug: 'bathys',
    type: 'project',
    title: 'Bathys',
    year: '2026',
    discipline: '3D Worlds',
    liveUrl: 'https://feelgoodstudio-bathys.vercel.app/',
    accentColor: '#2EE6C5',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/bathys-250.webp',
    imageAvifSrcSet: '/emblems/bathys-250.avif 250w',
    imageWebpSrcSet: '/emblems/bathys-250.webp 250w',
    imageAlt: '3D blue deep-sea exploration submersible for Bathys',
    imageSizeClass: 'w-[76%] h-[76%]',
    slideFormat: 'ultrawide',
    techRoles: [
      { label: 'THREE.JS / WEBGL', icon: 'box' },
      { label: 'CUSTOM CAUSTICS', icon: 'waves' },
      { label: 'WEBAUDIO SONAR', icon: 'volume' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: '3D Direction', icon: 'compass' },
      { label: 'MK-IV ABYSSAL', subtitle: 'Submersible', icon: 'anchor' },
    ],
    directorsNotes: {
      brief:
        'Evoke the stillness and mechanical wonder of abyssal exploration through an interactive submersible showcase with real cockpit immersion.',
      craft:
        'Three.js / WebGL scenes featuring custom volumetric light beams, animated underwater caustics, and procedural WebAudio sonar telemetry.',
      direction:
        'Embrace deep pelagic silence—turquoise instrument accents, slow hull drift, and wide cinematic framing through the 180-degree acrylic dome.',
      outcome:
        'An atmospheric browser expedition that moves gracefully from engineering cutaway to first-person shipwreck discovery.',
    },
    slides: [
      {
        src: '/projects/bathys/1.webp',
        alt: 'Bathys Mk-IV Abyssal deep-sea submersible hero scene with glowing floodlight beam',
        caption: 'I Vessel — Piloted Deep-Sea Craft',
      },
      {
        src: '/projects/bathys/2.webp',
        alt: 'Bathys 180-degree optical acrylic bow viewport revealing the illuminated flight deck',
        caption: 'II Viewport — 180° Optical Acrylic Dome',
      },
      {
        src: '/projects/bathys/3.webp',
        alt: 'Bathys dual-deck composite hull side profile cruising over abyssal terrain',
        caption: 'III Hull — Dual-Deck Composite Architecture',
      },
      {
        src: '/projects/bathys/4.webp',
        alt: 'Bathys deep-sea dive mode piloting toward a sunken shipwreck and marine life',
        caption: 'IV Dive — Shipwreck Exploration',
      },
      {
        src: '/projects/bathys/5.webp',
        alt: 'Bathys first-person cockpit view with sonar radar, gauges, and deep-sea fish',
        caption: 'IV Dive — Cockpit Sonar Telemetry',
      },
    ],
  },
  {
    id: 'letter-g',
    type: 'letter',
    letter: 'G',
    hoverLabel: 'About',
  },
  {
    id: 'project-mind2canvas',
    slug: 'mind2canvas',
    type: 'project',
    title: 'Mind2Canvas',
    year: '2026',
    discipline: 'Editorial',
    liveUrl: 'https://mind2canvas.framer.website/',
    accentColor: '#FF75B5',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/mind2canvas-374.webp',
    imageAvifSrcSet: '/emblems/mind2canvas-374.avif 374w',
    imageWebpSrcSet: '/emblems/mind2canvas-374.webp 374w',
    imageAlt: 'Mind2Canvas monogram mark',
    imageSizeClass: 'w-[54%] h-[54%]',
    slideFormat: 'standard',
    techRoles: [
      { label: 'FRAMER MOTION', icon: 'sparkles' },
      { label: 'AI CURATION', icon: 'palette' },
      { label: 'EDITORIAL GRID', icon: 'layout' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Design', icon: 'pen' },
      { label: 'MIND2CANVAS', subtitle: 'Art Collective', icon: 'image' },
    ],
    directorsNotes: {
      brief:
        'Give an AI art collective a crisp, gallery-minded storefront that frames generated works with the taste and pacing of an independent print publication.',
      craft:
        'Editorial grid system with Framer Motion choreography, curated collection pathways, platform guides, and an inquiry flow tuned for commissions.',
      direction:
        'Let saturated artwork pop against stark white breathing room and restrained pink accents—never letting interface chrome compete with the canvas.',
      outcome:
        'A cohesive digital flagship that elevates generative illustration into intentional visual storytelling.',
    },
    slides: [
      {
        src: '/projects/mind2canvas/1.webp',
        alt: 'Mind2Canvas hero page with graphite pencil sketch collage and editorial typography',
        caption: 'Home — Turning Words into Worlds',
        format: 'ultrawide',
      },
      {
        src: '/projects/mind2canvas/2.webp',
        alt: 'Mind2Canvas Collections subpage hero featuring dragon and flag artwork',
        caption: 'Collections — Curated Visual Series',
        format: 'ultrawide',
      },
      {
        src: '/projects/mind2canvas/3.webp',
        alt: 'Mind2Canvas How it works page with bold split orange and blue portrait artwork',
        caption: 'How It Works — AI Generation Process',
        format: 'ultrawide',
      },
      {
        src: '/projects/mind2canvas/4.webp',
        alt: 'Mind2Canvas showcase strip of AI generation platforms alongside Frequently Asked Questions',
        caption: 'Platforms — Curated AI Tools & FAQ',
      },
      {
        src: '/projects/mind2canvas/5.webp',
        alt: 'Mind2Canvas dark Get In Touch page with rainbow feather eye artwork and contact form',
        caption: 'Contact — Get In Touch',
      },
    ],
  },
  {
    id: 'letter-o-1',
    type: 'letter',
    letter: 'O',
    hoverLabel: 'About',
  },
  {
    id: 'project-3d-architecture',
    slug: '3d-architecture',
    type: 'project',
    title: '3D Architecture',
    year: '2026',
    discipline: 'Editorial',
    liveUrl: 'https://feelgoodstudio-3darchitecture.vercel.app/',
    accentColor: '#F5C451',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/3d-architecture-170.webp',
    imageAvifSrcSet: '/emblems/3d-architecture-170.avif 170w',
    imageWebpSrcSet: '/emblems/3d-architecture-170.webp 170w',
    imageAlt: '3D archival model of the Eiffel Tower for 3D Architecture',
    imageSizeClass: 'w-[72%] h-[72%]',
    slideFormat: 'hd',
    techRoles: [
      { label: 'THREE.JS / 3D', icon: 'box' },
      { label: 'ARCHIVAL SCENES', icon: 'landmark' },
      { label: 'LIGHT & VR MODES', icon: 'sun' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Exhibition', icon: 'building' },
      { label: 'WORLD WONDERS', subtitle: 'Interactive', icon: 'compass' },
    ],
    directorsNotes: {
      brief:
        'Curate an interactive architectural exhibition spotlighting landmark engineering feats—from the 1889 Eiffel Tower to the Empire State Building and Burj Khalifa.',
      craft:
        'Three.js archival scenes with construction timeline scrubbers, annotated structural hotspots, day/night light controls, and VR inspection modes.',
      direction:
        'Treat every tower like a warm gold-accented monograph plate, balancing macro skyline presence with close-up riveted ironwork study.',
      outcome:
        'An educational exhibition experience that makes iconic structural history tangible across desktop and headset browsers.',
    },
    slides: [
      {
        src: '/projects/3d-architecture/1.webp',
        alt: '3D Architecture exhibition of the Eiffel Tower 1889 overlooking Champ-de-Mars',
        caption: 'Paris 1889 — The 300-Meter Tower',
      },
      {
        src: '/projects/3d-architecture/2.webp',
        alt: 'Close-up archival ironwork inspection of the Eiffel Tower with timeline scrubber',
        caption: 'Close-Up — Riveted Ironwork Study',
      },
      {
        src: '/projects/3d-architecture/3.webp',
        alt: 'Interactive Eiffel Tower hotspot highlighting the Frieze of 72 French Scientists',
        caption: 'Hotspot — Frieze of 72 Scientists',
      },
      {
        src: '/projects/3d-architecture/4.webp',
        alt: '3D Architecture exhibition view of Burj Khalifa 2010 buttressed core skyscraper',
        caption: 'Dubai 2010 — Burj Khalifa',
      },
      {
        src: '/projects/3d-architecture/5.webp',
        alt: '3D Architecture exhibition view of the Empire State Building 1931 skyline',
        caption: 'New York 1931 — Empire State Building',
      },
    ],
  },

  // =========================================================================
  // Page 2 — Row 4 (GOOD bottom)
  // =========================================================================
  {
    id: 'letter-o-2',
    type: 'letter',
    letter: 'O',
    hoverLabel: 'About',
  },
  {
    id: 'project-lifestats',
    slug: 'lifestats',
    type: 'project',
    title: 'Lifestats',
    year: '2026',
    discipline: 'Product Apps',
    liveUrl: 'https://feelgoodstudio-lifestats.vercel.app/',
    accentColor: '#7112fd',
    accentTextColor: '#FFFFFF',
    imageSrc: '/emblems/lifestats-640.webp',
    imageAvifSrcSet: '/emblems/lifestats-320.avif 320w, /emblems/lifestats-640.avif 640w',
    imageWebpSrcSet: '/emblems/lifestats-320.webp 320w, /emblems/lifestats-640.webp 640w',
    imageAlt: 'Lifestats app icon with bold serif L',
    imageSizeClass: 'w-[84%] h-[84%]',
    slideFormat: 'ultrawide',
    techRoles: [
      { label: 'NEXT.JS / REACT', icon: 'cpu' },
      { label: 'HEALTH & SLEEP UI', icon: 'activity' },
      { label: 'FIREBASE SYNC', icon: 'zap' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Product App', icon: 'smartphone' },
      { label: 'LIFESTATS', subtitle: 'Wellness Suite', icon: 'heart' },
    ],
    directorsNotes: {
      brief:
        'Unify daily activity, hydration, mood Sanctuary check-ins, and sleep analysis inside one calm, motivating wellness suite.',
      craft:
        'Next.js and React architecture backed by Firebase sync, modular preference toggles, milestone XP tracking, and dark-mode data visualizations.',
      direction:
        'Pair deep obsidian cards with crisp green-to-violet signal accents so personal metrics feel encouraging and calm rather than clinical.',
      outcome:
        'A cohesive daily companion turning fragmented health logs into a clear, customizable rhythm.',
    },
    slides: [
      {
        src: '/projects/lifestats/1.webp',
        alt: 'Lifestats multi-screen mobile showcase featuring Landing, Sign-In, Dashboard, Challenges, Sanctuary, and Navigation views',
        caption: 'Showcase — Track Your Life, The Easy Way',
        format: 'hd',
      },
      {
        src: '/projects/lifestats/2.webp',
        alt: 'Lifestats dark-mode wellness dashboard with Smart Insight card, weekly steps chart, Sanctuary check-in, and daily metrics',
        caption: 'Dashboard — Daily Metrics & Sanctuary',
      },
      {
        src: '/projects/lifestats/3.webp',
        alt: 'Lifestats Activity history view displaying date range filters and daily steps, calories, water, distance, and active time logs',
        caption: 'History — Activity & Hydration Log',
      },
      {
        src: '/projects/lifestats/4.webp',
        alt: 'Lifestats Sleep Analysis view with sleep score ring, time asleep, heart rate, and sleep stage breakdown',
        caption: 'Sleep Analysis — Score & Sleep Stages',
      },
      {
        src: '/projects/lifestats/5.webp',
        alt: 'Lifestats Milestones and Challenges tracker showing Hydration Hero, Marathon Month, and step progress bars',
        caption: 'Milestones — Challenges & Goal Progress',
      },
    ],
  },
  {
    id: 'project-aura-stylist',
    slug: 'aura-stylist',
    type: 'project',
    title: 'Aura Stylist',
    year: '2026',
    discipline: 'Product Apps',
    liveUrl: 'https://feelgoodstudio-aura-stylist.vercel.app/',
    accentColor: '#84B6FF',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/aura-stylist-640.webp',
    imageAvifSrcSet: '/emblems/aura-stylist-320.avif 320w, /emblems/aura-stylist-640.avif 640w',
    imageWebpSrcSet: '/emblems/aura-stylist-320.webp 320w, /emblems/aura-stylist-640.webp 640w',
    imageAlt: 'Aura Stylist hanger and celestial rings emblem',
    imageSizeClass: 'w-[56%] h-[56%]',
    slideFormat: 'standard',
    techRoles: [
      { label: 'GEMINI AI STYLIST', icon: 'sparkles' },
      { label: 'CIELAB COLOR ENGINE', icon: 'palette' },
      { label: 'OFFLINE-FIRST PWA', icon: 'smartphone' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Product & AI', icon: 'pen' },
      { label: 'AURA ATELIER', subtitle: 'Wardrobe App', icon: 'shirt' },
    ],
    directorsNotes: {
      brief:
        'Design a personal wardrobe atelier that feels like flipping through a fashion lookbook while running smart, instant color pairing offline.',
      craft:
        'Offline-first PWA combining a custom CIELAB chromatic harmony engine, virtual closet wear-count tracking, capsule planner, and Gemini AI styling.',
      direction:
        'Balance refined serif editorial typography and airy ivory garment cards with soft sky-blue studio accents that keep colors true to life.',
      outcome:
        'A tactile wardrobe tool spanning 36+ cataloged pieces, instant mix-and-match outfits, and single-piece AI personal shopping.',
    },
    slides: [
      {
        src: '/projects/aura-stylist/1.webp',
        alt: 'Aura Stylist multi-screen mobile showcase featuring Lookbook, Wardrobe Schedule, Closet, Garment Record, and Style & Shop views',
        caption: 'Showcase — Mobile Atelier & AI Wardrobe',
        format: 'hd',
      },
      {
        src: '/projects/aura-stylist/2.webp',
        alt: 'Aura Stylist Capsule Studio mix-and-match silhouette rack with chromatic harmony panel and swatch palette',
        caption: 'Studio — Mix-and-Match Silhouette Rack',
      },
      {
        src: '/projects/aura-stylist/3.webp',
        alt: 'Aura Stylist Virtual Wardrobe Closet showing 36 cataloged garments with color sampling and wear counts',
        caption: 'Closet — Virtual Wardrobe Inventory',
      },
      {
        src: '/projects/aura-stylist/4.webp',
        alt: 'Aura Stylist Editorial Lookbook and Planner with curated five-piece capsule ensembles',
        caption: 'Lookbook — Editorial Capsule Planner',
      },
      {
        src: '/projects/aura-stylist/5.webp',
        alt: 'Aura Stylist Style and Shop AI personal shopper building looks around a single wardrobe piece',
        caption: 'Style & Shop — AI Personal Shopper',
      },
    ],
  },
  {
    id: 'project-lunara',
    slug: 'lunara',
    type: 'project',
    title: 'Lunara',
    year: '2026',
    discipline: 'Product Apps',
    liveUrl: 'https://feelgoodstudio-lunara.vercel.app/',
    accentColor: '#E879F9',
    accentTextColor: '#0F1116',
    imageSrc: '/emblems/lunara-250.webp',
    imageAvifSrcSet: '/emblems/lunara-250.avif 250w',
    imageWebpSrcSet: '/emblems/lunara-250.webp 250w',
    imageAlt: 'Lunara crescent moon and stars app icon',
    imageSizeClass: 'w-[56%] h-[56%]',
    slideFormat: 'widescreen',
    techRoles: [
      { label: 'REACT NATIVE / EXPO', icon: 'smartphone' },
      { label: 'AI SLEEP COACH', icon: 'sparkles' },
      { label: 'SLEEP SOUNDSCAPES', icon: 'volume' },
    ],
    credits: [
      { label: 'FEELGOOD STUDIO', subtitle: 'Mobile & Web', icon: 'sparkles' },
      { label: 'LUNARA SLEEP', subtitle: 'Bedtime App', icon: 'moon' },
    ],
    directorsNotes: {
      brief:
        'Craft a peaceful bedtime ritual app that helps people wind down gently without harsh screens, noisy charts, or rigid productivity guilt.',
      craft:
        'React Native and Expo cross-platform build with an interactive circular bedtime dial, streak routine checklist, Luna AI insights, and layered ambient soundscapes.',
      direction:
        'Soft twilight plum gradients and luminous lavender highlights keep late-night interactions restful and legible in dark bedrooms.',
      outcome:
        'An approachable sleep companion uniting scheduling, coaching, and audio atmosphere inside one serene mobile-and-web rhythm.',
    },
    slides: [
      {
        src: '/projects/lunara/1.webp',
        alt: 'Lunara multi-screen mobile showcase featuring Profile, Sleep Sounds, Sleep Time dial, Insights, and Wind Down views',
        caption: 'Showcase — Restful Nights & AI Sleep Coach',
        format: 'hd',
      },
      {
        src: '/projects/lunara/2.webp',
        alt: 'Lunara Sleep Time screen with interactive bedtime and wake-up dial and smart wake reminder controls',
        caption: 'Sleep Time — Interactive Bedtime Dial',
      },
      {
        src: '/projects/lunara/3.webp',
        alt: 'Lunara Wind Down screen with nightly routine checklist and streak progress ring',
        caption: 'Wind Down — Nightly Routine Checklist',
      },
      {
        src: '/projects/lunara/4.webp',
        alt: 'Lunara Sleep sounds screen with ambient soundscape cards and playback timer controls',
        caption: 'Sleep Sounds — Ambient Soundscapes',
      },
      {
        src: '/projects/lunara/5.webp',
        alt: 'Lunara Profile screen showing sleep goals, target bedtime, wake-up time, and reminders',
        caption: 'Profile — Sleep Goals & Reminders',
      },
    ],
  },
  {
    id: 'letter-d',
    type: 'letter',
    letter: 'D',
    hoverLabel: 'About',
  },
]

export const PROJECT_TILES: ProjectTileItem[] = GRID_TILES.filter(
  (tile): tile is ProjectTileItem => tile.type === 'project',
)
