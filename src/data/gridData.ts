import {
  architecture3dProject,
  auraStylistProject,
  bathysProject,
  dreamBigProject,
  falconF16Project,
  feelgoodProject,
  formaProject,
  immersiveWorldProject,
  lifestatsProject,
  lostEmpiresProject,
  lunaraProject,
  mind2canvasProject,
} from './projects'
import type {
  AboutDrawerContent,
  GridTileItem,
  LetterTileItem,
  ProjectTileItem,
  StudioFooterLink,
} from './types'

export {
  PROJECT_DISCIPLINES,
  PROJECT_ROLE_ICONS,
  SLIDE_FORMATS,
  type AboutDrawerContent,
  type GridTileItem,
  type LetterTileItem,
  type PlaceholderTileItem,
  type ProjectDirectorsNotes,
  type ProjectDiscipline,
  type ProjectRoleIcon,
  type ProjectRoleItem,
  type ProjectSlide,
  type ProjectTileItem,
  type ProjectVideoSource,
  type SlideFormat,
  type StudioFooterLink,
} from './types'

export { PROJECT_BY_ID, PROJECT_BY_SLUG, PROJECT_REGISTRY } from './projects'

export const STUDIO_EMAIL = 'feelgoodstudio2026@gmail.com'

export const PLACEHOLDER_ICON_SRC = '/project-holder.svg'

export const ABOUT_DRAWER_CONTENT: AboutDrawerContent = {
  id: 'about',
  eyebrow: 'About',
  headline: 'A studio that thinks like a director.',
  paragraphs: [
    'FeelGood Studio builds interactive worlds, tactile digital products, and cinematic web experiences designed to hold attention without raising their voice. Every project begins with a single frame—what should this feel like before a visitor reads a single word?',
    'Sitting between film direction, 3D craft, and modern front-end engineering, we partner with founders and creative teams who want more than a template. We obsess over pacing, spatial clarity, lighting, and the small physical details that make a screen feel alive.',
    'From historical reconstructions and product drop environments to minimalist editorial flagships, our work turns complex stories into places people want to explore.',
  ],
}

export const STUDIO_FOOTER_LINKS: StudioFooterLink[] = [
  {
    id: 'email',
    label: 'Email FeelGood Studio',
    href: 'mailto:feelgoodstudio2026@gmail.com',
    icon: 'email',
  },
  {
    id: 'youtube',
    label: 'FeelGood Studio on YouTube',
    href: 'https://www.youtube.com/@FeelGoodStudio2026',
    icon: 'youtube',
    external: true,
  },
  {
    id: 'x',
    label: 'FeelGood Studio on X',
    href: 'https://x.com/feelgood2026',
    icon: 'x',
    external: true,
  },
  {
    id: 'tiktok',
    label: 'FeelGood Studio on TikTok',
    href: 'https://www.tiktok.com/@feelgood.studio',
    icon: 'tiktok',
    external: true,
  },
]

function makeLetterTile(id: string, letter: string): LetterTileItem {
  return {
    id,
    type: 'letter',
    letter,
    hoverLabel: 'About',
  }
}

export const GRID_TILES: GridTileItem[] = [
  // Page 1 — Row 1 (FEEL top)
  makeLetterTile('letter-f', 'F'),
  lostEmpiresProject,
  falconF16Project,
  makeLetterTile('letter-e-1', 'E'),
  feelgoodProject,

  // Page 1 — Row 2 (FEEL bottom)
  formaProject,
  makeLetterTile('letter-e-2', 'E'),
  immersiveWorldProject,
  dreamBigProject,
  makeLetterTile('letter-l', 'L'),

  // Page 2 — Row 3 (GOOD top)
  bathysProject,
  makeLetterTile('letter-g', 'G'),
  mind2canvasProject,
  makeLetterTile('letter-o-1', 'O'),
  architecture3dProject,

  // Page 2 — Row 4 (GOOD bottom)
  makeLetterTile('letter-o-2', 'O'),
  lifestatsProject,
  auraStylistProject,
  lunaraProject,
  makeLetterTile('letter-d', 'D'),
]

export const PROJECT_TILES: ProjectTileItem[] = GRID_TILES.filter(
  (tile): tile is ProjectTileItem => tile.type === 'project',
)
