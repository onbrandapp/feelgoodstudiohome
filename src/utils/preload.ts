import type { ProjectTileItem } from '../data/gridData'

const preloadedUrls = new Set<string>()
let projectDetailChunkPromise: Promise<unknown> | null = null
let drawerChunkPromise: Promise<unknown> | null = null
let indexChunkPromise: Promise<unknown> | null = null
let commandPaletteChunkPromise: Promise<unknown> | null = null
let journalChunkPromise: Promise<unknown> | null = null

export function preloadProjectDetailChunk(): void {
  if (!projectDetailChunkPromise) {
    projectDetailChunkPromise = import('../components/ProjectDetailSection').catch(() => {
      projectDetailChunkPromise = null
    })
  }
}

export function preloadDrawerChunk(): void {
  if (!drawerChunkPromise) {
    drawerChunkPromise = import('../components/DrawerPanel').catch(() => {
      drawerChunkPromise = null
    })
  }
}

export function preloadIndexChunk(): void {
  if (!indexChunkPromise) {
    indexChunkPromise = import('../components/StudioIndexView').catch(() => {
      indexChunkPromise = null
    })
  }
}

export function preloadCommandPaletteChunk(): void {
  if (!commandPaletteChunkPromise) {
    commandPaletteChunkPromise = import('../components/CommandPalette').catch(() => {
      commandPaletteChunkPromise = null
    })
  }
}

export function preloadJournalChunk(): void {
  if (!journalChunkPromise) {
    journalChunkPromise = import('../components/JournalReadingRoom').catch(() => {
      journalChunkPromise = null
    })
  }
}

export function preloadProjectAssets(project: ProjectTileItem): void {
  preloadProjectDetailChunk()

  const firstSlide = project.slides[0]
  const firstUrl = firstSlide?.kind === 'video' ? firstSlide.poster : firstSlide?.src
  if (!firstUrl || preloadedUrls.has(firstUrl) || typeof Image === 'undefined') {
    return
  }

  preloadedUrls.add(firstUrl)
  const img = new Image()
  img.decoding = 'async'
  img.src = firstUrl
}
