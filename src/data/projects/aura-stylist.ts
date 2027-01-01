import type { ProjectTileItem } from '../types'

export const auraStylistProject: ProjectTileItem = {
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
}
