import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { EASE_OUT_EXPO } from '../constants/motion'
import type { ProjectTileItem } from '../data/gridData'
import { useFocusTrap } from '../hooks/useFocusTrap'

interface SlideLightboxProps {
  isOpen: boolean
  project: ProjectTileItem
  slideIndex: number
  onChangeSlide: (index: number) => void
  onClose: () => void
}

export function SlideLightbox({
  isOpen,
  project,
  slideIndex,
  onChangeSlide,
  onClose,
}: SlideLightboxProps) {
  const [isZoomed, setIsZoomed] = useState(false)
  const [prefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const lightboxRef = useRef<HTMLDivElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useFocusTrap(lightboxRef, isOpen)

  const slides = project.slides
  const safeIndex = Math.max(0, Math.min(slideIndex, Math.max(0, slides.length - 1)))
  const currentSlide = slides[safeIndex]
  const isVideo = currentSlide?.kind === 'video'
  const canNavigate = slides.length > 1

  useEffect(() => {
    setIsZoomed(false)
  }, [safeIndex, isOpen])

  useEffect(() => {
    if (!isOpen) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const raf = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true })
    })

    return () => {
      window.cancelAnimationFrame(raf)
      const prev = previousFocusRef.current
      previousFocusRef.current = null
      window.requestAnimationFrame(() => {
        prev?.focus({ preventScroll: true })
      })
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) return

      if (event.key === 'ArrowLeft' && canNavigate) {
        event.preventDefault()
        onChangeSlide((safeIndex - 1 + slides.length) % slides.length)
      } else if (event.key === 'ArrowRight' && canNavigate) {
        event.preventDefault()
        onChangeSlide((safeIndex + 1) % slides.length)
      } else if ((event.key === 'z' || event.key === 'Z') && !isVideo) {
        event.preventDefault()
        setIsZoomed((zoomed) => !zoomed)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, canNavigate, isVideo, onChangeSlide, onClose, safeIndex, slides.length])

  if (typeof document === 'undefined' || !currentSlide) return null

  const formattedCurrent = String(safeIndex + 1).padStart(2, '0')
  const formattedTotal = String(slides.length).padStart(2, '0')

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="slide-lightbox-overlay"
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — ${currentSlide.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-50 bg-[#0F1116]/95 backdrop-blur-md flex flex-col text-white"
        >
          {/* Top Bar */}
          <div className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-6 h-14 sm:h-16 border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="w-2.5 h-[2px] shrink-0"
                style={{ backgroundColor: project.accentColor }}
                aria-hidden="true"
              />
              <span className="font-serif italic text-[16px] sm:text-[18px] text-white truncate">
                {project.title}
              </span>
              <span
                className="font-sans tabular-nums text-[12px] tracking-[0.1em] text-white/60 shrink-0"
                aria-label={`Frame ${safeIndex + 1} of ${slides.length}`}
              >
                {formattedCurrent} / {formattedTotal}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {!isVideo ? (
                <button
                  type="button"
                  onClick={() => setIsZoomed((zoomed) => !zoomed)}
                  aria-pressed={isZoomed}
                  aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
                  style={{ color: '#FFFFFF' }}
                  className="h-9 px-2.5 sm:px-3 rounded-[3px] flex items-center gap-1.5 text-[#FFFFFF]/80 hover:text-[#FFFFFF] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
                >
                  {isZoomed ? (
                    <ZoomOut size={16} strokeWidth={1.75} color="#FFFFFF" aria-hidden="true" />
                  ) : (
                    <ZoomIn size={16} strokeWidth={1.75} color="#FFFFFF" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline font-sans text-[11px] font-medium tracking-[0.06em] uppercase text-[#FFFFFF]">
                    {isZoomed ? 'Fit' : '100%'}
                  </span>
                </button>
              ) : null}

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close fullscreen viewer"
                style={{ color: '#FFFFFF' }}
                className="w-9 h-9 rounded-[3px] flex items-center justify-center text-[#FFFFFF]/80 hover:text-[#FFFFFF] hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
              >
                <X size={20} strokeWidth={1.5} color="#FFFFFF" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Stage Wrapper: Prev/Next stay pinned outside the scrollable viewport */}
          <div className="relative flex-1 min-h-0 flex">
            <div
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  onClose()
                }
              }}
              className="flex-1 min-w-0 min-h-0 flex overflow-auto p-4 sm:p-8"
            >
              {isVideo ? (
                <video
                  key={currentSlide.src}
                  src={currentSlide.sources?.length ? undefined : currentSlide.src}
                  poster={currentSlide.poster}
                  controls
                  playsInline
                  autoPlay={!prefersReducedMotion}
                  loop
                  aria-label={currentSlide.alt}
                  className="block m-auto max-w-[92vw] max-h-[calc(100dvh-160px)] w-auto h-auto rounded-[8px] shadow-2xl bg-black"
                >
                  {currentSlide.sources?.map((source) => (
                    <source key={source.src} src={source.src} type={source.type} />
                  ))}
                </video>
              ) : (
                <motion.img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  draggable={false}
                  initial={{ opacity: 0.4, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  onClick={() => setIsZoomed((zoomed) => !zoomed)}
                  className={
                    isZoomed
                      ? 'block m-auto max-w-none w-[min(180vw,2200px)] h-auto rounded-[6px] shadow-2xl cursor-zoom-out select-none'
                      : 'block m-auto max-w-[92vw] max-h-[calc(100dvh-160px)] w-auto h-auto object-contain rounded-[8px] shadow-2xl cursor-zoom-in select-none'
                  }
                />
              )}
            </div>

            {canNavigate ? (
              <>
                <button
                  type="button"
                  onClick={() => onChangeSlide((safeIndex - 1 + slides.length) % slides.length)}
                  aria-label="Previous frame"
                  style={{ color: '#FFFFFF' }}
                  className="w-11 h-11 rounded-full bg-[#0F1116]/75 hover:bg-white/20 border border-white/15 text-[#FFFFFF] flex items-center justify-center absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
                >
                  <ChevronLeft size={20} strokeWidth={1.75} color="#FFFFFF" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeSlide((safeIndex + 1) % slides.length)}
                  aria-label="Next frame"
                  style={{ color: '#FFFFFF' }}
                  className="w-11 h-11 rounded-full bg-[#0F1116]/75 hover:bg-white/20 border border-white/15 text-[#FFFFFF] flex items-center justify-center absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
                >
                  <ChevronRight size={20} strokeWidth={1.75} color="#FFFFFF" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>

          {/* Bottom Caption Bar */}
          <div className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-t border-white/10">
            <p className="font-serif italic text-[14px] sm:text-[15.5px] text-white/90 min-w-0 truncate">
              {currentSlide.caption}
            </p>
            <div
              className="hidden sm:flex items-center gap-3 text-[11px] font-sans tracking-[0.04em] text-white/45 shrink-0 select-none"
              aria-hidden="true"
            >
              {canNavigate ? <span>← / → navigate</span> : null}
              {!isVideo ? <span>Z zoom</span> : null}
              <span>Esc close</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
