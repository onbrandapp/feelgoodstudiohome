import type { ProjectTileItem } from '../types'

export const lifestatsProject: ProjectTileItem = {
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
}
