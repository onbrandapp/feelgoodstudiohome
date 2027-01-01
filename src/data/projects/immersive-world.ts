import type { ProjectTileItem } from '../types'

export const immersiveWorldProject: ProjectTileItem = {
  id: 'project-immersive',
  slug: 'immersive-world',
  type: 'project',
  title: 'Immersive World',
  year: '2026',
  discipline: '3D Worlds',
  liveUrl: 'https://feelgoodstudio-portfolio.vercel.app/',
  accentColor: '#FFB07C',
  accentTextColor: '#0F1116',
  imageSrc: '/emblems/immersive-world-640.webp',
  imageAvifSrcSet: '/emblems/immersive-world-320.avif 320w, /emblems/immersive-world-640.avif 640w',
  imageWebpSrcSet: '/emblems/immersive-world-320.webp 320w, /emblems/immersive-world-640.webp 640w',
  imageAlt: 'Cloud Courier character on a futuristic hoverboard for Immersive World',
  imageSizeClass: 'w-[78%] h-[78%]',
  slideFormat: 'standard',
  techRoles: [
    { label: 'THREE.JS / WEBGL', icon: 'box' },
    { label: '3D WORLD ENGINE', icon: 'globe' },
    { label: 'DIRECT NAV MODE', icon: 'compass' },
  ],
  credits: [
    { label: 'FEELGOOD STUDIO', subtitle: '3D Portfolio', icon: 'sparkles' },
    { label: 'CLOUD COURIER', subtitle: 'Interactive', icon: 'cloud' },
  ],
  directorsNotes: {
    brief:
      'Reinvent the studio portfolio as a playable courtyard where visitors explore projects on a hoverboard—without stranding anyone who prefers instant navigation.',
    craft:
      'Custom Three.js / WebGL world engine linking blossom-lined plazas, an interactive Projects exhibition hall, and a Direct Mode drawer.',
    direction:
      'Pair warm peach sunlight and tactile Cloud Courier character framing with instant modals so playfulness never obscures clarity.',
    outcome:
      'Two harmonious ways to experience the studio catalog—curious exploration on desktop and frictionless direct access anywhere.',
  },
  slides: [
    {
      src: '/projects/immersive/1.webp',
      alt: 'Cloud Courier FeelGood Studio interactive 3D portfolio hero landing screen',
      caption: 'Hero — Cloud Courier World',
    },
    {
      src: '/projects/immersive/5.webp',
      alt: 'Cloud Courier 3D world view hoverboarding down the blossom-lined courtyard toward the Projects pavilion',
      caption: '3D World — Hoverboard Plaza',
      format: 'ultrawide',
    },
    {
      src: '/projects/immersive/6.webp',
      alt: 'Inside the Cloud Courier 3D Projects Gallery showcasing F-16 Falcon, Lost Empires, and app exhibits',
      caption: '3D Gallery — Interactive Exhibition Hall',
      format: 'ultrawide',
    },
    {
      src: '/projects/immersive/7.webp',
      alt: 'Interactive project exhibition modal for Lunara displayed inside the 3D gallery',
      caption: 'Exhibition — Project Case Preview',
      format: 'ultrawide',
    },
    {
      src: '/projects/immersive/2.webp',
      alt: 'Direct Navigation drawer listing destinations and projects 01 through 07',
      caption: 'Navigation — Direct Mode Drawer',
    },
    {
      src: '/projects/immersive/3.webp',
      alt: 'About FeelGood Studio modal highlighting capabilities and studio metrics',
      caption: 'About — Crafting Digital Worlds',
    },
    {
      src: '/projects/immersive/4.webp',
      alt: 'Post Office Cloud Courier Dispatch contact modal with project inquiry form',
      caption: 'Contact — Cloud Courier Post Office',
    },
  ],
}
