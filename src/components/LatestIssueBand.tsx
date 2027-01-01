import { track } from '@vercel/analytics'
import { ArrowUpRight, BookOpen, Download } from 'lucide-react'
import { UPCOMING_JOURNAL_SCHEDULE, type JournalIssue, type JournalStatTone } from '../data/journal'
import { playSoundCue } from '../utils/sound'
import { JournalPageCanvas } from './JournalPageCanvas'
import { JournalScheduleCalendar } from './JournalScheduleCalendar'

interface LatestIssueBandProps {
  issue: JournalIssue
  onOpenReadingRoom: (slug: string) => void
  onPrefetchJournal?: () => void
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

export function LatestIssueBand({
  issue,
  onOpenReadingRoom,
  onPrefetchJournal,
}: LatestIssueBandProps) {
  const coverPage = issue.pages[0]

  return (
    <section
      aria-label="FeelGood Journal — Latest Issue"
      className="w-full bg-white border-b border-[#DEDEDE]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        {/* Top Swiss hairline header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 sm:mb-10 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: issue.secondaryAccentColor, border: '1px solid #0F1116' }}
              aria-hidden="true"
            />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F1116]">
              FeelGood Journal
            </span>
            <span className="text-[#0F1116]/35" aria-hidden="true">
              /
            </span>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#0F1116]/65">
              {issue.cadence} · {issue.editionLabel} · {issue.publishedDate}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              playSoundCue('open')
              onOpenReadingRoom(issue.slug)
            }}
            onPointerEnter={onPrefetchJournal}
            onFocus={onPrefetchJournal}
            className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F1116] hover:text-[#006EA6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
          >
            <span>All Issues</span>
            <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Main 2-column editorial spread feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Sculptural 3:4 print cover */}
          <div className="lg:col-span-4 xl:col-span-4 flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => {
                playSoundCue('open')
                onOpenReadingRoom(issue.slug)
              }}
              onPointerEnter={onPrefetchJournal}
              onFocus={onPrefetchJournal}
              className="group relative w-full max-w-[280px] sm:max-w-[320px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEFF]"
            >
              <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 shadow-[0_18px_40px_rgba(15,17,22,0.12)] group-hover:shadow-[0_24px_52px_rgba(15,17,22,0.18)]">
                <JournalPageCanvas issue={issue} page={coverPage} compact />
              </div>
              <span className="mt-3 flex items-center justify-between text-[10px] font-sans font-semibold uppercase tracking-[0.12em] text-[#0F1116]/65">
                <span>{issue.trimSize}</span>
                <span>{issue.pageCount} Pages</span>
              </span>
            </button>
          </div>

          {/* Editorial synopsis, metrics, and actions */}
          <div className="lg:col-span-8 xl:col-span-8 flex flex-col gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {issue.themes.map((theme) => (
                  <span
                    key={theme}
                    className="px-2 py-0.5 border border-[#DEDEDE] bg-[#F9F7F7] font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F1116]/75"
                  >
                    {theme}
                  </span>
                ))}
                <span className="font-sans text-[11px] font-medium text-[#0F1116]/65 ml-1">
                  {issue.readingTime}
                </span>
              </div>

              <h2 className="font-sans font-bold tracking-[-0.03em] leading-[1.08] text-[clamp(1.75rem,3.2vw,2.75rem)] text-[#0F1116]">
                {issue.title}
              </h2>
              <p className="mt-2 font-serif italic text-[17px] sm:text-[19px] text-[#0F1116]/75">
                {issue.subtitle}
              </p>
              <p className="mt-4 font-serif text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#0F1116]/80 max-w-[68ch]">
                {issue.executiveThesis}
              </p>
            </div>

            {/* 4 Empirical Findings strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {issue.highlights.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#F9F7F7] border border-[#E5E7EB] px-3.5 py-3"
                  style={{ borderTop: `2.5px solid ${getToneAccent(stat.tone)}` }}
                >
                  <div className="font-sans font-bold text-[20px] sm:text-[22px] leading-none tabular-nums text-[#0F1116]">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 font-sans text-[11px] font-semibold text-[#0F1116] leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  playSoundCue('open')
                  track('journal_reading_room_opened', {
                    issue: issue.slug,
                    source: 'latest_band',
                  })
                  onOpenReadingRoom(issue.slug)
                }}
                onPointerEnter={onPrefetchJournal}
                onFocus={onPrefetchJournal}
                style={{ backgroundColor: '#0F1116', color: '#FFFFFF' }}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F1116] text-white font-sans text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-[#1F2430] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
              >
                <BookOpen size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Open Reading Room</span>
              </button>

              <a
                href={issue.pdfUrl}
                download={issue.pdfFileName}
                onClick={() => {
                  playSoundCue('select')
                  track('journal_pdf_downloaded', { issue: issue.slug, source: 'latest_band' })
                }}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#DEDEDE] bg-white text-[#0F1116] font-sans text-[12px] font-semibold uppercase tracking-[0.12em] hover:bg-[#F9F7F7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00AEFF]"
              >
                <Download size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>Download PDF ({issue.pageCount} pp.)</span>
              </a>
            </div>
          </div>
        </div>

        <JournalScheduleCalendar items={UPCOMING_JOURNAL_SCHEDULE} compact />
      </div>
    </section>
  )
}
