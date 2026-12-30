export type ProjectDiscipline =
  | '3D Worlds'
  | 'Interactive Film'
  | 'Product Apps'
  | 'Editorial'

export const PROJECT_DISCIPLINES: readonly ProjectDiscipline[] = [
  '3D Worlds',
  'Interactive Film',
  'Product Apps',
  'Editorial',
] as const

export interface ProjectMetaRecord {
  id: string
  slug: string
  title: string
  year: string
  discipline: ProjectDiscipline
  accentColor: string
  accentTextColor: string
  tagline: string
  ogEmblemPath: string
  liveUrl: string
}

export const PROJECT_META: readonly ProjectMetaRecord[] = [
  {
    id: 'project-colosseum',
    slug: 'lost-empires',
    title: 'Lost Empires',
    year: '2026',
    discipline: '3D Worlds',
    accentColor: '#aa8661',
    accentTextColor: '#0F1116',
    tagline:
      'An interactive 3D archive resurrecting Egypt, Persia, Rome, and Greece with GPU sand particles and spatial audio.',
    ogEmblemPath: '/og-emblems/lost-empires.png',
    liveUrl: 'https://feelgoodstudio-lostempires.vercel.app/',
  },
  {
    id: 'project-f16',
    slug: 'falcon-f16',
    title: 'Falcon F-16',
    year: '2026',
    discipline: 'Interactive Film',
    accentColor: '#6b6e73',
    accentTextColor: '#FFFFFF',
    tagline:
      'A cinematic aerospace showcase blending a Three.js airframe study with flight-envelope telemetry and tactical history.',
    ogEmblemPath: '/og-emblems/falcon-f16.png',
    liveUrl: 'https://feelgoodstudio-f16.vercel.app/',
  },
  {
    id: 'project-feelgood-mark',
    slug: 'feelgood',
    title: 'FeelGood',
    year: '2026',
    discipline: 'Interactive Film',
    accentColor: '#ffee44',
    accentTextColor: '#0F1116',
    tagline:
      'A five-chapter spatial storytelling flagship tracing how intuition evolves into tactile digital architecture.',
    ogEmblemPath: '/og-emblems/feelgood.png',
    liveUrl: 'https://feelgoodstudio-storytelling.vercel.app/',
  },
  {
    id: 'project-forma',
    slug: 'forma',
    title: 'Forma',
    year: '2026',
    discipline: '3D Worlds',
    accentColor: '#4CE0FF',
    accentTextColor: '#0F1116',
    tagline:
      'An architectural 3D monograph dissecting a winter pavilion through material scanlines, blueprints, and reflective light.',
    ogEmblemPath: '/og-emblems/forma.png',
    liveUrl: 'https://feelgoodstudio-forma.vercel.app/',
  },
  {
    id: 'project-immersive',
    slug: 'immersive-world',
    title: 'Immersive World',
    year: '2026',
    discipline: '3D Worlds',
    accentColor: '#FFB07C',
    accentTextColor: '#0F1116',
    tagline:
      'A playable Three.js portfolio universe where visitors hoverboard through blossom courtyards into an exhibition hall.',
    ogEmblemPath: '/og-emblems/immersive-world.png',
    liveUrl: 'https://feelgoodstudio-portfolio.vercel.app/',
  },
  {
    id: 'project-underground',
    slug: 'dream-big',
    title: 'Dream Big',
    year: '2026',
    discipline: 'Interactive Film',
    accentColor: '#FF5A36',
    accentTextColor: '#0F1116',
    tagline:
      'A scroll-choreographed sneaker drop igniting a dusk Chicago streetball court into the limited Hero 1 reveal.',
    ogEmblemPath: '/og-emblems/dream-big.png',
    liveUrl: 'https://feelgoodstudio-basketball.vercel.app/',
  },
  {
    id: 'project-bathys',
    slug: 'bathys',
    title: 'Bathys',
    year: '2026',
    discipline: '3D Worlds',
    accentColor: '#2EE6C5',
    accentTextColor: '#0F1116',
    tagline:
      'A deep-sea WebGL expedition piloting the Mk-IV Abyssal submersible with custom caustics and WebAudio sonar.',
    ogEmblemPath: '/og-emblems/bathys.png',
    liveUrl: 'https://feelgoodstudio-bathys.vercel.app/',
  },
  {
    id: 'project-mind2canvas',
    slug: 'mind2canvas',
    title: 'Mind2Canvas',
    year: '2026',
    discipline: 'Editorial',
    accentColor: '#FF75B5',
    accentTextColor: '#0F1116',
    tagline:
      'An editorial digital flagship curating AI-assisted visual series through restrained grids and tactile motion.',
    ogEmblemPath: '/og-emblems/mind2canvas.png',
    liveUrl: 'https://mind2canvas.framer.website/',
  },
  {
    id: 'project-3d-architecture',
    slug: '3d-architecture',
    title: '3D Architecture',
    year: '2026',
    discipline: 'Editorial',
    accentColor: '#F5C451',
    accentTextColor: '#0F1116',
    tagline:
      'An interactive archival exhibition celebrating iconic towers with timeline scrubbers, hotspots, and lighting modes.',
    ogEmblemPath: '/og-emblems/3d-architecture.png',
    liveUrl: 'https://feelgoodstudio-3darchitecture.vercel.app/',
  },
  {
    id: 'project-lifestats',
    slug: 'lifestats',
    title: 'Lifestats',
    year: '2026',
    discipline: 'Product Apps',
    accentColor: '#7112fd',
    accentTextColor: '#FFFFFF',
    tagline:
      'A modular personal wellness suite uniting daily telemetry, sleep analysis, challenges, and Firebase sync.',
    ogEmblemPath: '/og-emblems/lifestats.png',
    liveUrl: 'https://feelgoodstudio-lifestats.vercel.app/',
  },
  {
    id: 'project-aura-stylist',
    slug: 'aura-stylist',
    title: 'Aura Stylist',
    year: '2026',
    discipline: 'Product Apps',
    accentColor: '#84B6FF',
    accentTextColor: '#0F1116',
    tagline:
      'An offline-first AI wardrobe atelier combining CIELAB color harmony, lookbook planning, and Gemini styling.',
    ogEmblemPath: '/og-emblems/aura-stylist.png',
    liveUrl: 'https://feelgoodstudio-aura-stylist.vercel.app/',
  },
  {
    id: 'project-lunara',
    slug: 'lunara',
    title: 'Lunara',
    year: '2026',
    discipline: 'Product Apps',
    accentColor: '#E879F9',
    accentTextColor: '#0F1116',
    tagline:
      'A serene sleep companion pairing an interactive bedtime dial, nightly wind-down rituals, and ambient soundscapes.',
    ogEmblemPath: '/og-emblems/lunara.png',
    liveUrl: 'https://feelgoodstudio-lunara.vercel.app/',
  },
] as const

export const PROJECT_META_BY_SLUG: Record<string, ProjectMetaRecord> = Object.fromEntries(
  PROJECT_META.map((item) => [item.slug, item]),
)
