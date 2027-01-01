import { issue01 } from './issue-01'
import type { JournalIssue } from './types'

export {
  JOURNAL_SCHEDULE_DISCLAIMER,
  UPCOMING_JOURNAL_SCHEDULE,
  type UpcomingJournalIssue,
} from './schedule'
export type {
  JournalIssue,
  JournalMetricCallout,
  JournalPage,
  JournalStatTone,
  JournalTocEntry,
} from './types'

/**
 * Ordered catalog of FeelGood Journal bi-weekly issues (newest first).
 * Adding a new bi-weekly issue requires creating a single file under
 * `src/data/journal/` and prepending it here.
 */
export const JOURNAL_ISSUES: readonly JournalIssue[] = [issue01] as const

export const LATEST_JOURNAL_ISSUE: JournalIssue = JOURNAL_ISSUES[0]

export const JOURNAL_BY_SLUG: Readonly<Record<string, JournalIssue>> = Object.fromEntries(
  JOURNAL_ISSUES.map((issue) => [issue.slug, issue]),
)
