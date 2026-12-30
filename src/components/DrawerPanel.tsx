import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { Mail, X, Youtube } from 'lucide-react'
import type { AboutDrawerContent, StudioFooterLink } from '../data/gridData'

interface DrawerPanelProps {
  isOpen: boolean
  content: AboutDrawerContent
  isMobile: boolean
  onClose: () => void
  footerLinks: StudioFooterLink[]
}

export const DRAWER_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 34,
  mass: 0.9,
}

function XGlyph() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function TikTokGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[22px] h-[22px]"
      aria-hidden="true"
    >
      <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
    </svg>
  )
}

function renderFooterIcon(icon: StudioFooterLink['icon']) {
  switch (icon) {
    case 'email':
      return <Mail strokeWidth={1.6} className="w-[22px] h-[22px]" aria-hidden="true" />
    case 'youtube':
      return <Youtube strokeWidth={1.6} className="w-[22px] h-[22px]" aria-hidden="true" />
    case 'x':
      return <XGlyph />
    case 'tiktok':
      return <TikTokGlyph />
  }
}

export function DrawerPanel({
  isOpen,
  content,
  isMobile,
  onClose,
  footerLinks,
}: DrawerPanelProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      const raf = window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus({ preventScroll: true })
      })
      return () => window.cancelAnimationFrame(raf)
    }
  }, [isOpen])

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -380) {
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <div key="drawer-root">
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-30 bg-[#0F1116]/[0.05] cursor-pointer"
          />

          <motion.aside
            key="drawer-surface"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-headline"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={DRAWER_SPRING}
            drag={isMobile ? 'x' : false}
            dragConstraints={{ left: -320, right: 0 }}
            dragElastic={{ left: 0.15, right: 0.04 }}
            onDragEnd={isMobile ? handleDragEnd : undefined}
            className="fixed top-0 left-0 z-40 h-[100dvh] w-full md:w-[62vw] md:max-w-[520px] lg:w-[40vw] lg:max-w-[560px] lg:min-w-[400px] bg-white border-r border-[#E5E7EB] shadow-[8px_0_30px_rgba(15,17,22,0.06)] flex flex-col justify-between"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close about panel"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-10 w-11 h-11 flex items-center justify-center text-[#0F1116]/80 hover:text-[#0F1116] transition-transform duration-200 hover:rotate-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
            >
              <X strokeWidth={1.15} className="w-7 h-7" aria-hidden="true" />
            </button>

            <div className="flex-1 overflow-y-auto px-7 pt-10 pb-8 sm:px-11 sm:pt-12 sm:pb-10">
              <div className="text-[11px] font-sans font-medium uppercase tracking-[0.16em] text-[#0F1116]/45 mb-3 flex items-center gap-2">
                <span
                  className="inline-block w-3 h-[2px] bg-[#FFEA00]"
                  aria-hidden="true"
                />
                <span>{content.eyebrow}</span>
              </div>

              <h2
                id="drawer-headline"
                className="font-serif text-[32px] sm:text-[40px] font-medium leading-[1.14] tracking-[-0.02em] text-[#0F1116] pr-12 mb-7"
              >
                {content.headline}
              </h2>

              <div className="font-serif text-[15px] sm:text-[15.5px] leading-[1.72] text-[#0F1116]/85 space-y-5">
                {content.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <footer
              aria-label="FeelGood Studio quick actions"
              className="shrink-0 grid grid-cols-4 border-t border-[#E5E7EB] bg-white pb-[env(safe-area-inset-bottom)]"
            >
              {footerLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer noopener' : undefined}
                  aria-label={link.label}
                  title={link.label}
                  className="h-[84px] sm:h-[96px] flex items-center justify-center border-r last:border-r-0 border-[#E5E7EB] text-[#0F1116] relative group transition-colors duration-200 hover:bg-[#FFEA00]/20 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
                >
                  {renderFooterIcon(link.icon)}
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00AEFF] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </footer>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
