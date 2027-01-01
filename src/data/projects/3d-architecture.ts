import type { ProjectTileItem } from '../types'

export const architecture3dProject: ProjectTileItem = {
  id: 'project-3d-architecture',
  slug: '3d-architecture',
  type: 'project',
  title: '3D Architecture',
  year: '2026',
  discipline: 'Editorial',
  liveUrl: 'https://feelgoodstudio-3darchitecture.vercel.app/',
  accentColor: '#F5C451',
  accentTextColor: '#0F1116',
  imageSrc: '/emblems/3d-architecture-170.webp',
  imageAvifSrcSet: '/emblems/3d-architecture-170.avif 170w',
  imageWebpSrcSet: '/emblems/3d-architecture-170.webp 170w',
  imageAlt: '3D archival model of the Eiffel Tower for 3D Architecture',
  imageSizeClass: 'w-[72%] h-[72%]',
  slideFormat: 'hd',
  techRoles: [
    { label: 'THREE.JS / 3D', icon: 'box' },
    { label: 'ARCHIVAL SCENES', icon: 'landmark' },
    { label: 'LIGHT & VR MODES', icon: 'sun' },
  ],
  credits: [
    { label: 'FEELGOOD STUDIO', subtitle: 'Exhibition', icon: 'building' },
    { label: 'WORLD WONDERS', subtitle: 'Interactive', icon: 'compass' },
  ],
  directorsNotes: {
    brief:
      'Curate an interactive architectural exhibition spotlighting landmark engineering feats—from the 1889 Eiffel Tower to the Empire State Building and Burj Khalifa.',
    craft:
      'Three.js archival scenes with construction timeline scrubbers, annotated structural hotspots, day/night light controls, and VR inspection modes.',
    direction:
      'Treat every tower like a warm gold-accented monograph plate, balancing macro skyline presence with close-up riveted ironwork study.',
    outcome:
      'An educational exhibition experience that makes iconic structural history tangible across desktop and headset browsers.',
  },
  slides: [
    {
      src: '/projects/3d-architecture/1.webp',
      alt: '3D Architecture exhibition of the Eiffel Tower 1889 overlooking Champ-de-Mars',
      caption: 'Paris 1889 — The 300-Meter Tower',
    },
    {
      src: '/projects/3d-architecture/2.webp',
      alt: 'Close-up archival ironwork inspection of the Eiffel Tower with timeline scrubber',
      caption: 'Close-Up — Riveted Ironwork Study',
    },
    {
      src: '/projects/3d-architecture/3.webp',
      alt: 'Interactive Eiffel Tower hotspot highlighting the Frieze of 72 French Scientists',
      caption: 'Hotspot — Frieze of 72 Scientists',
    },
    {
      src: '/projects/3d-architecture/4.webp',
      alt: '3D Architecture exhibition view of Burj Khalifa 2010 buttressed core skyscraper',
      caption: 'Dubai 2010 — Burj Khalifa',
    },
    {
      src: '/projects/3d-architecture/5.webp',
      alt: '3D Architecture exhibition view of the Empire State Building 1931 skyline',
      caption: 'New York 1931 — Empire State Building',
    },
  ],
}
