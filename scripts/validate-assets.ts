import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { imageSize } from 'image-size'
import { GRID_TILES, PLACEHOLDER_ICON_SRC, PROJECT_REGISTRY } from '../src/data/gridData'
import { JOURNAL_ISSUES, UPCOMING_JOURNAL_SCHEDULE } from '../src/data/journal'
import { PROJECT_META } from '../src/data/projectMeta'
import {
  GridTileItemSchema,
  JournalIssueSchema,
  ProjectMetaRecordSchema,
  ProjectTileItemSchema,
  UpcomingJournalIssueSchema,
} from '../src/data/schemas'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')

const BYTE_BUDGETS = {
  emblem: 150 * 1024, // 150 KB
  ogEmblem: 500 * 1024, // 500 KB
  slide: 650 * 1024, // 650 KB
} as const

const MAX_DIMENSIONS = {
  emblem: 1024,
  ogEmblem: 1200,
  slide: 3840,
} as const

const errors: string[] = []
const warnings: string[] = []
const referencedPublicPaths = new Set<string>()

function isExternalUrl(value: string): boolean {
  return /^https?:\/\//i.test(value)
}

function parseSrcSetUrls(srcSet: string): string[] {
  return srcSet
    .split(',')
    .map((entry) => entry.trim().split(/\s+/)[0])
    .filter(Boolean)
}

function normalizePublicPath(assetPath: string): string {
  return assetPath.startsWith('/') ? assetPath : `/${assetPath}`
}

function assertAssetExists(assetPath: string, context: string): string | null {
  if (isExternalUrl(assetPath)) {
    try {
      const parsed = new URL(assetPath)
      if (parsed.protocol !== 'https:') {
        errors.push(`${context}: External URL must use https:// (${assetPath})`)
      }
    } catch {
      errors.push(`${context}: Invalid external URL (${assetPath})`)
    }
    return null
  }

  const normalized = normalizePublicPath(assetPath)
  referencedPublicPaths.add(normalized)
  const absolutePath = path.join(PUBLIC_DIR, normalized.slice(1))

  if (!fs.existsSync(absolutePath)) {
    errors.push(`${context}: Missing asset on disk -> public${normalized}`)
    return null
  }

  return absolutePath
}

function checkImageBudget(
  absolutePath: string,
  category: keyof typeof BYTE_BUDGETS,
  context: string,
) {
  const stats = fs.statSync(absolutePath)
  const maxBytes = BYTE_BUDGETS[category]

  if (stats.size > maxBytes) {
    errors.push(
      `${context}: Exceeds ${category} byte budget (${Math.round(stats.size / 1024)} KB > ${Math.round(maxBytes / 1024)} KB) -> ${path.relative(ROOT_DIR, absolutePath)}`,
    )
  }

  const ext = path.extname(absolutePath).toLowerCase()
  if (ext === '.avif') {
    // image-size does not always parse AVIF ISOBMFF boxes; byte budget still enforced
    return
  }

  try {
    const buffer = fs.readFileSync(absolutePath)
    const dimensions = imageSize(buffer)
    if (!dimensions.width || !dimensions.height) {
      warnings.push(
        `${context}: Could not determine dimensions for ${path.relative(ROOT_DIR, absolutePath)}`,
      )
      return
    }
    const maxDim = MAX_DIMENSIONS[category]
    if (dimensions.width > maxDim || dimensions.height > maxDim) {
      errors.push(
        `${context}: Image dimensions ${dimensions.width}x${dimensions.height} exceed ${maxDim}px limit -> ${path.relative(ROOT_DIR, absolutePath)}`,
      )
    }
  } catch (err) {
    warnings.push(
      `${context}: Failed to inspect dimensions for ${path.relative(ROOT_DIR, absolutePath)} (${err instanceof Error ? err.message : String(err)})`,
    )
  }
}

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  const results: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath))
    } else if (entry.isFile() && !entry.name.startsWith('.')) {
      results.push(fullPath)
    }
  }
  return results
}

// 1. Validate GRID_TILES schema & uniqueness
const seenGridIds = new Set<string>()
for (const [index, tile] of GRID_TILES.entries()) {
  const parsed = GridTileItemSchema.safeParse(tile)
  if (!parsed.success) {
    errors.push(
      `GRID_TILES[${index}] (${tile.id}): Schema validation failed:\n  ${parsed.error.issues
        .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
        .join('\n  ')}`,
    )
  }
  if (seenGridIds.has(tile.id)) {
    errors.push(`GRID_TILES: Duplicate tile id "${tile.id}"`)
  }
  seenGridIds.add(tile.id)
}

// 2. Validate PROJECT_REGISTRY schema, uniqueness, and assets
const seenProjectIds = new Set<string>()
const seenProjectSlugs = new Set<string>()

assertAssetExists(PLACEHOLDER_ICON_SRC, 'PLACEHOLDER_ICON_SRC')

for (const project of PROJECT_REGISTRY) {
  const parsed = ProjectTileItemSchema.safeParse(project)
  if (!parsed.success) {
    errors.push(
      `Project "${project.slug}": Schema validation failed:\n  ${parsed.error.issues
        .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
        .join('\n  ')}`,
    )
  }

  if (seenProjectIds.has(project.id)) {
    errors.push(`PROJECT_REGISTRY: Duplicate project id "${project.id}"`)
  }
  seenProjectIds.add(project.id)

  if (seenProjectSlugs.has(project.slug)) {
    errors.push(`PROJECT_REGISTRY: Duplicate project slug "${project.slug}"`)
  }
  seenProjectSlugs.add(project.slug)

  const emblemPath = assertAssetExists(project.imageSrc, `${project.slug}.imageSrc`)
  if (emblemPath) checkImageBudget(emblemPath, 'emblem', `${project.slug}.imageSrc`)

  for (const url of parseSrcSetUrls(project.imageAvifSrcSet)) {
    const filePath = assertAssetExists(url, `${project.slug}.imageAvifSrcSet`)
    if (filePath) checkImageBudget(filePath, 'emblem', `${project.slug}.imageAvifSrcSet`)
  }

  for (const url of parseSrcSetUrls(project.imageWebpSrcSet)) {
    const filePath = assertAssetExists(url, `${project.slug}.imageWebpSrcSet`)
    if (filePath) checkImageBudget(filePath, 'emblem', `${project.slug}.imageWebpSrcSet`)
  }

  for (const [slideIdx, slide] of project.slides.entries()) {
    const slideCtx = `${project.slug}.slides[${slideIdx}]`
    const slidePath = assertAssetExists(slide.src, `${slideCtx}.src`)
    if (slidePath && slide.kind !== 'video') {
      checkImageBudget(slidePath, 'slide', `${slideCtx}.src`)
    }
    if (slide.poster) {
      const posterPath = assertAssetExists(slide.poster, `${slideCtx}.poster`)
      if (posterPath) checkImageBudget(posterPath, 'slide', `${slideCtx}.poster`)
    }
    if (slide.sources) {
      for (const [srcIdx, source] of slide.sources.entries()) {
        assertAssetExists(source.src, `${slideCtx}.sources[${srcIdx}].src`)
      }
    }
  }
}

// 3. Validate PROJECT_META schema & 1:1 sync with PROJECT_REGISTRY
const metaBySlug = new Map(PROJECT_META.map((meta) => [meta.slug, meta]))
const projectBySlug = new Map(PROJECT_REGISTRY.map((proj) => [proj.slug, proj]))

for (const meta of PROJECT_META) {
  const parsed = ProjectMetaRecordSchema.safeParse(meta)
  if (!parsed.success) {
    errors.push(
      `PROJECT_META "${meta.slug}": Schema validation failed:\n  ${parsed.error.issues
        .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
        .join('\n  ')}`,
    )
  }

  const ogEmblemPath = assertAssetExists(
    meta.ogEmblemPath,
    `PROJECT_META(${meta.slug}).ogEmblemPath`,
  )
  if (ogEmblemPath) {
    checkImageBudget(ogEmblemPath, 'ogEmblem', `PROJECT_META(${meta.slug}).ogEmblemPath`)
  }

  const project = projectBySlug.get(meta.slug)
  if (!project) {
    errors.push(`PROJECT_META: "${meta.slug}" does not exist in PROJECT_REGISTRY`)
    continue
  }

  const syncedFields = [
    'id',
    'title',
    'year',
    'discipline',
    'accentColor',
    'accentTextColor',
    'liveUrl',
  ] as const

  for (const field of syncedFields) {
    if (meta[field] !== project[field]) {
      errors.push(
        `PROJECT_META("${meta.slug}").${field} ("${meta[field]}") does not match PROJECT_REGISTRY ("${project[field]}")`,
      )
    }
  }
}

for (const project of PROJECT_REGISTRY) {
  if (!metaBySlug.has(project.slug)) {
    errors.push(`PROJECT_REGISTRY: "${project.slug}" is missing from src/data/projectMeta.ts`)
  }
}

// 4. Validate JOURNAL_ISSUES schema & optional media presence
const seenJournalSlugs = new Set<string>()
for (const issue of JOURNAL_ISSUES) {
  const parsed = JournalIssueSchema.safeParse(issue)
  if (!parsed.success) {
    errors.push(
      `Journal "${issue.slug}": Schema validation failed:\n  ${parsed.error.issues
        .map((i) => `${i.path.join('.')}: ${i.message}`)
        .join('\n  ')}`,
    )
  }
  if (seenJournalSlugs.has(issue.slug)) {
    errors.push(`JOURNAL_ISSUES: Duplicate issue slug "${issue.slug}"`)
  }
  seenJournalSlugs.add(issue.slug)

  if (!isExternalUrl(issue.pdfUrl)) {
    const pdfAbs = path.join(PUBLIC_DIR, normalizePublicPath(issue.pdfUrl).slice(1))
    if (!fs.existsSync(pdfAbs)) {
      warnings.push(
        `Journal "${issue.slug}": PDF not yet placed at public${normalizePublicPath(issue.pdfUrl)} (using editorial preview fallback until imported)`,
      )
    }
  }
}

for (const upcoming of UPCOMING_JOURNAL_SCHEDULE) {
  const parsed = UpcomingJournalIssueSchema.safeParse(upcoming)
  if (!parsed.success) {
    errors.push(
      `Upcoming Journal "${upcoming.editionLabel}": Schema validation failed:\n  ${parsed.error.issues
        .map((i) => `${i.path.join('.')}: ${i.message}`)
        .join('\n  ')}`,
    )
  }
}

// 5. Orphaned media check under public/projects, public/emblems, public/og-emblems
for (const dirName of ['projects', 'emblems', 'og-emblems']) {
  const files = walkFiles(path.join(PUBLIC_DIR, dirName))
  for (const file of files) {
    const relPublicPath = `/${path.relative(PUBLIC_DIR, file).split(path.sep).join('/')}`
    if (!referencedPublicPaths.has(relPublicPath)) {
      errors.push(`Orphaned asset on disk (unreferenced in registry): public${relPublicPath}`)
    }
  }
}

// 5. Report summary
const totalSlides = PROJECT_REGISTRY.reduce((sum, p) => sum + p.slides.length, 0)

if (warnings.length > 0) {
  console.warn(`\nWarnings (${warnings.length}):`)
  for (const warning of warnings) {
    console.warn(`  ⚠ ${warning}`)
  }
}

if (errors.length > 0) {
  console.error(`\nAsset & schema validation FAILED with ${errors.length} error(s):`)
  for (const error of errors) {
    console.error(`  ✖ ${error}`)
  }
  process.exit(1)
}

console.log(
  `✓ Asset & schema validation passed: ${PROJECT_REGISTRY.length} projects, ${totalSlides} slides, ${referencedPublicPaths.size} local assets verified, 0 orphans.`,
)
