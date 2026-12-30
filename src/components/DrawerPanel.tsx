import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import { track } from '@vercel/analytics'
import { Check, Copy, Mail, X, Youtube } from 'lucide-react'
import { DRAWER_SPRING, EASE_OUT_EXPO } from '../constants/motion'
import { STUDIO_EMAIL, type AboutDrawerContent, type StudioFooterLink } from '../data/gridData'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { InquiryForm } from './InquiryForm'

interface DrawerPanelProps {
  isOpen: boolean
  content: AboutDrawerContent
  isMobile: boolean
  onClose: () => void
  footerLinks: StudioFooterLink[]
}

function copyTextFallback(text: string): boolean {
  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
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
  const drawerRef = useRef<HTMLElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const copiedTimerRef = useRef<number | null>(null)

  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [hasCopiedEmail, setHasCopiedEmail] = useState(false)

  useFocusTrap(drawerRef, isOpen)

  const clearTimers = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
      toastTimerRef.current = null
    }
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current)
      copiedTimerRef.current = null
    }
  }, [])

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    setToastMessage(message)
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null)
      toastTimerRef.current = null
    }, 2800)
  }, [])

  const handleCopyEmail = useCallback(async () => {
    let copied = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(STUDIO_EMAIL)
        copied = true
      } else {
        copied = copyTextFallback(STUDIO_EMAIL)
      }
    } catch {
      copied = copyTextFallback(STUDIO_EMAIL)
    }

    if (copied) {
      track('email_copied')
      setHasCopiedEmail(true)
      showToast('Email copied to clipboard')
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current)
      }
      copiedTimerRef.current = window.setTimeout(() => {
        setHasCopiedEmail(false)
        copiedTimerRef.current = null
      }, 2000)
    } else {
      showToast(STUDIO_EMAIL)
    }
  }, [showToast])

  useEffect(() => {
    return () => clearTimers()
  }, [clearTimers])

  useEffect(() => {
    if (isOpen) {
      const raf = window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus({ preventScroll: true })
      })
      return () => window.cancelAnimationFrame(raf)
    }
    clearTimers()
    setToastMessage(null)
    setHasCopiedEmail(false)
  }, [isOpen, clearTimers])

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
            ref={drawerRef}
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

              <div className="mt-9 pt-7 border-t border-[#E5E7EB] space-y-3">
                <div className="border border-[#E5E7EB] bg-[#F9F7F7]/70 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F1116]/45">
                      Direct Email
                    </div>
                    <div className="font-serif italic text-[14px] text-[#0F1116] truncate">
                      {STUDIO_EMAIL}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#E5E7EB] hover:border-[#0F1116] text-[#0F1116] font-sans text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
                  >
                    {hasCopiedEmail ? (
                      <>
                        <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <InquiryForm onToast={showToast} />
              </div>
            </div>

            <div className="relative shrink-0">
              <AnimatePresence>
                {toastMessage ? (
                  <motion.div
                    key="drawer-toast"
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="absolute left-5 right-5 bottom-[calc(100%+12px)] z-20 px-3.5 py-2 bg-[#0F1116] text-white font-sans text-[12px] tracking-[0.01em] shadow-lg flex items-center gap-2 pointer-events-none"
                  >
                    <span className="inline-block w-2 h-2 bg-[#FFEA00] shrink-0" aria-hidden="true" />
                    <span className="truncate">{toastMessage}</span>
                  </motion.div>
                ) : null}
              </AnimatePresence>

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
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
