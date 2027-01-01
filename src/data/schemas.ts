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

export const JournalMetricCalloutSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(2),
  citation: z.string().min(4),
  tone: z.enum(['crimson', 'gold', 'blue', 'ink']),
})

export const JournalTocEntrySchema = z.object({
  section: z.string().min(1),
  title: z.string().min(2),
  page: z.number().int().positive(),
})

export const JournalPageSchema = z.object({
  pageNumber: z.number().int().positive(),
  section: z.string().min(1),
  title: z.string().min(2),
  summary: z.string().min(10),
  imageSrc: z.string().startsWith('/magazine/'),
  alt: z.string().min(5),
})

export const JournalIssueSchema = z
  .object({
    id: z.string().regex(/^journal-[a-z0-9-]+$/),
    slug: z.string().regex(SLUG_REGEX),
    issueNumber: z.number().int().positive(),
    editionLabel: z.string().min(1),
    publishedDate: z.string().min(4),
    cadence: z.string().min(2),
    title: z.string().min(2),
    subtitle: z.string().min(4),
    themes: z.array(z.string().min(1)).min(1),
    pageCount: z.number().int().positive(),
    readingTime: z.string().min(2),
    trimSize: z.string().min(2),
    accentColor: z.string().regex(HEX_COLOR_REGEX),
    secondaryAccentColor: z.string().regex(HEX_COLOR_REGEX),
    pdfUrl: z.string().min(1),
    pdfFileName: z.string().endsWith('.pdf'),
    coverImageSrc: z.string().startsWith('/magazine/'),
    coverImageAlt: z.string().min(5),
    executiveThesis: z.string().min(40),
    pullQuote: z.object({
      text: z.string().min(10),
      attribution: z.string().min(2),
    }),
    editorialNote: z.string().min(10),
    highlights: z.array(JournalMetricCalloutSchema).min(1),
    tableOfContents: z.array(JournalTocEntrySchema).min(1),
    pages: z.array(JournalPageSchema).min(1),
  })
  .superRefine((issue, ctx) => {
    if (issue.pages.length !== issue.pageCount) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['pages'],
        message: `pages.length (${issue.pages.length}) must match pageCount (${issue.pageCount})`,
      })
    }
  })

export const UpcomingJournalIssueSchema = z.object({
  issueNumber: z.number().int().positive(),
  editionLabel: z.string().min(1),
  isoDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'isoDate must be YYYY-MM-DD'),
  dateLabel: z.string().min(6),
  weekday: z.string().min(2),
  monthShort: z.string().length(3),
  day: z.string().regex(/^\d{2}$/),
  year: z.string().regex(YEAR_REGEX),
  topic: z.string().min(2),
  accentColor: z.string().regex(HEX_COLOR_REGEX),
})
