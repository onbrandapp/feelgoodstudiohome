import { useState } from 'react'
import type { JournalIssue, JournalPage, JournalStatTone } from '../data/journal'

interface JournalPageCanvasProps {
  issue: JournalIssue
  page: JournalPage
  priority?: boolean
  compact?: boolean
  className?: string
}

function getToneBarColor(tone: JournalStatTone): string {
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

function getToneTextColor(tone: JournalStatTone): string {
  switch (tone) {
    case 'crimson':
      return '#B91C1C'
    case 'gold':
      return '#9A6B00'
    case 'blue':
      return '#006EA6'
    case 'ink':
      return '#0F1116'
  }
}

function CoverFallback({ issue, compact }: { issue: JournalIssue; compact?: boolean }) {
  return (
    <div className="w-full h-full bg-[#FAF9F6] text-[#0F1116] flex flex-col justify-between p-[7%] select-none">
      {/* Top folio rule */}
      <div>
        <div className="flex items-center justify-between text-[clamp(8px,0.9vw,11px)] font-sans font-medium tracking-[0.08em] text-[#0F1116]/75 pb-2 border-b border-[#0F1116]/25">
          <span>{issue.editionLabel}</span>
          <span>{issue.publishedDate.split(' ').pop()}</span>
        </div>
      </div>

      {/* Sculptural oo cover mark */}
      <div className="flex-1 flex flex-col items-center justify-center gap-3 sm:gap-5 py-2">
        <img
          src="/emblems/feelgood-344.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className={
            compact
              ? 'w-[54%] max-w-[170px] h-auto object-contain drop-shadow-[0_10px_18px_rgba(15,17,22,0.14)]'
              : 'w-[52%] max-w-[230px] h-auto object-contain drop-shadow-[0_14px_24px_rgba(15,17,22,0.16)]'
          }
        />

        <div className="text-center max-w-[92%]">
          <h3
            className={
              compact
                ? 'font-sans font-bold tracking-[-0.03em] leading-[1.04] text-[clamp(16px,2.1vw,26px)] text-[#0F1116]'
                : 'font-sans font-bold tracking-[-0.03em] leading-[1.04] text-[clamp(20px,2.6vw,34px)] text-[#0F1116]'
            }
          >
            {issue.title}
          </h3>
          <p
            className={
              compact
                ? 'mt-1.5 font-sans uppercase tracking-[0.08em] text-[clamp(7px,0.75vw,10px)] text-[#0F1116]/65'
                : 'mt-2 font-sans uppercase tracking-[0.08em] text-[clamp(8px,0.85vw,11px)] text-[#0F1116]/65'
            }
          >
            {issue.subtitle}
          </p>
        </div>
      </div>

      {/* Bottom colophon line */}
      <div className="flex items-end justify-between gap-3 pt-2">
        {!compact ? (
          <p className="text-[7.5px] leading-[1.35] text-[#0F1116]/65 max-w-[54%] hidden sm:block">
            {issue.editorialNote}
          </p>
        ) : (
          <span className="text-[8px] font-sans uppercase tracking-[0.1em] text-[#0F1116]/65">
            {issue.pageCount} Pages
          </span>
        )}
        <span className="font-sans font-medium uppercase tracking-[0.1em] text-[clamp(7px,0.75vw,10px)] text-[#0F1116]/75 whitespace-nowrap">
          {issue.themes.join(' • ')}
        </span>
      </div>
    </div>
  )
}

function EditorialPageFallback({ issue, page }: { issue: JournalIssue; page: JournalPage }) {
  const folio = String(page.pageNumber).padStart(2, '0')
  const isOverview = page.pageNumber === 2

  return (
    <div className="w-full h-full bg-white text-[#0F1116] flex flex-col justify-between p-[6.5%] select-none overflow-hidden">
      {/* Running header */}
      <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-sans font-semibold uppercase tracking-[0.12em] text-[#0F1116]/65 pb-2 border-b border-[#0F1116]/20">
        <span className="truncate">
          FEELGOOD STUDIO • {issue.editionLabel} • {issue.publishedDate.split(' ').pop()}
        </span>
        <span className="shrink-0 ml-2">{page.section}</span>
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col justify-between py-3 sm:py-4 gap-3 overflow-hidden">
        <div>
          <span
            className="inline-block px-2 py-0.5 text-[8px] sm:text-[9px] font-sans font-bold uppercase tracking-[0.12em] text-white mb-2"
            style={{
              backgroundColor:
                page.section === 'REFS'
                  ? '#0F1116'
                  : page.pageNumber % 2 === 0
                    ? '#C83737'
                    : '#0077B6',
            }}
          >
            {page.section}
          </span>
          <h3 className="font-sans font-bold tracking-[-0.025em] leading-[1.12] text-[clamp(14px,1.75vw,24px)] text-[#0F1116]">
            {page.title}
          </h3>
          <p className="mt-2 font-serif text-[clamp(10px,0.95vw,13px)] leading-[1.55] text-[#0F1116]/75">
            {page.summary}
          </p>
        </div>

        {isOverview ? (
          <div className="grid grid-cols-2 gap-2">
            {issue.highlights.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#F9F7F7] border border-[#E5E7EB] p-2 sm:p-2.5"
                style={{ borderTop: `2.5px solid ${getToneBarColor(stat.tone)}` }}
              >
                <div
                  className="font-sans font-bold text-[clamp(13px,1.5vw,20px)] leading-none tabular-nums"
                  style={{ color: getToneTextColor(stat.tone) }}
                >
                  {stat.value}
                </div>
                <div className="mt-1 font-sans font-semibold text-[8.5px] sm:text-[10px] text-[#0F1116]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#F9F7F7] border border-[#E5E7EB] p-3 sm:p-4 space-y-2">
            <div className="flex items-center justify-between text-[8px] font-sans font-semibold uppercase tracking-[0.12em] text-[#0F1116]/65">
              <span>Print Monograph Spread Preview</span>
              <span>{issue.trimSize}</span>
            </div>
            <p className="font-serif italic text-[11px] sm:text-[12px] leading-[1.5] text-[#0F1116]/80">
              “{issue.pullQuote.text}”
            </p>
            <div className="text-[8px] font-sans uppercase tracking-[0.1em] text-[#0F1116]/65">
              — {issue.pullQuote.attribution}
            </div>
          </div>
        )}
      </div>

      {/* Running footer */}
      <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-sans font-semibold uppercase tracking-[0.1em] text-[#0F1116]/65 pt-2 border-t border-[#0F1116]/15">
        <span className="truncate max-w-[65%]">{issue.title}</span>
        <span className="tabular-nums font-bold text-[#0F1116]">{folio}</span>
      </div>
    </div>
  )
}

export function JournalPageCanvas({
  issue,
  page,
  priority = false,
  compact = false,
  className = '',
}: JournalPageCanvasProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const useFallback = failedSrc === page.imageSrc

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden bg-[#FAF9F6] border border-[#DEDEDE] ${className}`}
    >
      {!useFallback ? (
        <img
          src={page.imageSrc}
          alt={page.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onError={() => setFailedSrc(page.imageSrc)}
          className="w-full h-full object-cover select-none"
        />
      ) : page.pageNumber === 1 ? (
        <CoverFallback issue={issue} compact={compact} />
      ) : (
        <EditorialPageFallback issue={issue} page={page} />
      )}
    </div>
  )
}
