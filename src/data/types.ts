import { PROJECT_DISCIPLINES, type ProjectDiscipline } from './projectMeta'

export { PROJECT_DISCIPLINES, type ProjectDiscipline }

export interface AboutDrawerContent {
  id: string
  eyebrow: string
  headline: string
  paragraphs: string[]
}

export const PROJECT_ROLE_ICONS = [
  'box',
  'sparkles',
  'volume',
  'compass',
  'landmark',
  'cpu',
  'gauge',
  'activity',
  'pen',
  'plane',
  'layers',
  'book',
  'sun',
  'film',
  'crosshair',
  'building',
  'flame',
  'bag',
  'zap',
  'award',
  'globe',
  'cloud',
  'waves',
  'anchor',
  'palette',
  'layout',
  'image',
  'smartphone',
  'heart',
  'shirt',
  'moon',
  'shield',
] as const

export type ProjectRoleIcon = (typeof PROJECT_ROLE_ICONS)[number]

export interface ProjectRoleItem {
  label: string
  subtitle?: string
  icon: ProjectRoleIcon
  href?: string
}

export const SLIDE_FORMATS = ['standard', 'hd', 'classic', 'widescreen', 'ultrawide'] as const

export type SlideFormat = (typeof SLIDE_FORMATS)[number]

export interface ProjectVideoSource {
  src: string
  type: string
}

export interface ProjectSlide {
  src: string
  alt: string
  caption: string
  kind?: 'image' | 'video'
  poster?: string
  format?: SlideFormat
  sources?: ProjectVideoSource[]
}

export interface ProjectDirectorsNotes {
  brief: string
  craft: string
  direction: string
  outcome: string
}

export interface LetterTileItem {
  id: string
  type: 'letter'
  letter: string
  hoverLabel: string
}

export interface ProjectTileItem {
  id: string
  slug: string
  type: 'project'
  title: string
  year: string
  discipline: ProjectDiscipline
  liveUrl: string
  accentColor: string
  accentTextColor: string
  imageSrc: string
  imageAvifSrcSet: string
  imageWebpSrcSet: string
  imageSizes?: string
  imageAlt: string
  imageSizeClass: string
  slideFormat?: SlideFormat
  techRoles: ProjectRoleItem[]
  credits: ProjectRoleItem[]
  directorsNotes: ProjectDirectorsNotes
  slides: ProjectSlide[]
}

export interface PlaceholderTileItem {
  id: string
  type: 'placeholder'
  label: string
}

export type GridTileItem = LetterTileItem | ProjectTileItem | PlaceholderTileItem

export interface StudioFooterLink {
  id: string
  label: string
  href: string
  icon: 'email' | 'youtube' | 'x' | 'tiktok'
  external?: boolean
}
