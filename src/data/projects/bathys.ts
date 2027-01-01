import type { ProjectTileItem } from '../types'

export const bathysProject: ProjectTileItem = {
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
}
