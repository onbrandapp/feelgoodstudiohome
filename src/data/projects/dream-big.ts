import type { ProjectTileItem } from '../types'

export const dreamBigProject: ProjectTileItem = {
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
}
