import type { ProjectTileItem } from '../types'

export const lostEmpiresProject: ProjectTileItem = {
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
}
