import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { track } from '@vercel/analytics'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { GridTile } from './components/GridTile'
import { DRAWER_SPRING } from './constants/motion'
import {
  ABOUT_DRAWER_CONTENT,
  GRID_TILES,
  PROJECT_TILES,
  STUDIO_FOOTER_LINKS,
} from './data/gridData'
import {
  buildRoutePath,
  DEFAULT_DOCUMENT_TITLE,
  parseRoute,
  type RouteState,
} from './utils/routing'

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
    return { isAboutOpen: false, activeProjectId: null }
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
  const [hasMountedProject, setHasMountedProject] = useState<boolean>(
    initialRoute.activeProjectId !== null,
  )
  const [hasMountedAbout, setHasMountedAbout] = useState<boolean>(initialRoute.isAboutOpen)
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false)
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

  const activeProjectIndex = activeProjectId
    ? PROJECT_TILES.findIndex((p) => p.id === activeProjectId)
    : -1
  const activeProject = activeProjectIndex >= 0 ? PROJECT_TILES[activeProjectIndex] : null
  const prevProject =
    activeProjectIndex >= 0
      ? PROJECT_TILES[(activeProjectIndex - 1 + PROJECT_TILES.length) % PROJECT_TILES.length]
      : null
  const nextProject =
    activeProjectIndex >= 0
      ? PROJECT_TILES[(activeProjectIndex + 1) % PROJECT_TILES.length]
      : null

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
      pushRoute({ isAboutOpen: true, activeProjectId })
    },
    [activeProjectId, clearHoverTimer],
  )

  const handleCloseAbout = useCallback(() => {
    setIsAboutOpen(false)
    pushRoute({ isAboutOpen: false, activeProjectId })
    window.requestAnimationFrame(() => {
      lastFocusedTileRef.current?.focus({ preventScroll: true })
    })
  }, [activeProjectId])

  const handleSelectProjectFromGrid = useCallback(
    (projectId: string, trigger: HTMLElement | null) => {
      clearHoverTimer()
      setHoveredProjectId(null)
      lastFocusedTileRef.current = trigger

      if (activeProjectId === projectId) {
        setActiveProjectId(null)
        setIsLightboxOpen(false)
        pushRoute({ isAboutOpen: false, activeProjectId: null })
        return
      }

      trigger?.blur()
      setIsAboutOpen(false)
      setHasMountedProject(true)
      shouldFocusDetailRef.current = true
      setActiveProjectId(projectId)
      pushRoute({ isAboutOpen: false, activeProjectId: projectId })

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
      setHasMountedProject(true)
      setActiveProjectId(projectId)
      pushRoute({ isAboutOpen: false, activeProjectId: projectId })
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
    pushRoute({ isAboutOpen: false, activeProjectId: null })
    window.requestAnimationFrame(() => {
      lastFocusedTileRef.current?.focus({ preventScroll: true })
    })
  }, [])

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
      setHoveredProjectId(null)
      if (next.isAboutOpen) {
        setHasMountedAbout(true)
      }
      if (next.activeProjectId) {
        setHasMountedProject(true)
      }
      setIsAboutOpen(next.isAboutOpen)
      setActiveProjectId(next.activeProjectId)
      if (next.activeProjectId && window.scrollY > 8) {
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
    } else if (activeProject) {
      document.title = `${activeProject.title} — FeelGood Studio`
    } else {
      document.title = DEFAULT_DOCUMENT_TITLE
    }
  }, [isAboutOpen, activeProject])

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
    if (!isAboutOpen && !isLightboxOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isAboutOpen, isLightboxOpen])

  useEffect(() => {
    if (!isAboutOpen && !activeProjectId) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (isLightboxOpen) return
      if (isAboutOpen) {
        handleCloseAbout()
      } else if (activeProjectId) {
        handleCloseProject()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isAboutOpen, isLightboxOpen, activeProjectId, handleCloseAbout, handleCloseProject])

  const isBackgroundInert = isAboutOpen || isLightboxOpen

  return (
    <MotionConfig reducedMotion="user">
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {liveAnnouncement}
      </div>

      <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-white">
        <motion.main
          aria-label="FeelGood Studio portfolio"
          inert={isBackgroundInert || undefined}
          animate={{
            x: isAboutOpen && isDesktop ? 'min(40vw, 560px)' : 0,
          }}
          transition={DRAWER_SPRING}
          className="w-full"
        >
          {hasMountedProject ? (
            <Suspense fallback={null}>
              <ProjectDetailSection
                project={activeProject}
                prevProject={prevProject}
                nextProject={nextProject}
                isAboutOpen={isAboutOpen}
                sectionRef={projectDetailRef}
                headerRef={detailHeaderRef}
                onClose={handleCloseProject}
                onSelectProject={handleNavigateProject}
                onLightboxOpenChange={setIsLightboxOpen}
              />
            </Suspense>
          ) : null}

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

              return (
                <GridTile
                  key={tile.id}
                  tile={tile}
                  isAboveFold={index < 10}
                  isBlurredProject={isBlurredProject}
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
        </motion.main>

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
      </div>

      <Analytics />
      <SpeedInsights />
    </MotionConfig>
  )
}
