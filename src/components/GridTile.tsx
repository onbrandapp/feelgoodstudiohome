import { memo, useEffect, useState, type FocusEvent, type PointerEvent } from 'react'
import { motion } from 'framer-motion'
import { PLACEHOLDER_ICON_SRC, type GridTileItem } from '../data/gridData'
import { preloadDrawerChunk, preloadProjectAssets } from '../utils/preload'

interface GridTileProps {
  tile: GridTileItem
  isAboveFold: boolean
  isBlurredProject: boolean
  isActiveProject: boolean
  isAboutOpen: boolean
  onProjectHoverStart: (id: string) => void
  onProjectHoverEnd: (id: string) => void
  onSelectLetter: (trigger: HTMLElement | null) => void
  onSelectProject: (projectId: string, trigger: HTMLElement | null) => void
}

const LETTER_EASE = [0.22, 1, 0.36, 1] as const

function isFinePointer(e: PointerEvent<HTMLElement>): boolean {
  return e.pointerType === 'mouse' || e.pointerType === 'pen'
}

export const GridTile = memo(function GridTile({
  tile,
  isAboveFold,
  isBlurredProject,
  isActiveProject,
  isAboutOpen,
  onProjectHoverStart,
  onProjectHoverEnd,
  onSelectLetter,
  onSelectProject,
}: GridTileProps) {
  const [isLetterHovered, setIsLetterHovered] = useState(false)

  useEffect(() => {
    if (isAboutOpen) {
      setIsLetterHovered(false)
    }
  }, [isAboutOpen])

  if (tile.type === 'placeholder') {
    return (
      <div
        className="relative w-full h-full bg-white overflow-hidden flex items-center justify-center select-none"
        aria-label={tile.label}
      >
        <img
          src={PLACEHOLDER_ICON_SRC}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="w-[44%] h-[44%] max-w-[136px] max-h-[136px] object-contain pointer-events-none select-none"
        />
      </div>
    )
  }

  if (tile.type === 'letter') {
    const handlePointerEnter = (e: PointerEvent<HTMLButtonElement>) => {
      preloadDrawerChunk()
      if (isFinePointer(e)) setIsLetterHovered(true)
    }

    const handlePointerLeave = (e: PointerEvent<HTMLButtonElement>) => {
      if (isFinePointer(e)) setIsLetterHovered(false)
    }

    const handleFocus = (e: FocusEvent<HTMLButtonElement>) => {
      preloadDrawerChunk()
      if (e.currentTarget.matches(':focus-visible')) {
        setIsLetterHovered(true)
      }
    }

    const handleBlur = () => {
      setIsLetterHovered(false)
    }

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      setIsLetterHovered(false)
      onSelectLetter(e.currentTarget)
    }

    return (
      <button
        type="button"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={handleClick}
        aria-label={`${tile.letter} — About`}
        aria-expanded={isAboutOpen}
        className="relative w-full h-full bg-white overflow-hidden flex items-center justify-center select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
      >
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          initial={false}
          animate={{
            x: isLetterHovered ? '-18%' : '0%',
            y: isLetterHovered ? '-20%' : '0%',
          }}
          transition={{ duration: 0.3, ease: LETTER_EASE }}
        >
          <motion.span
            className="font-sans font-normal text-[#0F1116] leading-none text-[clamp(3.75rem,7vw,7.25rem)]"
            initial={false}
            animate={{ scale: isLetterHovered ? 0.54 : 1 }}
            transition={{ duration: 0.3, ease: LETTER_EASE }}
          >
            {tile.letter}
          </motion.span>
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none translate-x-[6%] translate-y-[26%]">
          <motion.div
            initial={false}
            animate={{
              opacity: isLetterHovered ? 1 : 0,
              y: isLetterHovered ? 0 : 12,
            }}
            transition={{ duration: 0.24, ease: LETTER_EASE }}
            className="bg-[#FFEA00] text-[#0F1116] font-sans font-bold text-[15px] sm:text-[17px] lg:text-[19px] tracking-[-0.01em] px-3.5 py-1.5 rounded-[2px] whitespace-nowrap pointer-events-none"
          >
            {tile.hoverLabel}
          </motion.div>
        </div>

        {tile.id === 'letter-f' ? (
          <span
            aria-hidden="true"
            className="fg-touch-affordance pointer-events-none absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 items-center gap-1 bg-[#FFEA00] text-[#0F1116] font-sans font-bold text-[10px] tracking-[0.04em] px-2 py-0.5 rounded-[2px] leading-tight"
          >
            {tile.hoverLabel}
          </span>
        ) : null}
      </button>
    )
  }

  // Active open project tile: display minimal hairline diagonal X to close
  if (isActiveProject) {
    return (
      <button
        type="button"
        onClick={(e) => onSelectProject(tile.id, e.currentTarget)}
        aria-label={`Close ${tile.title}`}
        aria-expanded={true}
        className="relative w-full h-full bg-white overflow-hidden flex items-center justify-center select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
          className="w-[58%] h-[58%] pointer-events-none"
        >
          <path
            d="M16 16 L84 84 M84 16 L16 84"
            stroke="#374151"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </button>
    )
  }

  // Normal project image tile: blur siblings only, no scale/opacity/overlay
  const handleProjectEnter = (e: PointerEvent<HTMLButtonElement>) => {
    preloadProjectAssets(tile)
    if (isFinePointer(e)) onProjectHoverStart(tile.id)
  }

  const handleProjectLeave = (e: PointerEvent<HTMLButtonElement>) => {
    if (isFinePointer(e)) onProjectHoverEnd(tile.id)
  }

  const handleProjectFocus = () => {
    preloadProjectAssets(tile)
  }

  const sizes = tile.imageSizes ?? '(min-width: 1024px) 16vw, (min-width: 768px) 26vw, 40vw'

  return (
    <button
      type="button"
      onPointerEnter={handleProjectEnter}
      onPointerLeave={handleProjectLeave}
      onFocus={handleProjectFocus}
      onClick={(e) => onSelectProject(tile.id, e.currentTarget)}
      aria-label={`View ${tile.title}`}
      aria-expanded={false}
      className="relative w-full h-full bg-white overflow-hidden flex items-center justify-center p-4 sm:p-5 lg:p-6 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
    >
      <div
        className={`${tile.imageSizeClass} flex items-center justify-center pointer-events-none`}
      >
        <picture className="w-full h-full flex items-center justify-center">
          <source type="image/avif" srcSet={tile.imageAvifSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={tile.imageWebpSrcSet} sizes={sizes} />
          <img
            src={tile.imageSrc}
            alt={tile.imageAlt}
            draggable={false}
            loading={isAboveFold ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={isAboveFold ? 'high' : 'auto'}
            style={{
              filter: isBlurredProject ? 'blur(6px)' : 'blur(0px)',
            }}
            className="w-full h-full max-w-full max-h-full object-contain select-none transition-[filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[filter]"
          />
        </picture>
      </div>
    </button>
  )
})
