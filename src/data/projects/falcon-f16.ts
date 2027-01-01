import type { ProjectTileItem } from '../types'

export const falconF16Project: ProjectTileItem = {
  id: 'project-f16',
  slug: 'falcon-f16',
  type: 'project',
  title: 'Falcon F-16',
  year: '2026',
  discipline: 'Interactive Film',
  liveUrl: 'https://feelgoodstudio-f16.vercel.app/',
  accentColor: '#6b6e73',
  accentTextColor: '#FFFFFF',
  imageSrc: '/emblems/falcon-f16-640.webp',
  imageAvifSrcSet: '/emblems/falcon-f16-320.avif 320w, /emblems/falcon-f16-640.avif 640w',
  imageWebpSrcSet: '/emblems/falcon-f16-320.webp 320w, /emblems/falcon-f16-640.webp 640w',
  imageAlt: 'F-16 Fighting Falcon aircraft model',
  imageSizeClass: 'w-[88%] h-[88%]',
  slideFormat: 'hd',
  techRoles: [
    { label: 'REACT / THREE.JS', icon: 'cpu' },
    { label: 'FLIGHT PHYSICS HUD', icon: 'gauge' },
    { label: 'INTERACTIVE CHARTS', icon: 'activity' },
  ],
  credits: [
    { label: 'FEELGOOD STUDIO', subtitle: 'Design & Dev', icon: 'pen' },
    { label: 'AEROSPACE STUDY', subtitle: '3D Showcase', icon: 'plane' },
  ],
  directorsNotes: {
    brief:
      'Turn five decades of F-16 engineering heritage into a taut, tactile web dossier balancing dramatic aviation cinematography with real flight-envelope clarity.',
    craft:
      'React and Three.js paired with crisp telemetry HUD overlays, an interactive corner-speed simulator, a playable desert canyon flight course, a 3D variant configurator, and a 1080p60 Awwwards showcase reel streamed from Vercel Blob.',
    direction:
      'Use storm-cloud slate and sunset vapor-cone contrast with disciplined monospace readouts so dense aerospace metrics read effortlessly at a glance.',
    outcome:
      'An approachable interactive monograph where enthusiasts can move seamlessly from operational history into performance physics and live canyon flight without leaving the page.',
  },
  slides: [
    {
      src: 'https://zbkqphhmnjnwj1vb.public.blob.vercel-storage.com/projects/f16/reel.mp4',
      sources: [
        {
          src: 'https://zbkqphhmnjnwj1vb.public.blob.vercel-storage.com/projects/f16/reel.mp4',
          type: 'video/mp4',
        },
      ],
      poster: '/projects/f16/reel-poster.webp',
      kind: 'video',
      format: 'hd',
      alt: 'Falcon F-16 1080p60 Awwwards showcase reel preview',
      caption: 'Showcase Reel — Falcon F-16 (Awwwards)',
    },
    {
      src: '/projects/f16/1.webp',
      format: 'hd',
      alt: 'Falcon F-16 hero screen with 3D aircraft in dark storm clouds and Master of the Unseen Sky headline',
      caption: '00 Hero — Master of the Unseen Sky',
    },
    {
      src: '/projects/f16/2.webp',
      format: 'hd',
      alt: 'Close-up 3D study of the F-16 golden tinted frameless bubble canopy with cockpit chapter copy',
      caption: '01 Canopy Study — A Frameless Bubble',
    },
    {
      src: '/projects/f16/3.webp',
      format: 'hd',
      alt: 'Falcon F-16 supersonic performance chapter with Mach 2.05 bow shock cone and F110 afterburner callouts',
      caption: '02 Performance — Supersonic Bow Shock',
    },
    {
      src: '/projects/f16/4.webp',
      format: 'hd',
      alt: 'Falcon F-16 turn performance chapter with 9g banking jet and interactive turn rate versus airspeed telemetry chart',
      caption: '03 Turn Performance — Corner Speed Simulator',
    },
    {
      src: '/projects/f16/5.webp',
      format: 'hd',
      alt: 'Falcon F-16 interactive flight mode chase camera trailing the jet through desert canyon course gates',
      caption: '04 Flight Mode — Desert Canyon Course (Chase Cam)',
    },
    {
      src: '/projects/f16/6.webp',
      format: 'hd',
      alt: 'Falcon F-16 interactive flight mode cockpit view with green HUD pitch ladder over desert canyon sunset',
      caption: '04 Flight Mode — Interactive Cockpit HUD',
    },
    {
      src: '/projects/f16/7.webp',
      format: 'hd',
      alt: 'Falcon F-16 3D variant configurator showcasing the Block 60 Desert Falcon with interactive stores and lighting controls',
      caption: '05 Variants — One Airframe, Five Decades',
    },
    {
      src: '/projects/f16/8.webp',
      format: 'hd',
      alt: 'Falcon F-16 finale screen with oversized serif FALCON typography behind the aircraft silhouette and Sortie Complete header',
      caption: 'Sortie Complete — Return to Base',
    },
  ],
}
