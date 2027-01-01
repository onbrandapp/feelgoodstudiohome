import { Calendar } from 'lucide-react'
import { JOURNAL_SCHEDULE_DISCLAIMER, type UpcomingJournalIssue } from '../data/journal'

interface JournalScheduleCalendarProps {
  items: readonly UpcomingJournalIssue[]
  compact?: boolean
}

export function JournalScheduleCalendar({ items, compact = false }: JournalScheduleCalendarProps) {
  if (items.length === 0) return null

  return (
    <section
      aria-label="What's Coming — Bi-Weekly Publication Calendar"
      className={compact ? 'mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#E5E7EB]' : 'w-full'}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F1116]/65">
            <Calendar size={13} strokeWidth={1.9} className="text-[#0F1116]" aria-hidden="true" />
            <span>What’s Coming · Bi-Weekly Publication Calendar</span>
          </div>
          {!compact ? (
            <h2 className="mt-1.5 font-sans font-bold text-[22px] sm:text-[26px] tracking-[-0.025em] leading-[1.12] text-[#0F1116]">
              Upcoming Issues (Q1 2027)
            </h2>
          ) : null}
        </div>

        <span className="px-2.5 py-1 border border-[#DEDEDE] bg-[#F9F7F7] font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F1116]/75">
          Every Other Friday · Issues 02–07
        </span>
      </div>

      {/* Swiss Hairline Calendar Grid */}
      <ol
        className={
          compact
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DEDEDE] border border-[#DEDEDE]'
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DEDEDE] border border-[#DEDEDE]'
        }
      >
        {items.map((item, index) => {
          const isNextUp = index === 0
          return (
            <li
              key={item.editionLabel}
              className="relative bg-white flex flex-col justify-between p-4 sm:p-5 transition-colors hover:bg-[#FAF9F6]"
              style={{ borderTop: `3px solid ${item.accentColor}` }}
            >
              {/* Top row: Calendar date block + Edition pill */}
              <div className="flex items-start justify-between gap-3">
                <time
                  dateTime={item.isoDate}
                  className="flex items-stretch border border-[#DEDEDE] bg-[#F9F7F7] shrink-0"
                >
                  <span className="px-2.5 py-1.5 flex flex-col items-center justify-center border-r border-[#DEDEDE] bg-[#0F1116] text-white min-w-[46px]">
                    <span className="font-sans text-[9px] font-bold uppercase tracking-[0.14em] leading-none">
                      {item.monthShort}
                    </span>
                    <span className="mt-1 font-sans text-[18px] font-bold leading-none tabular-nums">
                      {item.day}
                    </span>
                  </span>
                  <span className="px-2.5 py-1.5 flex flex-col justify-center">
                    <span className="font-sans text-[9px] font-bold uppercase tracking-[0.12em] text-[#0F1116]/65 leading-none">
                      {item.weekday}
                    </span>
                    <span className="mt-1 font-sans text-[11px] font-semibold tabular-nums text-[#0F1116] leading-none">
                      {item.year}
                    </span>
                  </span>
                </time>

                <div className="flex flex-col items-end gap-1.5">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-[#0F1116]/70">
                    {item.editionLabel}
                  </span>
                  {isNextUp ? (
                    <span className="px-2 py-0.5 bg-[#FFEA00] border border-[#0F1116] font-sans text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#0F1116]">
                      Next Up
                    </span>
                  ) : (
                    <span className="font-sans text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#0F1116]/65">
                      Scheduled
                    </span>
                  )}
                </div>
              </div>

              {/* Topic & full date */}
              <div className="mt-4 pt-3.5 border-t border-[#EAEAEA]">
                <h3 className="font-sans font-bold text-[16px] sm:text-[17px] tracking-[-0.02em] leading-snug text-[#0F1116]">
                  {item.topic}
                </h3>
                <p className="mt-1 font-serif italic text-[13px] text-[#0F1116]/70">
                  {item.dateLabel}
                </p>
              </div>
            </li>
          )
        })}
      </ol>

      {/* Disclaimer note */}
      <p className="mt-3 font-sans text-[11.5px] text-[#0F1116]/65">
        <strong className="font-semibold text-[#0F1116]">Note:</strong>{' '}
        {JOURNAL_SCHEDULE_DISCLAIMER}
      </p>
    </section>
  )
}
