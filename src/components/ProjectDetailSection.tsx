import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { track } from '@vercel/analytics'
import {
  Activity,
  Anchor,
  ArrowUpRight,
  Award,
  BookOpen,
  Box,
  Building2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Compass,
  Cpu,
  Crosshair,
  Film,
  Flame,
  Gauge,
  Globe,
  Heart,
  Home,
  Image,
  Landmark,
  Layers,
  LayoutGrid,
  Maximize2,
  Moon,
  Palette,
  Pause,
  PenTool,
  Plane,
  Play,
  Shield,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Sun,
  Volume2,
  Waves,
  X,
  Zap,
} from 'lucide-react'
import { EASE_OUT_EXPO } from '../constants/motion'
import type {
  ProjectRoleIcon,
  ProjectRoleItem,
  ProjectSlide,
  ProjectTileItem,
  SlideFormat,
} from '../data/gridData'
import { DirectorsNotesPanel } from './DirectorsNotesPanel'
import { SlideLightbox } from './SlideLightbox'
import { playSoundCue } from '../utils/sound'

const EMBLEM_LAYOUT_SPRING = {
  type: 'spring' as const,
  stiffness: 340,
  damping: 32,
  mass: 0.85,
}

interface ProjectDetailSectionProps {
  project: ProjectTileItem | null
  prevProject: ProjectTileItem | null
  nextProject: ProjectTileItem | null
  isAboutOpen: boolean
  isCommandOpen?: boolean
  enableSharedLayout?: boolean
  sectionRef?: RefObject<HTMLElement | null>
  headerRef?: RefObject<HTMLDivElement | null>
  onClose: () => void
  onSelectProject: (projectId: string) => void
  onLightboxOpenChange?: (isOpen: boolean) => void
}

function renderRoleIcon(icon: ProjectRoleIcon, accentColor: string) {
  const props = {
    size: 12,
    strokeWidth: 2,
    style: { color: accentColor },
    'aria-hidden': true as const,
  }

  switch (icon) {
    case 'box':
      return <Box {...props} />
    case 'sparkles':
      return <Sparkles {...props} />
    case 'volume':
      return <Volume2 {...props} />
    case 'compass':
      return <Compass {...props} />
    case 'landmark':
      return <Landmark {...props} />
    case 'cpu':
      return <Cpu {...props} />
    case 'gauge':
      return <Gauge {...props} />
    case 'activity':
      return <Activity {...props} />
    case 'pen':
      return <PenTool {...props} />
    case 'plane':
      return <Plane {...props} />
    case 'layers':
      return <Layers {...props} />
    case 'book':
      return <BookOpen {...props} />
    case 'sun':
      return <Sun {...props} />
    case 'film':
      return <Film {...props} />
    case 'crosshair':
      return <Crosshair {...props} />
    case 'building':
      return <Building2 {...props} />
    case 'flame':
      return <Flame {...props} />
    case 'bag':
      return <ShoppingBag {...props} />
    case 'zap':
      return <Zap {...props} />
    case 'award':
      return <Award {...props} />
    case 'globe':
      return <Globe {...props} />
    case 'cloud':
      return <Cloud {...props} />
    case 'waves':
      return <Waves {...props} />
    case 'anchor':
      return <Anchor {...props} />
    case 'palette':
      return <Palette {...props} />
    case 'layout':
      return <LayoutGrid {...props} />
    case 'image':
      return <Image {...props} />
    case 'smartphone':
      return <Smartphone {...props} />
    case 'heart':
      return <Heart {...props} />
    case 'shirt':
      return <Shirt {...props} />
    case 'moon':
      return <Moon {...props} />
    case 'shield':
      return <Shield {...props} />
  }
}

function RoleCellContent({ item, accentColor }: { item: ProjectRoleItem; accentColor: string }) {
  if (item.href) {
    const isExternal = /^https?:\/\//i.test(item.href)
    return (
      <a
        href={item.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noreferrer noopener' : undefined}
        className="group/role flex items-center gap-2 min-w-0 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
      >
        <span className="w-5 h-5 xl:w-[22px] xl:h-[22px] rounded-full bg-[#0F1116] shrink-0 flex items-center justify-center transition-colors duration-300">
          {renderRoleIcon(item.icon, accentColor)}
        </span>
        <div className="flex items-baseline gap-1.5 min-w-0 truncate">
          <span className="font-sans font-bold text-[10.5px] xl:text-[clamp(11px,0.68vw,13px)] tracking-[0.04em] uppercase text-[#0F1116] truncate group-hover/role:underline underline-offset-[3px] decoration-[#0F1116]/45">
            {item.label}
          </span>
          {item.subtitle ? (
            <span className="font-serif italic font-normal text-[11.5px] xl:text-[clamp(12px,0.74vw,14px)] text-[#0F1116]/80 whitespace-nowrap shrink-0">
              {item.subtitle}
            </span>
          ) : null}
        </div>
        {isExternal ? (
          <ArrowUpRight
            size={11}
            strokeWidth={2}
            className="shrink-0 text-[#0F1116]/40 group-hover/role:text-[#0F1116] group-hover/role:translate-x-[1px] group-hover/role:-translate-y-[1px] transition-all duration-150"
            aria-hidden="true"
          />
        ) : null}
      </a>
    )
  }

  return (
    <div className="flex items-center gap-2 min-w-0">
      <span className="w-5 h-5 xl:w-[22px] xl:h-[22px] rounded-full bg-[#0F1116] shrink-0 flex items-center justify-center transition-colors duration-300">
        {renderRoleIcon(item.icon, accentColor)}
      </span>
      <div className="flex items-baseline gap-1.5 min-w-0 truncate">
        <span className="font-sans font-bold text-[10.5px] xl:text-[clamp(11px,0.68vw,13px)] tracking-[0.04em] uppercase text-[#0F1116] truncate">
          {item.label}
        </span>
        {item.subtitle ? (
          <span className="font-serif italic font-normal text-[11.5px] xl:text-[clamp(12px,0.74vw,14px)] text-[#0F1116]/80 whitespace-nowrap shrink-0">
            {item.subtitle}
          </span>
        ) : null}
      </div>
    </div>
  )
}

function HomeMonogramButton({ onClick, className }: { onClick: () => void; className: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Return to portfolio grid"
      className={`relative overflow-hidden cursor-pointer group bg-white flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF] ${className}`}
    >
      <div className="absolute inset-0 flex items-center justify-center transition-all duration-200 group-hover:opacity-0 group-hover:scale-90">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <path
            d="M32 14 V86 M68 14 V86 M14 32 H86 M14 68 H86"
            stroke="#DEDEDE"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="relative font-serif font-medium text-[15px] sm:text-[17px] lg:text-[clamp(17px,1.15vw,23px)] tracking-[-0.04em] text-[#0F1116] select-none">
          FG
        </span>
      </div>

      <span className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100">
        <Home
          strokeWidth={1.25}
          className="w-6 h-6 lg:w-7 lg:h-7 text-[#0F1116]"
          aria-hidden="true"
        />
      </span>
    </button>
  )
}

function ProjectNavArrowButton({
  direction,
  target,
  onSelect,
  className,
}: {
  direction: 'prev' | 'next'
  target: ProjectTileItem | null
  onSelect: (projectId: string) => void
  className: string
}) {
  if (!target) {
    return <div className={className} aria-hidden="true" />
  }

  const label =
    direction === 'prev' ? `Previous project: ${target.title}` : `Next project: ${target.title}`

  return (
    <button
      type="button"
      onClick={() => onSelect(target.id)}
      aria-label={label}
      className={`relative overflow-hidden cursor-pointer group bg-white flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF] ${className}`}
    >
      <span className="flex items-center justify-center transition-all duration-200 group-hover:opacity-0 group-hover:scale-75">
        {direction === 'prev' ? (
          <ChevronLeft
            strokeWidth={1.1}
            className="w-6 h-6 lg:w-7 lg:h-7 text-[#1F2937]"
            aria-hidden="true"
          />
        ) : (
          <ChevronRight
            strokeWidth={1.1}
            className="w-6 h-6 lg:w-7 lg:h-7 text-[#1F2937]"
            aria-hidden="true"
          />
        )}
      </span>

      <span className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100 pointer-events-none">
        <img
          src={target.imageSrc}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="w-[54%] h-[54%] object-contain select-none"
        />
      </span>
    </button>
  )
}

const SLIDE_CARD_CLASS =
  'snap-start shrink-0 relative overflow-hidden rounded-[16px] sm:rounded-[22px] lg:rounded-[26px] bg-[#14161A] shadow-[0_10px_28px_rgba(0,0,0,0.28)] h-[230px] sm:h-[380px] md:h-[460px] lg:h-[min(71vh,675px)] xl:h-[min(72vh,690px)] w-auto'

function getFallbackAspectRatio(format: SlideFormat): string {
  switch (format) {
    case 'ultrawide':
      return '2560 / 1080'
    case 'hd':
      return '16 / 9'
    case 'widescreen':
      return '1024 / 595'
    case 'classic':
      return '4 / 3'
    default:
      return '16 / 10'
  }
}

function VideoSlideMedia({
  slide,
  accentColor,
  accentTextColor,
  isPausedExternally = false,
  onLoadedMetadata,
}: {
  slide: ProjectSlide
  accentColor: string
  accentTextColor: string
  isPausedExternally?: boolean
  onLoadedMetadata?: (width: number, height: number) => void
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const userPausedRef = useRef(prefersReducedMotion)
  const [isOffscreen, setIsOffscreen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion)

  useEffect(() => {
    const video = videoRef.current
    if (!video || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setIsOffscreen(!entry.isIntersecting)
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isPausedExternally || isOffscreen) {
      if (!video.paused) {
        video.pause()
      }
    } else if (!userPausedRef.current) {
      video.play().catch(() => {})
    }
  }, [isPausedExternally, isOffscreen])

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      userPausedRef.current = false
      video.play().catch(() => {})
    } else {
      userPausedRef.current = true
      video.pause()
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        src={slide.sources?.length ? undefined : slide.src}
        poster={slide.poster}
        muted
        loop
        playsInline
        autoPlay={!prefersReducedMotion}
        preload="metadata"
        aria-label={slide.alt}
        onLoadedMetadata={(event) =>
          onLoadedMetadata?.(event.currentTarget.videoWidth, event.currentTarget.videoHeight)
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="w-full h-full object-cover object-center pointer-events-none select-none"
      >
        {slide.sources?.map((source) => (
          <source key={source.src} src={source.src} type={source.type} />
        ))}
      </video>
      <span
        aria-hidden="true"
        style={{ backgroundColor: 'rgba(15, 17, 22, 0.7)', color: '#FFFFFF' }}
        className="absolute top-3.5 left-3.5 z-10 px-2 py-0.5 rounded-[2px] backdrop-blur-sm font-sans font-semibold text-[10px] uppercase tracking-[0.14em] text-[#FFFFFF] pointer-events-none select-none"
      >
        Reel
      </span>
      <button
        type="button"
        onMouseDown={(event) => event.stopPropagation()}
        onClick={handleToggle}
        aria-label={isPlaying ? `Pause ${slide.caption}` : `Play ${slide.caption}`}
        style={{ backgroundColor: accentColor, color: accentTextColor }}
        className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 px-3.5 py-1.5 rounded-[3px] font-serif italic font-semibold text-[13px] shadow-md cursor-pointer transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-white"
      >
        {isPlaying ? (
          <>
            <Pause size={12} strokeWidth={2.2} aria-hidden="true" />
            <span>pause</span>
          </>
        ) : (
          <>
            <Play size={12} strokeWidth={2.2} aria-hidden="true" />
            <span>play</span>
          </>
        )}
      </button>
    </>
  )
}

function ProjectSlideCard({
  slide,
  fallbackFormat,
  accentColor,
  accentTextColor,
  isActive,
  isPausedExternally = false,
  onClick,
  onMediaMeasured,
}: {
  slide: ProjectSlide
  fallbackFormat: SlideFormat
  accentColor: string
  accentTextColor: string
  isActive: boolean
  isPausedExternally?: boolean
  onClick: () => void
  onMediaMeasured: () => void
}) {
  const [measuredAspect, setMeasuredAspect] = useState<string | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)

  const handleMeasured = useCallback(
    (width: number, height: number) => {
      if (width > 0 && height > 0) {
        setMeasuredAspect(`${width} / ${height}`)
        window.requestAnimationFrame(onMediaMeasured)
      }
    },
    [onMediaMeasured],
  )

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setMeasuredAspect(`${img.naturalWidth} / ${img.naturalHeight}`)
      const raf = window.requestAnimationFrame(onMediaMeasured)
      return () => window.cancelAnimationFrame(raf)
    }
  }, [slide.src, onMediaMeasured])

  return (
    <div
      data-slide-card
      onClick={onClick}
      style={{ aspectRatio: measuredAspect ?? getFallbackAspectRatio(fallbackFormat) }}
      className={`${SLIDE_CARD_CLASS} ${isActive ? 'cursor-zoom-in group/card' : 'cursor-pointer'}`}
    >
      {slide.kind === 'video' ? (
        <VideoSlideMedia
          slide={slide}
          accentColor={accentColor}
          accentTextColor={accentTextColor}
          isPausedExternally={isPausedExternally}
          onLoadedMetadata={handleMeasured}
        />
      ) : (
        <img
          ref={imgRef}
          src={slide.src}
          alt={slide.alt}
          draggable={false}
          decoding="async"
          onLoad={(event) =>
            handleMeasured(event.currentTarget.naturalWidth, event.currentTarget.naturalHeight)
          }
          className="w-full h-full object-cover object-center pointer-events-none select-none"
        />
      )}

      {isActive ? (
        <span
          aria-hidden="true"
          className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-[#0F1116]/65 text-white backdrop-blur-sm flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity duration-200 pointer-events-none"
        >
          <Maximize2 size={13} strokeWidth={1.9} />
        </span>
      ) : null}
    </div>
  )
}

export function ProjectDetailSection({
  project,
  prevProject,
  nextProject,
  isAboutOpen,
  isCommandOpen = false,
  enableSharedLayout = true,
  sectionRef,
  headerRef,
  onClose,
  onSelectProject,
  onLightboxOpenChange,
}: ProjectDetailSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const pinnedEndSlideRef = useRef<number | null>(null)
  const dragStateRef = useRef<{
    isDown: boolean
    startX: number
    startScrollLeft: number
    didDrag: boolean
  }>({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  })

  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isNotesOpen, setIsNotesOpen] = useState(false)
  const [lightboxSlideIndex, setLightboxSlideIndex] = useState<number | null>(null)

  const isLightboxOpen = lightboxSlideIndex !== null

  const toggleNotes = useCallback(() => {
    if (!project) return
    setIsNotesOpen((prev) => {
      const next = !prev
      playSoundCue(next ? 'open' : 'close')
      track('directors_notes_toggled', { project: project.slug, open: next })
      return next
    })
  }, [project])

  useEffect(() => {
    onLightboxOpenChange?.(isLightboxOpen)
  }, [isLightboxOpen, onLightboxOpenChange])

  useEffect(() => {
    return () => {
      onLightboxOpenChange?.(false)
    }
  }, [onLightboxOpenChange])

  useEffect(() => {
    if (isAboutOpen || isCommandOpen) {
      setLightboxSlideIndex(null)
    }
  }, [isAboutOpen, isCommandOpen])

  const updateSliderState = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const { scrollLeft, scrollWidth, clientWidth } = track
    setCanScrollLeft(scrollLeft > 4)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4)

    const slideNodes = Array.from(track.querySelectorAll<HTMLElement>('[data-slide-card]'))
    if (slideNodes.length === 0) return

    if (pinnedEndSlideRef.current !== null && scrollLeft + clientWidth >= scrollWidth - 8) {
      setActiveSlideIndex(Math.min(pinnedEndSlideRef.current, slideNodes.length - 1))
      return
    }
    pinnedEndSlideRef.current = null

    const paddingLeft = Number.parseFloat(window.getComputedStyle(track).paddingLeft) || 0
    const referenceLeft = scrollLeft + paddingLeft
    let nearestIndex = 0
    let nearestDistance = Number.POSITIVE_INFINITY

    slideNodes.forEach((node, idx) => {
      const distance = Math.abs(node.offsetLeft - referenceLeft)
      if (distance < nearestDistance) {
        nearestDistance = distance
        nearestIndex = idx
      }
    })

    setActiveSlideIndex(nearestIndex)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!project) {
      setLightboxSlideIndex(null)
      setIsNotesOpen(false)
      pinnedEndSlideRef.current = null
      return
    }

    if (track) {
      track.scrollLeft = 0
    }
    pinnedEndSlideRef.current = null
    setActiveSlideIndex(0)
    setLightboxSlideIndex(null)

    const raf = window.requestAnimationFrame(() => {
      updateSliderState()
    })

    const onResize = () => updateSliderState()
    window.addEventListener('resize', onResize)
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [project?.id, updateSliderState])

  // Vertical-to-horizontal wheel scrubbing with edge scroll release
  useEffect(() => {
    const trackEl = trackRef.current
    if (!trackEl || !project) return

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      if (trackEl.scrollWidth <= trackEl.clientWidth + 1) return

      const atLeftEdge = event.deltaY < 0 && trackEl.scrollLeft <= 1
      const atRightEdge =
        event.deltaY > 0 && trackEl.scrollLeft + trackEl.clientWidth >= trackEl.scrollWidth - 1
      if (atLeftEdge || atRightEdge) return

      event.preventDefault()
      trackEl.scrollLeft += event.deltaY * 1.15
    }

    trackEl.addEventListener('wheel', onWheel, { passive: false })
    return () => trackEl.removeEventListener('wheel', onWheel)
  }, [project?.id])

  const scrollToSlide = useCallback((index: number, withSound = false) => {
    const track = trackRef.current
    if (!track) return

    const slideNodes = track.querySelectorAll<HTMLElement>('[data-slide-card]')
    const clampedIndex = Math.max(0, Math.min(index, slideNodes.length - 1))
    const target = slideNodes[clampedIndex]
    if (!target) return

    if (withSound) {
      playSoundCue('snap')
    }

    const paddingLeft = Number.parseFloat(window.getComputedStyle(track).paddingLeft) || 0
    const targetLeft = Math.max(0, target.offsetLeft - paddingLeft)
    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth)

    if (targetLeft > maxScrollLeft + 8) {
      pinnedEndSlideRef.current = clampedIndex
      setActiveSlideIndex(clampedIndex)
    } else {
      pinnedEndSlideRef.current = null
    }

    track.scrollTo({
      left: Math.min(targetLeft, maxScrollLeft),
      behavior: 'smooth',
    })
  }, [])

  useEffect(() => {
    if (!project || isAboutOpen || isCommandOpen || lightboxSlideIndex !== null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return

      const target = event.target
      if (target instanceof HTMLElement) {
        const tag = target.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) {
          return
        }
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        if (activeSlideIndex > 0) {
          scrollToSlide(activeSlideIndex - 1, true)
        }
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        if (activeSlideIndex < project.slides.length - 1) {
          scrollToSlide(activeSlideIndex + 1, true)
        }
      } else if (event.key === '[') {
        event.preventDefault()
        if (prevProject) {
          playSoundCue('snap')
          onSelectProject(prevProject.id)
        }
      } else if (event.key === ']') {
        event.preventDefault()
        if (nextProject) {
          playSoundCue('snap')
          onSelectProject(nextProject.id)
        }
      } else if (event.key === 'n' || event.key === 'N') {
        event.preventDefault()
        toggleNotes()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    project,
    isAboutOpen,
    isCommandOpen,
    lightboxSlideIndex,
    activeSlideIndex,
    prevProject,
    nextProject,
    scrollToSlide,
    onSelectProject,
    toggleNotes,
  ])

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current
    if (!track || event.button !== 0) return

    dragStateRef.current = {
      isDown: true,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      didDrag: false,
    }

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const state = dragStateRef.current
      if (!state.isDown || !trackRef.current) return

      const deltaX = moveEvent.clientX - state.startX
      if (Math.abs(deltaX) > 6 && !state.didDrag) {
        state.didDrag = true
        setIsDragging(true)
      }
      trackRef.current.scrollLeft = state.startScrollLeft - deltaX
    }

    const handleMouseUp = () => {
      dragStateRef.current.isDown = false
      setIsDragging(false)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }

  const handleSlideClick = (index: number) => {
    if (dragStateRef.current.didDrag) {
      dragStateRef.current.didDrag = false
      return
    }
    if (index !== activeSlideIndex) {
      scrollToSlide(index, true)
    } else {
      playSoundCue('open')
      setLightboxSlideIndex(index)
    }
  }

  const desktopRoleCells = project
    ? [0, 1, 2].flatMap((row) => [
        { item: project.techRoles[row] ?? null, row, col: 0 },
        { item: project.credits[row] ?? null, row, col: 1 },
      ])
    : []

  const mobileRoleItems = project ? [...project.techRoles, ...project.credits] : []
  const currentSlide =
    project && project.slides.length > 0
      ? project.slides[Math.min(activeSlideIndex, project.slides.length - 1)]
      : null
  const formattedSlideIndex = String(activeSlideIndex + 1).padStart(2, '0')
  const formattedSlideTotal = project ? String(project.slides.length).padStart(2, '0') : '00'
  const showPrevChevron = canScrollLeft || activeSlideIndex > 0
  const showNextChevron =
    project !== null && (canScrollRight || activeSlideIndex < project.slides.length - 1)

  return (
    <AnimatePresence initial={false}>
      {project ? (
        <motion.section
          key="project-detail-shell"
          ref={sectionRef}
          tabIndex={-1}
          aria-label={`${project.title} project details`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="w-full overflow-hidden border-b border-[#DEDEDE] bg-white outline-none"
        >
          <div
            ref={headerRef}
            tabIndex={-1}
            className="outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
          >
            {/* Desktop Header Bar */}
            <header className="hidden lg:flex h-[clamp(96px,6vw,136px)] w-full border-b border-[#DEDEDE] bg-white">
              <HomeMonogramButton
                onClick={onClose}
                className="w-[clamp(96px,6vw,136px)] shrink-0 border-r border-[#DEDEDE]"
              />

              <ProjectNavArrowButton
                direction="prev"
                target={prevProject}
                onSelect={onSelectProject}
                className="w-[clamp(80px,5.6vw,124px)] shrink-0 border-r border-[#DEDEDE]"
              />

              <ProjectNavArrowButton
                direction="next"
                target={nextProject}
                onSelect={onSelectProject}
                className="w-[clamp(80px,5.6vw,124px)] shrink-0 border-r border-[#DEDEDE]"
              />

              <div className="flex-1 min-w-0 bg-[#F9F7F7] border-r border-[#DEDEDE] px-5 xl:px-7 flex items-center gap-3.5 overflow-hidden">
                <motion.div
                  layoutId={enableSharedLayout ? `project-emblem-${project.id}` : undefined}
                  transition={EMBLEM_LAYOUT_SPRING}
                  className="w-10 h-10 xl:w-12 xl:h-12 shrink-0 flex items-center justify-center"
                >
                  <img
                    src={project.imageSrc}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="w-full h-full object-contain select-none"
                  />
                </motion.div>
                <div className="min-w-0 hidden xl:flex flex-col gap-0.5">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F1116]/65 truncate">
                    {project.discipline}
                  </span>
                  <span className="font-serif italic text-[14px] text-[#0F1116]/80 truncate">
                    {project.title}
                  </span>
                </div>
              </div>

              <div className="w-[clamp(88px,5.8vw,128px)] shrink-0 bg-white border-r border-[#DEDEDE] flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={project.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="font-serif italic font-semibold text-[clamp(15px,1vw,20px)] text-[#0F1116]"
                  >
                    {project.year}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div
                className="w-[clamp(36px,2.2vw,48px)] shrink-0 border-r border-[#DEDEDE] flex items-center justify-center transition-colors duration-300"
                style={{
                  backgroundColor: project.accentColor,
                  color: project.accentTextColor,
                }}
              >
                <span className="-rotate-90 font-serif italic font-semibold text-[clamp(13px,0.9vw,18px)] tracking-[0.02em] select-none whitespace-nowrap">
                  role
                </span>
              </div>

              <div className="w-[clamp(400px,28vw,610px)] shrink-0 border-r border-[#DEDEDE] grid grid-cols-2 grid-rows-3 bg-white">
                {desktopRoleCells.map(({ item, row, col }) => {
                  const borderClasses = `${row < 2 ? 'border-b border-[#DEDEDE]' : ''} ${
                    col === 0 ? 'border-r border-[#DEDEDE]' : ''
                  }`

                  return (
                    <div
                      key={`${col}-${row}`}
                      className={`px-2.5 xl:px-4 flex items-center min-w-0 overflow-hidden ${borderClasses}`}
                    >
                      {item ? (
                        <motion.div
                          key={`${project.id}-${col}-${row}`}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.24,
                            delay: row * 0.055 + col * 0.04,
                            ease: EASE_OUT_EXPO,
                          }}
                          className="w-full min-w-0"
                        >
                          <RoleCellContent item={item} accentColor={project.accentColor} />
                        </motion.div>
                      ) : null}
                    </div>
                  )
                })}
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() =>
                  track('project_launch_clicked', { project: project.slug, title: project.title })
                }
                aria-label={`Launch ${project.title} live website`}
                className="w-[clamp(124px,7.8vw,176px)] shrink-0 flex items-center justify-center transition-colors duration-300 group relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F1116]"
                style={{
                  backgroundColor: project.accentColor,
                  color: project.accentTextColor,
                }}
              >
                <span className="font-serif italic font-bold text-[clamp(17px,1.15vw,22px)] tracking-[-0.01em] transition-transform duration-200 group-hover:-translate-y-0.5">
                  launch
                </span>
              </a>
            </header>

            {/* Tablet & Mobile Header */}
            <header className="lg:hidden w-full bg-white">
              <div className="h-[64px] sm:h-[72px] flex items-stretch border-b border-[#DEDEDE]">
                <HomeMonogramButton
                  onClick={onClose}
                  className="w-[64px] sm:w-[76px] shrink-0 border-r border-[#DEDEDE]"
                />

                <ProjectNavArrowButton
                  direction="prev"
                  target={prevProject}
                  onSelect={onSelectProject}
                  className="w-[52px] sm:w-[68px] shrink-0 border-r border-[#DEDEDE]"
                />

                <ProjectNavArrowButton
                  direction="next"
                  target={nextProject}
                  onSelect={onSelectProject}
                  className="w-[52px] sm:w-[68px] shrink-0 border-r border-[#DEDEDE]"
                />

                <div className="flex-1 min-w-0 bg-[#F9F7F7] border-r border-[#DEDEDE]" />

                <div className="px-3 sm:px-4 shrink-0 bg-white border-r border-[#DEDEDE] flex items-center justify-center">
                  <span className="font-serif italic font-semibold text-[13px] sm:text-[14px] text-[#0F1116]">
                    {project.year}
                  </span>
                </div>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() =>
                    track('project_launch_clicked', { project: project.slug, title: project.title })
                  }
                  aria-label={`Launch ${project.title} live website`}
                  className="px-4 sm:px-6 shrink-0 flex items-center justify-center font-serif italic font-bold text-[15px] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F1116]"
                  style={{
                    backgroundColor: project.accentColor,
                    color: project.accentTextColor,
                  }}
                >
                  launch
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={`Close ${project.title}`}
                  className="w-[52px] sm:w-[64px] shrink-0 border-l border-[#DEDEDE] bg-white flex items-center justify-center text-[#0F1116] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
                >
                  <X strokeWidth={1.3} className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div
                className="md:hidden py-4 px-5 text-center border-b border-[#DEDEDE] transition-colors duration-300"
                style={{
                  backgroundColor: project.accentColor,
                  color: project.accentTextColor,
                }}
              >
                <h1 className="font-serif italic font-normal text-[28px] leading-tight">
                  {project.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[#DEDEDE] bg-white">
                {mobileRoleItems.map((item, idx) => (
                  <div
                    key={`${project.id}-m-${idx}`}
                    className="px-4 py-2.5 border-b border-[#DEDEDE] last:border-b-0 sm:odd:border-r sm:nth-last-2:border-b-0"
                  >
                    <RoleCellContent item={item} accentColor={project.accentColor} />
                  </div>
                ))}
              </div>
            </header>
          </div>

          {/* Main Stage: Vertical Accent Sidebar + Horizontal Screenshot Slider */}
          <div className="flex w-full items-stretch">
            <div
              className="hidden md:flex w-[76px] lg:w-[clamp(96px,6vw,136px)] shrink-0 items-center justify-center overflow-hidden transition-colors duration-300"
              style={{
                backgroundColor: project.accentColor,
                color: project.accentTextColor,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.h1
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  className="-rotate-90 font-serif italic font-normal text-[22px] lg:text-[clamp(24px,1.65vw,32px)] tracking-[-0.01em] whitespace-nowrap select-none"
                >
                  {project.title}
                </motion.h1>
              </AnimatePresence>
            </div>

            <div className="flex-1 min-w-0 bg-[#58595B] text-[#FFFFFF] flex flex-col">
              <div className="relative group/slider">
                <div
                  ref={trackRef}
                  onScroll={updateSliderState}
                  onMouseDown={handleMouseDown}
                  className={`flex items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar p-2.5 sm:p-3 min-h-[250px] sm:min-h-[404px] md:min-h-[484px] lg:min-h-[calc(min(71vh,675px)+24px)] xl:min-h-[calc(min(72vh,690px)+24px)] cursor-grab active:cursor-grabbing select-none ${
                    isDragging ? 'snap-none' : 'snap-x snap-proximity'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                      className="flex items-center gap-2.5 sm:gap-3 shrink-0"
                    >
                      {project.slides.map((slide, index) => {
                        const format = slide.format ?? project.slideFormat ?? 'standard'
                        return (
                          <ProjectSlideCard
                            key={slide.src}
                            slide={slide}
                            fallbackFormat={format}
                            accentColor={project.accentColor}
                            accentTextColor={project.accentTextColor}
                            isActive={index === activeSlideIndex}
                            isPausedExternally={isLightboxOpen}
                            onClick={() => handleSlideClick(index)}
                            onMediaMeasured={updateSliderState}
                          />
                        )
                      })}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {showPrevChevron ? (
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeSlideIndex - 1, true)}
                    aria-label="Previous screenshot"
                    style={{ color: '#FFFFFF' }}
                    className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#0F1116]/75 hover:bg-[#0F1116] text-[#FFFFFF] backdrop-blur-sm absolute left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover/slider:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ChevronLeft
                      strokeWidth={1.75}
                      color="#FFFFFF"
                      className="w-5 h-5"
                      aria-hidden="true"
                    />
                  </button>
                ) : null}

                {showNextChevron ? (
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeSlideIndex + 1, true)}
                    aria-label="Next screenshot"
                    style={{ color: '#FFFFFF' }}
                    className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#0F1116]/75 hover:bg-[#0F1116] text-[#FFFFFF] backdrop-blur-sm absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover/slider:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ChevronRight
                      strokeWidth={1.75}
                      color="#FFFFFF"
                      className="w-5 h-5"
                      aria-hidden="true"
                    />
                  </button>
                ) : null}
              </div>

              {currentSlide ? (
                <div className="border-t border-white/12 bg-[#505154] px-3.5 sm:px-5 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                  {/* Caption + mobile counter/notes/fullscreen cluster */}
                  <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0 flex-1">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span
                        className="w-2.5 h-[2px] shrink-0"
                        style={{ backgroundColor: project.accentColor }}
                        aria-hidden="true"
                      />
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                          key={`${project.id}-${activeSlideIndex}`}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                          className="font-serif italic text-[13px] sm:text-[14.5px] leading-snug text-white/92 truncate"
                        >
                          {currentSlide.caption}
                        </motion.p>
                      </AnimatePresence>
                    </div>

                    <div className="flex sm:hidden items-center gap-2 shrink-0">
                      <span
                        className="font-sans tabular-nums text-[12px] tracking-[0.1em] text-white/70 select-none"
                        aria-label={`Frame ${activeSlideIndex + 1} of ${project.slides.length}`}
                      >
                        {formattedSlideIndex} / {formattedSlideTotal}
                      </span>
                      <button
                        type="button"
                        onClick={toggleNotes}
                        aria-expanded={isNotesOpen}
                        aria-label={isNotesOpen ? "Hide director's notes" : "Show director's notes"}
                        style={{ color: '#FFFFFF' }}
                        className={`h-7 px-2 rounded-[3px] inline-flex items-center gap-1 text-[11px] font-sans font-medium text-[#FFFFFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                          isNotesOpen ? 'bg-white/15' : 'hover:bg-white/10'
                        }`}
                      >
                        <BookOpen size={13} strokeWidth={1.75} color="#FFFFFF" aria-hidden="true" />
                        <span className="text-[#FFFFFF]">Notes</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSoundCue('open')
                          setLightboxSlideIndex(activeSlideIndex)
                        }}
                        aria-label={`Inspect ${currentSlide.caption} fullscreen`}
                        title="Inspect fullscreen"
                        style={{ color: '#FFFFFF' }}
                        className="w-7 h-7 rounded-[3px] flex items-center justify-center text-[#FFFFFF] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <Maximize2
                          size={14}
                          strokeWidth={1.75}
                          color="#FFFFFF"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Pagination pills + desktop counter/notes/fullscreen controls */}
                  <div className="flex items-center justify-center sm:justify-end gap-3.5 shrink-0">
                    {project.slides.length > 1 ? (
                      <div
                        className="flex items-center justify-center gap-1.5"
                        role="tablist"
                        aria-label="Project screenshots"
                      >
                        {project.slides.map((slide, index) => {
                          const isActive = index === activeSlideIndex
                          return (
                            <button
                              key={slide.src}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              aria-label={`View screenshot ${index + 1}: ${slide.caption}`}
                              onClick={() => scrollToSlide(index, true)}
                              style={{
                                backgroundColor: isActive ? project.accentColor : undefined,
                              }}
                              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                                isActive ? 'w-7' : 'w-2 bg-white/35 hover:bg-white/60'
                              }`}
                            />
                          )
                        })}
                      </div>
                    ) : null}

                    <div className="hidden sm:flex items-center gap-2.5 shrink-0">
                      <span
                        className="font-sans tabular-nums text-[12px] tracking-[0.1em] text-white/70 select-none"
                        aria-label={`Frame ${activeSlideIndex + 1} of ${project.slides.length}`}
                      >
                        {formattedSlideIndex} / {formattedSlideTotal}
                      </span>
                      <button
                        type="button"
                        onClick={toggleNotes}
                        aria-expanded={isNotesOpen}
                        aria-label={isNotesOpen ? "Hide director's notes" : "Show director's notes"}
                        title="Director's Notes (N)"
                        style={{ color: '#FFFFFF' }}
                        className={`h-7 px-2.5 rounded-[3px] inline-flex items-center gap-1.5 text-[11px] font-sans font-medium tracking-[0.04em] text-[#FFFFFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                          isNotesOpen ? 'bg-white/18' : 'hover:bg-white/10'
                        }`}
                      >
                        <BookOpen size={13} strokeWidth={1.75} color="#FFFFFF" aria-hidden="true" />
                        <span className="text-[#FFFFFF]">Notes</span>
                        {isNotesOpen ? (
                          <span
                            className="w-1.5 h-1.5 rounded-full shrink-0"
                            style={{ backgroundColor: project.accentColor }}
                            aria-hidden="true"
                          />
                        ) : null}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSoundCue('open')
                          setLightboxSlideIndex(activeSlideIndex)
                        }}
                        aria-label={`Inspect ${currentSlide.caption} fullscreen`}
                        title="Inspect fullscreen"
                        style={{ color: '#FFFFFF' }}
                        className="w-7 h-7 rounded-[3px] flex items-center justify-center text-[#FFFFFF] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <Maximize2
                          size={14}
                          strokeWidth={1.75}
                          color="#FFFFFF"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <DirectorsNotesPanel project={project} isOpen={isNotesOpen} />

          <SlideLightbox
            isOpen={lightboxSlideIndex !== null}
            project={project}
            slideIndex={lightboxSlideIndex ?? activeSlideIndex}
            onChangeSlide={(nextIdx) => {
              playSoundCue('snap')
              setLightboxSlideIndex(nextIdx)
              scrollToSlide(nextIdx)
            }}
            onClose={() => {
              playSoundCue('close')
              setLightboxSlideIndex(null)
            }}
          />
        </motion.section>
      ) : null}
    </AnimatePresence>
  )
}
