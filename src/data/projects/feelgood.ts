import type { ProjectTileItem } from '../types'

export const feelgoodProject: ProjectTileItem = {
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
}
