import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { track } from '@vercel/analytics'
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Download,
  Home,
  Maximize2,
  Square,
  X,
} from 'lucide-react'
import { EASE_OUT_EXPO } from '../constants/motion'
import {
  UPCOMING_JOURNAL_SCHEDULE,
  type JournalIssue,
  type JournalPage,
  type JournalStatTone,
} from '../data/journal'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { playSoundCue } from '../utils/sound'
import { JournalPageCanvas } from './JournalPageCanvas'
import { JournalScheduleCalendar } from './JournalScheduleCalendar'

interface JournalReadingRoomProps {
  issue: JournalIssue
  issues: readonly JournalIssue[]
  isDesktop: boolean
  isAboutOpen: boolean
  isCommandOpen: boolean
  onSelectIssue: (slug: string) => void
  onClose: () => void
}

interface PageSpread {
  index: number
  pages: JournalPage[]
  label: string
}

function buildSpreads(pages: JournalPage[], twoUp: boolean): PageSpread[] {
  if (!twoUp) {
    return pages.map((page, index) => ({
      index,
      pages: [page],
      label: `Page ${String(page.pageNumber).padStart(2, '0')}`,
    }))
  }

  const spreads: PageSpread[] = []
  if (pages.length === 0) return spreads

  // Cover solo
  spreads.push({
    index: 0,
    pages: [pages[0]],
    label: 'Cover · 01',
  })

  // Interior two-page spreads (02–03, 04–05, ...)
  for (let i = 1; i < pages.length; i += 2) {
    const pair = pages.slice(i, i + 2)
    const first = String(pair[0].pageNumber).padStart(2, '0')
    const second = pair[1] ? String(pair[1].pageNumber).padStart(2, '0') : null
    spreads.push({
      index: spreads.length,
      pages: pair,
      label: second ? `Pages ${first}–${second}` : `Back · ${first}`,
    })
  }

  return spreads
}

function getToneAccent(tone: JournalStatTone): string {
  switch (tone) {
    case 'crimson':
      return '#C83737'
    case 'gold':
      return '#D4A017'
    case 'blue':
      return '#0088CC'
    case 'ink':
      return '#0F1116'
  }
}

export function JournalReadingRoom({
  issue,
  issues,
  isDesktop,
  isAboutOpen,
  isCommandOpen,
  onSelectIssue,
  onClose,
}: JournalReadingRoomProps) {
  const [preferTwoUp, setPreferTwoUp] = useState(true)
  const [activePageNumber, setActivePageNumber] = useState(1)
  const [fullscreenPageNumber, setFullscreenPageNumber] = useState<number | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const lightboxRef = useRef<HTMLDivElement | null>(null)

  const isTwoUp = isDesktop && preferTwoUp
  const spreads = useMemo(() => buildSpreads(issue.pages, isTwoUp), [issue.pages, isTwoUp])

  useFocusTrap(lightboxRef, fullscreenPageNumber !== null)

  // Reset to cover when switching issues
  useEffect(() => {
    setActivePageNumber(1)
    setFullscreenPageNumber(null)
  }, [issue.slug])

  const activeSpreadIndex = useMemo(() => {
    const idx = spreads.findIndex((spread) =>
      spread.pages.some((p) => p.pageNumber === activePageNumber),
    )
    return idx >= 0 ? idx : 0
  }, [spreads, activePageNumber])

  const activeSpread = spreads[activeSpreadIndex] ?? spreads[0]

  const goToSpread = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(spreads.length - 1, nextIndex))
      const target = spreads[clamped]
      if (!target || target.pages.length === 0) return
      setActivePageNumber(target.pages[0].pageNumber)
      playSoundCue('snap')
    },
    [spreads],
  )

  const goToPage = useCallback((pageNumber: number, scrollToStage = false) => {
    setActivePageNumber(pageNumber)
    playSoundCue('snap')
    if (scrollToStage && stageRef.current) {
      stageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  // Keyboard navigation inside Reading Room
  useEffect(() => {
    if (isAboutOpen || isCommandOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }

      if (fullscreenPageNumber !== null) {
        if (event.key === 'Escape') {
          event.preventDefault()
          setFullscreenPageNumber(null)
          playSoundCue('close')
        } else if (event.key === 'ArrowRight') {
          event.preventDefault()
          setFullscreenPageNumber((prev) =>
            prev !== null ? Math.min(issue.pageCount, prev + 1) : null,
          )
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault()
          setFullscreenPageNumber((prev) => (prev !== null ? Math.max(1, prev - 1) : null))
        }
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goToSpread(activeSpreadIndex + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToSpread(activeSpreadIndex - 1)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    isAboutOpen,
    isCommandOpen,
    fullscreenPageNumber,
    issue.pageCount,
    activeSpreadIndex,
    goToSpread,
  ])

  const fullscreenPage =
    fullscreenPageNumber !== null
      ? (issue.pages.find((p) => p.pageNumber === fullscreenPageNumber) ?? null)
      : null

  return (
    <section
      aria-label="FeelGood Journal reading room"
      className="min-h-[100dvh] w-full bg-white text-[#0F1116]"
    >
      {/* Swiss Hairline Masthead */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#DEDEDE]">
        <div className="flex items-stretch h-[64px] sm:h-[76px] w-full">
          {/* FG Home Button */}
          <button
            type="button"
            onClick={() => {
              playSoundCue('close')
              onClose()
            }}
            aria-label="FG — Return to FeelGood Studio grid"
            className="relative overflow-hidden cursor-pointer group bg-white flex items-center justify-center w-[72px] sm:w-[96px] shrink-0 border-r border-[#DEDEDE] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
          >
            <span className="font-serif font-medium text-[16px] sm:text-[18px] tracking-[-0.04em] text-[#0F1116] transition-all duration-200 group-hover:opacity-0 group-hover:scale-90">
              FG
            </span>
            <span className="absolute inset-0 flex items-center justify-center opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100">
              <Home strokeWidth={1.35} className="w-5 h-5 text-[#0F1116]" aria-hidden="true" />
            </span>
          </button>

          {/* Masthead Title & Issue Metadata */}
          <div className="flex-1 min-w-0 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <BookOpen
                  size={13}
                  strokeWidth={2}
                  className="text-[#0F1116] shrink-0"
                  aria-hidden="true"
                />
                <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0F1116]/65 truncate">
                  FeelGood Journal · {issue.editionLabel} · {issue.publishedDate}
                </span>
              </div>
              <h1 className="font-sans font-bold text-[15px] sm:text-[19px] tracking-[-0.02em] text-[#0F1116] truncate">
                {issue.title}
              </h1>
            </div>

            {/* Desktop Spread / Single toggle */}
            <div className="hidden lg:flex items-center border border-[#DEDEDE] bg-[#F9F7F7]">
              <button
                type="button"
                onClick={() => {
                  setPreferTwoUp(true)
                  playSoundCue('snap')
                }}
                aria-pressed={preferTwoUp}
                aria-label="Two-page print spread view"
                className={`px-3 h-9 inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF] ${
                  preferTwoUp ? 'bg-[#0F1116] text-white' : 'text-[#0F1116]/70 hover:text-[#0F1116]'
                }`}
              >
                <Columns2 size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Spread</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreferTwoUp(false)
                  playSoundCue('snap')
                }}
                aria-pressed={!preferTwoUp}
                aria-label="Single page view"
                className={`px-3 h-9 inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF] ${
                  !preferTwoUp
                    ? 'bg-[#0F1116] text-white'
                    : 'text-[#0F1116]/70 hover:text-[#0F1116]'
                }`}
              >
                <Square size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>Single</span>
              </button>
            </div>
          </div>

          {/* Primary PDF Download CTA */}
          <a
            href={issue.pdfUrl}
            download={issue.pdfFileName}
            onClick={() => {
              playSoundCue('select')
              track('journal_pdf_downloaded', { issue: issue.slug, source: 'reading_room_header' })
            }}
            style={{ backgroundColor: '#0F1116', color: '#FFFFFF' }}
            className="shrink-0 px-4 sm:px-6 flex items-center gap-2 bg-[#0F1116] text-white font-sans text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-[#1F2430] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
          >
            <Download size={15} strokeWidth={1.9} aria-hidden="true" />
            <span className="hidden sm:inline">Download PDF</span>
            <span className="sm:hidden">PDF</span>
          </a>
        </div>

        {/* Bi-Weekly Issue Archive Bar (grows as issues #02, #03... are added) */}
        <div className="border-t border-[#EAEAEA] bg-[#F9F7F7]/80 px-4 sm:px-6 py-2 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F1116]/65 shrink-0">
              Archive ({issues.length})
            </span>
            {issues.map((item) => {
              const isSelected = item.slug === issue.slug
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectIssue(item.slug)}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`px-2.5 py-1 font-sans text-[11px] font-semibold tracking-[0.04em] border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#00AEFF] ${
                    isSelected
                      ? 'bg-[#FFEA00] border-[#0F1116] text-[#0F1116]'
                      : 'bg-white border-[#DEDEDE] text-[#0F1116]/75 hover:border-[#0F1116]'
                  }`}
                >
                  {item.editionLabel} · {item.publishedDate}
                </button>
              )
            })}
          </div>
          <span className="hidden md:inline font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-[#0F1116]/65 whitespace-nowrap">
            New issues published bi-weekly · Use ← / → keys to flip pages
          </span>
        </div>
      </header>

      {/* Interactive Print Spread Reader Stage */}
      <div
        ref={stageRef}
        className="w-full bg-[#F4F3F0] border-b border-[#DEDEDE] py-8 sm:py-10 lg:py-12 px-4 sm:px-8"
      >
        <div className="max-w-[1280px] mx-auto">
          {/* Spread Counter & Fullscreen Trigger */}
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F1116] tabular-nums">
                {activeSpread.label}
              </span>
              <span className="text-[#0F1116]/35" aria-hidden="true">
                ·
              </span>
              <span className="font-serif italic text-[13px] sm:text-[14px] text-[#0F1116]/75 truncate max-w-[220px] sm:max-w-[480px]">
                {activeSpread.pages[0].title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFullscreenPageNumber(activeSpread.pages[0].pageNumber)
                  playSoundCue('open')
                }}
                aria-label={`Inspect page ${activeSpread.pages[0].pageNumber} fullscreen`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DEDEDE] font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F1116] hover:bg-[#F9F7F7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
              >
                <Maximize2 size={13} strokeWidth={1.8} aria-hidden="true" />
                <span className="hidden sm:inline">Inspect</span>
              </button>
            </div>
          </div>

          {/* Spread Frame + Side Arrows */}
          <div className="relative flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => goToSpread(activeSpreadIndex - 1)}
              disabled={activeSpreadIndex === 0}
              aria-label="Previous spread"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center bg-white border border-[#DEDEDE] text-[#0F1116] hover:bg-[#F9F7F7] disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
            >
              <ChevronLeft size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <div className="flex-1 flex justify-center min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${issue.slug}-${activeSpread.index}-${isTwoUp ? '2up' : '1up'}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className={
                    activeSpread.pages.length === 2
                      ? 'relative grid grid-cols-2 w-full max-w-[960px] shadow-[0_24px_60px_rgba(15,17,22,0.16)] bg-white'
                      : 'relative w-full max-w-[500px] shadow-[0_24px_60px_rgba(15,17,22,0.16)] bg-white'
                  }
                >
                  {activeSpread.pages.map((page, idx) => (
                    <button
                      key={page.pageNumber}
                      type="button"
                      onClick={() => {
                        setFullscreenPageNumber(page.pageNumber)
                        playSoundCue('open')
                      }}
                      title={`Inspect page ${page.pageNumber} fullscreen`}
                      className="relative group text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
                    >
                      <JournalPageCanvas
                        issue={issue}
                        page={page}
                        priority={activeSpreadIndex === 0}
                        className={
                          activeSpread.pages.length === 2
                            ? idx === 0
                              ? 'border-r-0'
                              : 'border-l-0'
                            : ''
                        }
                      />
                    </button>
                  ))}

                  {/* Subtle central spine shadow in 2-page print spread mode */}
                  {activeSpread.pages.length === 2 ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/0 via-black/[0.09] to-black/0"
                    />
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => goToSpread(activeSpreadIndex + 1)}
              disabled={activeSpreadIndex === spreads.length - 1}
              aria-label="Next spread"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center bg-white border border-[#DEDEDE] text-[#0F1116] hover:bg-[#F9F7F7] disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
            >
              <ChevronRight size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          {/* Page Filmstrip Scrubber */}
          <nav
            aria-label="Issue page navigation"
            className="mt-6 flex items-center justify-center gap-1.5 flex-wrap"
          >
            {issue.pages.map((page) => {
              const isInActiveSpread = activeSpread.pages.some(
                (p) => p.pageNumber === page.pageNumber,
              )
              return (
                <button
                  key={page.pageNumber}
                  type="button"
                  onClick={() => goToPage(page.pageNumber)}
                  aria-label={`Page ${String(page.pageNumber).padStart(2, '0')} — ${page.title}`}
                  aria-current={isInActiveSpread ? 'true' : undefined}
                  className={`h-8 min-w-[32px] px-2 font-sans text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#00AEFF] ${
                    isInActiveSpread
                      ? 'bg-[#0F1116] border-[#0F1116] text-white'
                      : 'bg-white border-[#DEDEDE] text-[#0F1116]/75 hover:border-[#0F1116]'
                  }`}
                >
                  {String(page.pageNumber).padStart(2, '0')}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Executive Dossier, Empirical Metrics & Interactive Table of Contents */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Executive Thesis, Metrics & Pull Quote */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F1116]/65 mb-2">
                Executive Thesis · {issue.themes.join(' • ')}
              </div>
              <h2 className="font-sans font-bold text-[24px] sm:text-[30px] tracking-[-0.025em] leading-[1.12] text-[#0F1116]">
                {issue.subtitle}
              </h2>
              <p className="mt-4 font-serif text-[16px] leading-[1.75] text-[#0F1116]/85">
                {issue.executiveThesis}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {issue.highlights.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#F9F7F7] border border-[#E5E7EB] p-4"
                  style={{ borderTop: `3px solid ${getToneAccent(stat.tone)}` }}
                >
                  <div className="font-sans font-bold text-[26px] leading-none tabular-nums text-[#0F1116]">
                    {stat.value}
                  </div>
                  <div className="mt-2 font-sans text-[12px] font-semibold text-[#0F1116]">
                    {stat.label}
                  </div>
                  <p className="mt-1 font-sans text-[11.5px] leading-[1.45] text-[#0F1116]/70">
                    {stat.citation}
                  </p>
                </div>
              ))}
            </div>

            <blockquote className="border-l-2 border-[#0F1116] pl-5 py-1">
              <p className="font-serif italic text-[17px] sm:text-[19px] leading-[1.55] text-[#0F1116]">
                “{issue.pullQuote.text}”
              </p>
              <footer className="mt-2 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F1116]/65">
                — {issue.pullQuote.attribution}
              </footer>
            </blockquote>

            <p className="font-sans text-[12px] leading-[1.6] text-[#0F1116]/65 border-t border-[#E5E7EB] pt-5">
              <strong className="text-[#0F1116]">Editorial Note:</strong> {issue.editorialNote}
            </p>
          </div>

          {/* Right: Interactive Table of Contents */}
          <aside className="lg:col-span-5">
            <div className="bg-[#F9F7F7] border border-[#DEDEDE] p-5 sm:p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#DEDEDE]">
                <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F1116]">
                  Table of Contents
                </h3>
                <span className="font-sans text-[11px] font-medium text-[#0F1116]/65">
                  {issue.pageCount} Pages · {issue.readingTime}
                </span>
              </div>

              <ol className="divide-y divide-[#E5E7EB]">
                {issue.tableOfContents.map((entry) => {
                  const isActive = activeSpread.pages.some((p) => p.pageNumber === entry.page)
                  return (
                    <li key={`${entry.section}-${entry.page}`}>
                      <button
                        type="button"
                        onClick={() => goToPage(entry.page, true)}
                        className={`w-full py-2.5 px-2 -mx-2 flex items-baseline justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF] ${
                          isActive ? 'bg-[#FFEA00]/45' : 'hover:bg-white'
                        }`}
                      >
                        <span className="flex items-baseline gap-2.5 min-w-0">
                          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.1em] text-[#006EA6] w-11 shrink-0">
                            {entry.section}
                          </span>
                          <span className="font-sans text-[12.5px] font-medium text-[#0F1116] leading-snug">
                            {entry.title}
                          </span>
                        </span>
                        <span className="font-sans text-[11px] font-bold tabular-nums text-[#0F1116]/65 shrink-0">
                          {String(entry.page).padStart(2, '0')}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>

              <div className="mt-5 pt-4 border-t border-[#DEDEDE]">
                <a
                  href={issue.pdfUrl}
                  download={issue.pdfFileName}
                  onClick={() => {
                    playSoundCue('select')
                    track('journal_pdf_downloaded', { issue: issue.slug, source: 'toc_panel' })
                  }}
                  style={{ backgroundColor: '#0F1116', color: '#FFFFFF' }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#0F1116] text-white font-sans text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-[#1F2430] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
                >
                  <Download size={14} strokeWidth={1.9} aria-hidden="true" />
                  <span>Download Full Issue PDF</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Bi-Weekly Publication Calendar */}
        <div className="mt-14 sm:mt-16 pt-12 border-t border-[#DEDEDE]">
          <JournalScheduleCalendar items={UPCOMING_JOURNAL_SCHEDULE} />
        </div>
      </div>

      {/* Fullscreen Page Inspection Lightbox */}
      <AnimatePresence>
        {fullscreenPage ? (
          <motion.div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Page ${fullscreenPage.pageNumber}: ${fullscreenPage.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setFullscreenPageNumber(null)}
            className="fixed inset-0 z-50 bg-[#0F1116]/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[780px] flex items-center justify-between text-white mb-3"
            >
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                Page {String(fullscreenPage.pageNumber).padStart(2, '0')} /{' '}
                {String(issue.pageCount).padStart(2, '0')} — {fullscreenPage.title}
              </span>
              <button
                type="button"
                onClick={() => setFullscreenPageNumber(null)}
                aria-label="Close fullscreen page viewer"
                className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
              >
                <X size={18} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[760px] max-h-[82dvh] flex items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={() =>
                  setFullscreenPageNumber((p) => (p !== null ? Math.max(1, p - 1) : 1))
                }
                disabled={fullscreenPage.pageNumber <= 1}
                aria-label="Previous page"
                className="w-10 h-10 shrink-0 flex items-center justify-center bg-white/10 border border-white/20 text-white hover:bg-white/20 disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className="w-full max-h-[82dvh] overflow-y-auto shadow-2xl">
                <JournalPageCanvas issue={issue} page={fullscreenPage} priority />
              </div>

              <button
                type="button"
                onClick={() =>
                  setFullscreenPageNumber((p) =>
                    p !== null ? Math.min(issue.pageCount, p + 1) : issue.pageCount,
                  )
                }
                disabled={fullscreenPage.pageNumber >= issue.pageCount}
                aria-label="Next page"
                className="w-10 h-10 shrink-0 flex items-center justify-center bg-white/10 border border-white/20 text-white hover:bg-white/20 disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
