import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { DrawerPanel, DRAWER_SPRING } from './components/DrawerPanel'
import { GridTile } from './components/GridTile'
import { ProjectDetailSection } from './components/ProjectDetailSection'
import {
  ABOUT_DRAWER_CONTENT,
  GRID_TILES,
  PROJECT_TILES,
  STUDIO_FOOTER_LINKS,
} from './data/gridData'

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

export default function App() {
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null)
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false)
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null)
  const [projectOpenNonce, setProjectOpenNonce] = useState<number>(0)

  const lastFocusedTileRef = useRef<HTMLElement | null>(null)
  const projectDetailRef = useRef<HTMLElement | null>(null)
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
      setIsAboutOpen(true)
    },
    [clearHoverTimer],
  )

  const handleCloseAbout = useCallback(() => {
    setIsAboutOpen(false)
    window.requestAnimationFrame(() => {
      lastFocusedTileRef.current?.focus({ preventScroll: true })
    })
  }, [])

  const handleSelectProjectFromGrid = useCallback(
    (projectId: string, trigger: HTMLElement | null) => {
      clearHoverTimer()
      setHoveredProjectId(null)
      lastFocusedTileRef.current = trigger

      if (activeProjectId === projectId) {
        setActiveProjectId(null)
        return
      }

      trigger?.blur()
      setIsAboutOpen(false)
      setActiveProjectId(projectId)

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
      setActiveProjectId(projectId)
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
  }, [])

  useEffect(() => {
    return () => clearHoverTimer()
  }, [clearHoverTimer])

  useEffect(() => {
    if (projectOpenNonce === 0) return

    const useInstant = shouldUseInstantScrollToTop()
    let raf2: number | null = null

    const raf1 = window.requestAnimationFrame(() => {
      scrollToPageTop(useInstant ? 'auto' : 'smooth')
      projectDetailRef.current?.focus({ preventScroll: true })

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
    if (!isAboutOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isAboutOpen])

  useEffect(() => {
    if (!isAboutOpen && !activeProjectId) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (isAboutOpen) {
        handleCloseAbout()
      } else if (activeProjectId) {
        handleCloseProject()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isAboutOpen, activeProjectId, handleCloseAbout, handleCloseProject])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-white">
        <motion.main
          aria-label="FeelGood Studio portfolio"
          animate={{
            x: isAboutOpen && isDesktop ? 'min(40vw, 560px)' : 0,
          }}
          transition={DRAWER_SPRING}
          className="w-full"
        >
          <ProjectDetailSection
            project={activeProject}
            prevProject={prevProject}
            nextProject={nextProject}
            sectionRef={projectDetailRef}
            onClose={handleCloseProject}
            onSelectProject={handleNavigateProject}
          />

          <section
            aria-label="FeelGood Studio portfolio grid"
            onMouseLeave={handleGridMouseLeave}
            className="grid w-full bg-[#E5E7EB] gap-px border-b border-[#E5E7EB] grid-cols-2 auto-rows-[minmax(185px,32dvh)] md:grid-cols-3 md:auto-rows-[minmax(240px,34dvh)] lg:grid-cols-5 lg:auto-rows-[50vh]"
          >
            {GRID_TILES.map((tile) => {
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

        <DrawerPanel
          isOpen={isAboutOpen}
          content={ABOUT_DRAWER_CONTENT}
          isMobile={isMobile}
          onClose={handleCloseAbout}
          footerLinks={STUDIO_FOOTER_LINKS}
        />
      </div>
    </MotionConfig>
  )
}
