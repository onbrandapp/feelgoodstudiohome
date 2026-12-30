import { PROJECT_TILES } from '../data/gridData'

export interface RouteState {
  isAboutOpen: boolean
  activeProjectId: string | null
}

export const DEFAULT_DOCUMENT_TITLE =
  'FeelGood Studio — Interactive Worlds & Editorial Digital Experiences'

export function parseRoute(pathname: string): RouteState {
  const normalized = pathname.replace(/\/+$/, '') || '/'

  if (normalized === '/about') {
    return { isAboutOpen: true, activeProjectId: null }
  }

  if (normalized.startsWith('/projects/')) {
    const segment = decodeURIComponent(normalized.slice('/projects/'.length))
    const match = PROJECT_TILES.find((p) => p.slug === segment || p.id === segment)
    if (match) {
      return { isAboutOpen: false, activeProjectId: match.id }
    }
  }

  return { isAboutOpen: false, activeProjectId: null }
}

export function buildRoutePath(state: RouteState): string {
  if (state.isAboutOpen) {
    return '/about'
  }
  if (state.activeProjectId) {
    const project = PROJECT_TILES.find((p) => p.id === state.activeProjectId)
    if (project) {
      return `/projects/${project.slug}`
    }
  }
  return '/'
}
