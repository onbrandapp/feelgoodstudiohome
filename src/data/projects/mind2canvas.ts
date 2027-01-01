import type { ProjectTileItem } from '../types'

export const mind2canvasProject: ProjectTileItem = {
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
}
