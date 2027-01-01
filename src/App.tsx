import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { LayoutGroup, MotionConfig, motion } from 'framer-motion'
import { track } from '@vercel/analytics'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { GridTile } from './components/GridTile'
import { LatestIssueBand } from './components/LatestIssueBand'
import { StudioUtilityBar } from './components/StudioUtilityBar'
import { DRAWER_SPRING } from './constants/motion'
import {
  ABOUT_DRAWER_CONTENT,
  GRID_TILES,
  PROJECT_TILES,
  STUDIO_FOOTER_LINKS,
  type ProjectDiscipline,
} from './data/gridData'
import { JOURNAL_BY_SLUG, JOURNAL_ISSUES, LATEST_JOURNAL_ISSUE } from './data/journal'
import { preloadCommandPaletteChunk, preloadIndexChunk, preloadJournalChunk } from './utils/preload'
import {
  buildRoutePath,
  DEFAULT_DOCUMENT_TITLE,
  parseRoute,
  type RouteState,
} from './utils/routing'
import { getInitialSoundEnabled, playSoundCue, setSoundEnabled } from './utils/sound'

const ProjectDetailSection = lazy(() =>
  import('./components/ProjectDetailSection').then((m) => ({
    default: m.ProjectDetailSection,
  })),
)

const DrawerPanel = lazy(() =>
  import('./components/DrawerPanel').then((m) => ({
    default: m.DrawerPanel,
  })),
)

const StudioIndexView = lazy(() =>
  import('./components/StudioIndexView').then((m) => ({
    default: m.StudioIndexView,
  })),
)

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  })),
)

const JournalReadingRoom = lazy(() =>
  import('./components/JournalReadingRoom').then((m) => ({
    default: m.JournalReadingRoom,
  })),
)

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

function shouldUseInstantScrollToTop(): boolean {
  if (typeof window === 'undefined') return true
  return (
    window.matchMedia('(max-width: 767px)').matches ||
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function scrollToPageTop(behavior: ScrollBehavior) {
  if (typeof window === 'undefined') return
  try {
    window.scrollTo({ top: 0, left: 0, behavior })
  } catch {
    window.scrollTo(0, 0)
  }
  if (behavior === 'auto') {
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }
}

function pushRoute(nextState: RouteState) {
  if (typeof window === 'undefined') return
  const nextPath = buildRoutePath(nextState)
  if (window.location.pathname !== nextPath) {
    window.history.pushState(null, '', nextPath)
  }
}

function readInitialRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { isAboutOpen: false, activeProjectId: null, activeJournalSlug: null }
  }
  return parseRoute(window.location.pathname)
}

export default function App() {
  const [initialRoute] = useState<RouteState>(readInitialRoute)

  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null)
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(initialRoute.isAboutOpen)
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    initialRoute.activeProjectId,
  )
  const [activeJournalSlug, setActiveJournalSlug] = useState<string | null>(
    initialRoute.activeJournalSlug,
  )
  const [hasMountedProject, setHasMountedProject] = useState<boolean>(
    initialRoute.activeProjectId !== null,
  )
  const [hasMountedAbout, setHasMountedAbout] = useState<boolean>(initialRoute.isAboutOpen)
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false)
  const [isCommandOpen, setIsCommandOpen] = useState<boolean>(false)
  const [hasMountedCommand, setHasMountedCommand] = useState<boolean>(false)
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid')
  const [activeDiscipline, setActiveDiscipline] = useState<ProjectDiscipline | 'All'>('All')
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(getInitialSoundEnabled)
  const [projectOpenNonce, setProjectOpenNonce] = useState<number>(0)
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('')

  const lastFocusedTileRef = useRef<HTMLElement | null>(null)
  const projectDetailRef = useRef<HTMLElement | null>(null)
  const detailHeaderRef = useRef<HTMLDivElement | null>(null)
  const shouldFocusDetailRef = useRef<boolean>(false)
  const wasProjectOpenRef = useRef<boolean>(initialRoute.activeProjectId !== null)
  const lastTrackedProjectIdRef = useRef<string | null>(null)
  const hoverClearTimerRef = useRef<number | null>(null)

  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const isMobile = useMediaQuery('(max-width: 767px)')

  const activeJournalIssue = activeJournalSlug
    ? (JOURNAL_BY_SLUG[activeJournalSlug] ?? LATEST_JOURNAL_ISSUE)
    : null

  const activeProjectIndex = activeProjectId
    ? PROJECT_TILES.findIndex((p) => p.id === activeProjectId)
    : -1
  const activeProject = activeProjectIndex >= 0 ? PROJECT_TILES[activeProjectIndex] : null
  const prevProject =
    activeProjectIndex >= 0
      ? PROJECT_TILES[(activeProjectIndex - 1 + PROJECT_TILES.length) % PROJECT_TILES.length]
      : null
  const nextProject =
    activeProjectIndex >= 0 ? PROJECT_TILES[(activeProjectIndex + 1) % PROJECT_TILES.length] : null

  const clearHoverTimer = useCallback(() => {
    if (hoverClearTimerRef.current !== null) {
      window.clearTimeout(hoverClearTimerRef.current)
      hoverClearTimerRef.current = null
    }
  }, [])

  const handleProjectHoverStart = useCallback(
    (id: string) => {
      clearHoverTimer()
      setHoveredProjectId(id)
    },
    [clearHoverTimer],
  )

  const handleProjectHoverEnd = useCallback(
    (id: string) => {
      clearHoverTimer()
      hoverClearTimerRef.current = window.setTimeout(() => {
        setHoveredProjectId((current) => (current === id ? null : current))
        hoverClearTimerRef.current = null
      }, 45)
    },
    [clearHoverTimer],
  )

  const handleGridMouseLeave = useCallback(() => {
    clearHoverTimer()
    setHoveredProjectId(null)
  }, [clearHoverTimer])

  const handleSelectLetter = useCallback(
    (trigger: HTMLElement | null) => {
      clearHoverTimer()
      setHoveredProjectId(null)
      lastFocusedTileRef.current = trigger
      setHasMountedAbout(true)
      setIsAboutOpen(true)
      track('about_opened')
      pushRoute({ isAboutOpen: true, activeProjectId, activeJournalSlug })
    },
    [activeProjectId, activeJournalSlug, clearHoverTimer],
  )

  const handleCloseAbout = useCallback(() => {
    setIsAboutOpen(false)
    pushRoute({ isAboutOpen: false, activeProjectId, activeJournalSlug })
    window.requestAnimationFrame(() => {
      lastFocusedTileRef.current?.focus({ preventScroll: true })
    })
  }, [activeProjectId, activeJournalSlug])

  const handleOpenJournal = useCallback(
    (slug: string = LATEST_JOURNAL_ISSUE.slug) => {
      clearHoverTimer()
      setHoveredProjectId(null)
      setIsAboutOpen(false)
      setActiveProjectId(null)
      setIsLightboxOpen(false)
      setActiveJournalSlug(slug)
      pushRoute({ isAboutOpen: false, activeProjectId: null, activeJournalSlug: slug })
      scrollToPageTop(shouldUseInstantScrollToTop() ? 'auto' : 'smooth')
      setLiveAnnouncement('Opened FeelGood Journal reading room.')
    },
    [clearHoverTimer],
  )

  const handleCloseJournal = useCallback(() => {
    setActiveJournalSlug(null)
    pushRoute({ isAboutOpen: false, activeProjectId: null, activeJournalSlug: null })
    scrollToPageTop('auto')
    setLiveAnnouncement('Closed FeelGood Journal. Returned to portfolio grid.')
  }, [])

  const handleToggleJournalFromBar = useCallback(() => {
    if (activeJournalSlug) {
      playSoundCue('close')
      handleCloseJournal()
    } else {
      playSoundCue('open')
      handleOpenJournal(LATEST_JOURNAL_ISSUE.slug)
    }
  }, [activeJournalSlug, handleCloseJournal, handleOpenJournal])

  const handleSelectProjectFromGrid = useCallback(
    (projectId: string, trigger: HTMLElement | null) => {
      clearHoverTimer()
      setHoveredProjectId(null)
      lastFocusedTileRef.current = trigger

      if (activeProjectId === projectId) {
        setActiveProjectId(null)
        setIsLightboxOpen(false)
        pushRoute({ isAboutOpen: false, activeProjectId: null, activeJournalSlug: null })
        return
      }

      trigger?.blur()
      setIsAboutOpen(false)
      setActiveJournalSlug(null)
      setHasMountedProject(true)
      shouldFocusDetailRef.current = true
      setActiveProjectId(projectId)
      pushRoute({ isAboutOpen: false, activeProjectId: projectId, activeJournalSlug: null })

      if (shouldUseInstantScrollToTop()) {
        scrollToPageTop('auto')
      }
      setProjectOpenNonce((n) => n + 1)
    },
    [activeProjectId, clearHoverTimer],
  )

  const handleNavigateProject = useCallback(
    (projectId: string) => {
      clearHoverTimer()
      setHoveredProjectId(null)
      setActiveJournalSlug(null)
      setHasMountedProject(true)
      setActiveProjectId(projectId)
      pushRoute({ isAboutOpen: false, activeProjectId: projectId, activeJournalSlug: null })
      if (window.scrollY > 8) {
        if (shouldUseInstantScrollToTop()) {
          scrollToPageTop('auto')
        }
        setProjectOpenNonce((n) => n + 1)
      }
    },
    [clearHoverTimer],
  )

  const handleCloseProject = useCallback(() => {
    setActiveProjectId(null)
    setIsLightboxOpen(false)
    pushRoute({ isAboutOpen: false, activeProjectId: null, activeJournalSlug: null })
    window.requestAnimationFrame(() => {
      lastFocusedTileRef.current?.focus({ preventScroll: true })
    })
  }, [])

  const handleSetViewMode = useCallback((nextMode: 'grid' | 'index') => {
    setViewMode((current) => {
      if (current === nextMode) return current
      track('view_mode_changed', { mode: nextMode })
      return nextMode
    })
  }, [])

  const handleToggleViewMode = useCallback(() => {
    setViewMode((current) => {
      const next = current === 'grid' ? 'index' : 'grid'
      playSoundCue('snap')
      track('view_mode_changed', { mode: next })
      return next
    })
  }, [])

  const handleSelectDiscipline = useCallback((discipline: ProjectDiscipline | 'All') => {
    setActiveDiscipline(discipline)
    track('discipline_filtered', { discipline })
    setLiveAnnouncement(
      discipline === 'All' ? 'Showing all 12 projects.' : `Filtered portfolio to ${discipline}.`,
    )
  }, [])

  const handleOpenCommand = useCallback(() => {
    setIsLightboxOpen(false)
    setHasMountedCommand(true)
    setIsCommandOpen(true)
    playSoundCue('open')
    track('command_palette_opened')
  }, [])

  const handleCloseCommand = useCallback(() => {
    setIsCommandOpen(false)
    playSoundCue('close')
  }, [])

  const handleToggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev
      setSoundEnabled(next)
      track('studio_audio_toggled', { enabled: next })
      setLiveAnnouncement(next ? 'Studio audio enabled.' : 'Studio audio muted.')
      return next
    })
  }, [])

  const handleSelectProjectFromCommand = useCallback(
    (projectId: string) => {
      clearHoverTimer()
      setHoveredProjectId(null)
      setIsAboutOpen(false)
      setActiveJournalSlug(null)
      setHasMountedProject(true)
      shouldFocusDetailRef.current = true
      setActiveProjectId(projectId)
      pushRoute({ isAboutOpen: false, activeProjectId: projectId, activeJournalSlug: null })
      if (shouldUseInstantScrollToTop()) {
        scrollToPageTop('auto')
      }
      setProjectOpenNonce((n) => n + 1)
    },
    [clearHoverTimer],
  )

  // Normalize unknown /projects/... deep links to /
  useEffect(() => {
    const pathname = window.location.pathname
    if (pathname.startsWith('/projects/') && parseRoute(pathname).activeProjectId === null) {
      window.history.replaceState(null, '', '/')
    }
  }, [])

  // Sync browser Back/Forward navigation
  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname)
      setIsLightboxOpen(false)
      setIsCommandOpen(false)
      setHoveredProjectId(null)
      if (next.isAboutOpen) {
        setHasMountedAbout(true)
      }
      if (next.activeProjectId) {
        setHasMountedProject(true)
      }
      setIsAboutOpen(next.isAboutOpen)
      setActiveProjectId(next.activeProjectId)
      setActiveJournalSlug(next.activeJournalSlug)
      if ((next.activeProjectId || next.activeJournalSlug) && window.scrollY > 8) {
        scrollToPageTop(shouldUseInstantScrollToTop() ? 'auto' : 'smooth')
      }
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Sync document title with current route
  useEffect(() => {
    if (isAboutOpen) {
      document.title = 'About — FeelGood Studio'
    } else if (activeJournalIssue) {
      document.title = `${activeJournalIssue.editionLabel}: ${activeJournalIssue.title} — FeelGood Journal`
    } else if (activeProject) {
      document.title = `${activeProject.title} — FeelGood Studio`
    } else {
      document.title = DEFAULT_DOCUMENT_TITLE
    }
  }, [isAboutOpen, activeJournalIssue, activeProject])

  // Track project views once per project switch
  useEffect(() => {
    if (!activeProject) {
      lastTrackedProjectIdRef.current = null
      return
    }
    if (lastTrackedProjectIdRef.current !== activeProject.id) {
      lastTrackedProjectIdRef.current = activeProject.id
      track('project_viewed', { project: activeProject.slug, title: activeProject.title })
    }
  }, [activeProject])

  useEffect(() => {
    return () => clearHoverTimer()
  }, [clearHoverTimer])

  useEffect(() => {
    if (projectOpenNonce === 0) return

    const useInstant = shouldUseInstantScrollToTop()
    let raf2: number | null = null

    const raf1 = window.requestAnimationFrame(() => {
      scrollToPageTop(useInstant ? 'auto' : 'smooth')
      if (shouldFocusDetailRef.current) {
        shouldFocusDetailRef.current = false
        ;(detailHeaderRef.current ?? projectDetailRef.current)?.focus({ preventScroll: true })
      }

      if (useInstant) {
        raf2 = window.requestAnimationFrame(() => {
          if (
            window.scrollY > 0 ||
            document.documentElement.scrollTop > 0 ||
            document.body.scrollTop > 0
          ) {
            scrollToPageTop('auto')
          }
        })
      }
    })

    return () => {
      window.cancelAnimationFrame(raf1)
      if (raf2 !== null) {
        window.cancelAnimationFrame(raf2)
      }
    }
  }, [projectOpenNonce])

  useEffect(() => {
    if (activeProject) {
      wasProjectOpenRef.current = true
      setLiveAnnouncement(
        `Viewing ${activeProject.title}, ${activeProject.year} — ${activeProject.slides.length} frames.`,
      )
    } else if (wasProjectOpenRef.current) {
      wasProjectOpenRef.current = false
      setLiveAnnouncement('Closed project details. Returned to portfolio grid.')
    }
  }, [activeProject])

  useEffect(() => {
    if (!isAboutOpen && !isLightboxOpen && !isCommandOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isAboutOpen, isLightboxOpen, isCommandOpen])

  // Global Cmd/Ctrl+K command palette shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (isCommandOpen) {
          handleCloseCommand()
        } else {
          handleOpenCommand()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isCommandOpen, handleOpenCommand, handleCloseCommand])

  // Escape priority: Lightbox -> CommandPalette -> About drawer -> ProjectDetailSection
  useEffect(() => {
    if (!isAboutOpen && !activeProjectId) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (isLightboxOpen || isCommandOpen) return
      if (isAboutOpen) {
        handleCloseAbout()
      } else if (activeProjectId) {
        handleCloseProject()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    isAboutOpen,
    isLightboxOpen,
    isCommandOpen,
    activeProjectId,
    handleCloseAbout,
    handleCloseProject,
  ])

  const isBackgroundInert = isAboutOpen || isLightboxOpen || isCommandOpen

  return (
    <MotionConfig reducedMotion="user">
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {liveAnnouncement}
      </div>

      <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-white">
        <LayoutGroup>
          <motion.main
            aria-label="FeelGood Studio portfolio"
            inert={isBackgroundInert || undefined}
            animate={{
              x: isAboutOpen && isDesktop ? 'min(40vw, 560px)' : 0,
            }}
            transition={DRAWER_SPRING}
            className="w-full"
          >
            {activeJournalIssue ? (
              <Suspense fallback={null}>
                <JournalReadingRoom
                  issue={activeJournalIssue}
                  issues={JOURNAL_ISSUES}
                  isDesktop={isDesktop}
                  isAboutOpen={isAboutOpen}
                  isCommandOpen={isCommandOpen}
                  onSelectIssue={handleOpenJournal}
                  onClose={handleCloseJournal}
                />
              </Suspense>
            ) : (
              <>
                {hasMountedProject ? (
                  <Suspense fallback={null}>
                    <ProjectDetailSection
                      project={activeProject}
                      prevProject={prevProject}
                      nextProject={nextProject}
                      isAboutOpen={isAboutOpen}
                      isCommandOpen={isCommandOpen}
                      enableSharedLayout={viewMode === 'grid' && isDesktop}
                      sectionRef={projectDetailRef}
                      headerRef={detailHeaderRef}
                      onClose={handleCloseProject}
                      onSelectProject={handleNavigateProject}
                      onLightboxOpenChange={setIsLightboxOpen}
                    />
                  </Suspense>
                ) : null}

                {viewMode === 'index' ? (
                  <Suspense fallback={null}>
                    <StudioIndexView
                      projects={PROJECT_TILES}
                      activeProjectId={activeProjectId}
                      activeDiscipline={activeDiscipline}
                      onSelectDiscipline={handleSelectDiscipline}
                      onSelectProject={handleSelectProjectFromGrid}
                      onSwitchToGrid={() => handleSetViewMode('grid')}
                    />
                  </Suspense>
                ) : (
                  <>
                    <section
                      aria-label="FeelGood Studio portfolio grid"
                      onMouseLeave={handleGridMouseLeave}
                      className="grid w-full bg-[#E5E7EB] gap-px border-b border-[#E5E7EB] grid-cols-2 auto-rows-[minmax(185px,32dvh)] md:grid-cols-3 md:auto-rows-[minmax(240px,34dvh)] lg:grid-cols-5 lg:auto-rows-[50vh]"
                    >
                      {GRID_TILES.map((tile, index) => {
                        const isProject = tile.type === 'project'
                        const isActiveProject = isProject && activeProjectId === tile.id
                        const isBlurredProject =
                          isProject &&
                          !isActiveProject &&
                          hoveredProjectId !== null &&
                          hoveredProjectId !== tile.id
                        const isDimmedByFilter =
                          isProject &&
                          activeDiscipline !== 'All' &&
                          tile.discipline !== activeDiscipline

                        return (
                          <GridTile
                            key={tile.id}
                            tile={tile}
                            isAboveFold={index < 10}
                            isBlurredProject={isBlurredProject}
                            isDimmedByFilter={isDimmedByFilter}
                            enableSharedLayout={viewMode === 'grid' && isDesktop}
                            isActiveProject={isActiveProject}
                            isAboutOpen={isAboutOpen}
                            onProjectHoverStart={handleProjectHoverStart}
                            onProjectHoverEnd={handleProjectHoverEnd}
                            onSelectLetter={handleSelectLetter}
                            onSelectProject={handleSelectProjectFromGrid}
                          />
                        )
                      })}
                    </section>

                    <LatestIssueBand
                      issue={LATEST_JOURNAL_ISSUE}
                      onOpenReadingRoom={handleOpenJournal}
                      onPrefetchJournal={preloadJournalChunk}
                    />
                  </>
                )}
              </>
            )}
          </motion.main>
        </LayoutGroup>

        <StudioUtilityBar
          viewMode={viewMode}
          activeDiscipline={activeDiscipline}
          isJournalOpen={activeJournalIssue !== null}
          isSoundEnabled={soundEnabled}
          isHidden={isBackgroundInert}
          onToggleViewMode={() => {
            if (activeJournalIssue) {
              handleCloseJournal()
            }
            handleToggleViewMode()
          }}
          onOpenJournal={handleToggleJournalFromBar}
          onClearDiscipline={() => {
            playSoundCue('snap')
            handleSelectDiscipline('All')
          }}
          onToggleSound={handleToggleSound}
          onOpenCommand={handleOpenCommand}
          onPrefetchIndex={preloadIndexChunk}
          onPrefetchCommand={preloadCommandPaletteChunk}
          onPrefetchJournal={preloadJournalChunk}
        />

        {hasMountedAbout ? (
          <Suspense fallback={null}>
            <DrawerPanel
              isOpen={isAboutOpen}
              content={ABOUT_DRAWER_CONTENT}
              isMobile={isMobile}
              onClose={handleCloseAbout}
              footerLinks={STUDIO_FOOTER_LINKS}
            />
          </Suspense>
        ) : null}

        {hasMountedCommand ? (
          <Suspense fallback={null}>
            <CommandPalette
              isOpen={isCommandOpen}
              projects={PROJECT_TILES}
              journalIssues={JOURNAL_ISSUES}
              viewMode={viewMode}
              activeDiscipline={activeDiscipline}
              isSoundEnabled={soundEnabled}
              onClose={handleCloseCommand}
              onSelectProject={handleSelectProjectFromCommand}
              onSelectJournalIssue={handleOpenJournal}
              onSelectDiscipline={handleSelectDiscipline}
              onSetViewMode={(mode) => {
                if (activeJournalIssue) {
                  handleCloseJournal()
                }
                handleSetViewMode(mode)
              }}
              onOpenAbout={() => handleSelectLetter(null)}
              onToggleSound={handleToggleSound}
            />
          </Suspense>
        ) : null}
      </div>

      <Analytics />
      <SpeedInsights />
    </MotionConfig>
  )
}
