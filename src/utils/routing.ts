import { PROJECT_TILES } from '../data/gridData'
import { JOURNAL_BY_SLUG, LATEST_JOURNAL_ISSUE } from '../data/journal'

export interface RouteState {
  isAboutOpen: boolean
  activeProjectId: string | null
  activeJournalSlug: string | null
}

export const DEFAULT_DOCUMENT_TITLE =
  'FeelGood Studio — Interactive Worlds & Editorial Digital Experiences'

export function parseRoute(pathname: string): RouteState {
  const normalized = pathname.replace(/\/+$/, '') || '/'

  if (normalized === '/about') {
    return { isAboutOpen: true, activeProjectId: null, activeJournalSlug: null }
  }

  if (normalized === '/magazine' || normalized === '/journal') {
    return {
      isAboutOpen: false,
      activeProjectId: null,
      activeJournalSlug: LATEST_JOURNAL_ISSUE.slug,
    }
  }

  if (normalized.startsWith('/magazine/')) {
    const segment = decodeURIComponent(normalized.slice('/magazine/'.length))
    const match = JOURNAL_BY_SLUG[segment]
    return {
      isAboutOpen: false,
      activeProjectId: null,
      activeJournalSlug: match ? match.slug : LATEST_JOURNAL_ISSUE.slug,
    }
  }

  if (normalized.startsWith('/projects/')) {
    const segment = decodeURIComponent(normalized.slice('/projects/'.length))
    const match = PROJECT_TILES.find((p) => p.slug === segment || p.id === segment)
    if (match) {
      return { isAboutOpen: false, activeProjectId: match.id, activeJournalSlug: null }
    }
  }

  return { isAboutOpen: false, activeProjectId: null, activeJournalSlug: null }
}

export function buildRoutePath(state: RouteState): string {
  if (state.isAboutOpen) {
    return '/about'
  }
  if (state.activeJournalSlug) {
    return `/magazine/${state.activeJournalSlug}`
  }
  if (state.activeProjectId) {
    const project = PROJECT_TILES.find((p) => p.id === state.activeProjectId)
    if (project) {
      return `/projects/${project.slug}`
    }
  }
  return '/'
}
