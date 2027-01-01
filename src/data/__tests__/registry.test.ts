import { describe, expect, it } from 'vitest'
import { GRID_TILES, PROJECT_BY_SLUG, PROJECT_REGISTRY, PROJECT_TILES } from '../gridData'
import { JOURNAL_ISSUES, UPCOMING_JOURNAL_SCHEDULE } from '../journal'
import { PROJECT_META } from '../projectMeta'
import {
  GridTileItemSchema,
  JournalIssueSchema,
  ProjectMetaRecordSchema,
  ProjectTileItemSchema,
  UpcomingJournalIssueSchema,
} from '../schemas'

describe('Modular Project Registry & Zod Schemas', () => {
  it('contains 20 grid tiles with 8 FEEL GOOD letters and 12 projects', () => {
    expect(GRID_TILES).toHaveLength(20)
    expect(PROJECT_TILES).toHaveLength(12)
    expect(PROJECT_REGISTRY).toHaveLength(12)

    const letters = GRID_TILES.filter((t) => t.type === 'letter')
      .map((t) => t.letter)
      .join('')
    expect(letters).toBe('FEELGOOD')
  })

  it('validates every tile in GRID_TILES against GridTileItemSchema', () => {
    for (const tile of GRID_TILES) {
      expect(() => GridTileItemSchema.parse(tile)).not.toThrow()
    }
  })

  it('validates every project in PROJECT_REGISTRY against ProjectTileItemSchema', () => {
    const ids = new Set<string>()
    const slugs = new Set<string>()

    for (const project of PROJECT_REGISTRY) {
      expect(() => ProjectTileItemSchema.parse(project)).not.toThrow()
      expect(ids.has(project.id)).toBe(false)
      expect(slugs.has(project.slug)).toBe(false)
      ids.add(project.id)
      slugs.add(project.slug)
    }
  })

  it('keeps PROJECT_META 1:1 in sync with PROJECT_REGISTRY', () => {
    expect(PROJECT_META).toHaveLength(PROJECT_REGISTRY.length)

    for (const meta of PROJECT_META) {
      expect(() => ProjectMetaRecordSchema.parse(meta)).not.toThrow()
      const project = PROJECT_BY_SLUG[meta.slug]
      expect(project).toBeDefined()
      expect(meta.id).toBe(project.id)
      expect(meta.title).toBe(project.title)
      expect(meta.year).toBe(project.year)
      expect(meta.discipline).toBe(project.discipline)
      expect(meta.accentColor).toBe(project.accentColor)
      expect(meta.accentTextColor).toBe(project.accentTextColor)
      expect(meta.liveUrl).toBe(project.liveUrl)
    }
  })

  it('rejects video slides missing a poster image', () => {
    const sample = PROJECT_BY_SLUG['lost-empires']
    const invalid = {
      ...sample,
      slides: [
        {
          src: 'https://example.com/reel.mp4',
          kind: 'video' as const,
          alt: 'Demo video slide without poster',
          caption: 'Missing poster',
        },
      ],
    }

    const result = ProjectTileItemSchema.safeParse(invalid)
    expect(result.success).toBe(false)
  })

  it('validates all FeelGood Journal issues and upcoming schedule against Zod schemas', () => {
    expect(JOURNAL_ISSUES.length).toBeGreaterThanOrEqual(1)
    for (const issue of JOURNAL_ISSUES) {
      expect(() => JournalIssueSchema.parse(issue)).not.toThrow()
    }
    expect(UPCOMING_JOURNAL_SCHEDULE).toHaveLength(6)
    for (const upcoming of UPCOMING_JOURNAL_SCHEDULE) {
      expect(() => UpcomingJournalIssueSchema.parse(upcoming)).not.toThrow()
    }
  })
})
