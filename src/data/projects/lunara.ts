import type { ProjectTileItem } from '../types'

export const lunaraProject: ProjectTileItem = {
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
}
