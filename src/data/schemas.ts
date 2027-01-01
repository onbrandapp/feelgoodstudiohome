import { z } from 'zod'
import { PROJECT_DISCIPLINES } from './projectMeta'
import { PROJECT_ROLE_ICONS, SLIDE_FORMATS } from './types'

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const YEAR_REGEX = /^\d{4}$/

export const ProjectDisciplineSchema = z.enum(
  PROJECT_DISCIPLINES as unknown as [string, ...string[]],
)

export const ProjectRoleIconSchema = z.enum(PROJECT_ROLE_ICONS)

export const SlideFormatSchema = z.enum(SLIDE_FORMATS)

export const ProjectRoleItemSchema = z.object({
  label: z.string().min(1),
  subtitle: z.string().min(1).optional(),
  icon: ProjectRoleIconSchema,
  href: z.string().url().optional(),
})

export const ProjectVideoSourceSchema = z.object({
  src: z.string().min(1),
  type: z.string().regex(/^video\/[a-z0-9.+-]+$/i, 'Must be a valid video MIME type'),
})

export const ProjectSlideSchema = z
  .object({
    src: z.string().min(1),
    alt: z.string().min(5, 'Slide alt text must be descriptive'),
    caption: z.string().min(2, 'Slide caption must be non-empty'),
    kind: z.enum(['image', 'video']).optional(),
    poster: z.string().min(1).optional(),
    format: SlideFormatSchema.optional(),
    sources: z.array(ProjectVideoSourceSchema).min(1).optional(),
  })
  .superRefine((slide, ctx) => {
    if (slide.kind === 'video' && !slide.poster) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['poster'],
        message: 'Video slides must specify a poster image for reduced-motion and initial paint',
      })
    }
  })

export const ProjectDirectorsNotesSchema = z.object({
  brief: z.string().min(20),
  craft: z.string().min(20),
  direction: z.string().min(20),
  outcome: z.string().min(20),
})

export const ProjectTileItemSchema = z.object({
  id: z.string().regex(/^project-[a-z0-9-]+$/, 'Project id must start with "project-"'),
  slug: z.string().regex(SLUG_REGEX, 'Slug must be URL-safe kebab-case'),
  type: z.literal('project'),
  title: z.string().min(1),
  year: z.string().regex(YEAR_REGEX, 'Year must be a 4-digit string'),
  discipline: ProjectDisciplineSchema,
  liveUrl: z.string().url(),
  accentColor: z.string().regex(HEX_COLOR_REGEX, 'accentColor must be a hex color'),
  accentTextColor: z.string().regex(HEX_COLOR_REGEX, 'accentTextColor must be a hex color'),
  imageSrc: z.string().startsWith('/emblems/'),
  imageAvifSrcSet: z.string().min(1),
  imageWebpSrcSet: z.string().min(1),
  imageSizes: z.string().min(1).optional(),
  imageAlt: z.string().min(5),
  imageSizeClass: z.string().min(1),
  slideFormat: SlideFormatSchema.optional(),
  techRoles: z.array(ProjectRoleItemSchema).min(1),
  credits: z.array(ProjectRoleItemSchema).min(1),
  directorsNotes: ProjectDirectorsNotesSchema,
  slides: z.array(ProjectSlideSchema).min(1),
})

export const LetterTileItemSchema = z.object({
  id: z.string().regex(/^letter-[a-z0-9-]+$/),
  type: z.literal('letter'),
  letter: z.string().length(1),
  hoverLabel: z.string().min(1),
})

export const PlaceholderTileItemSchema = z.object({
  id: z.string().min(1),
  type: z.literal('placeholder'),
  label: z.string().min(1),
})

export const GridTileItemSchema = z.discriminatedUnion('type', [
  LetterTileItemSchema,
  ProjectTileItemSchema,
  PlaceholderTileItemSchema,
])

export const ProjectMetaRecordSchema = z.object({
  id: z.string().regex(/^project-[a-z0-9-]+$/),
  slug: z.string().regex(SLUG_REGEX),
  title: z.string().min(1),
  year: z.string().regex(YEAR_REGEX),
  discipline: ProjectDisciplineSchema,
  accentColor: z.string().regex(HEX_COLOR_REGEX),
  accentTextColor: z.string().regex(HEX_COLOR_REGEX),
  tagline: z.string().min(20),
  ogEmblemPath: z.string().startsWith('/og-emblems/'),
  liveUrl: z.string().url(),
})
