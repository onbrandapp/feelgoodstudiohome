import type { ProjectTileItem } from '../types'

export const formaProject: ProjectTileItem = {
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
}
