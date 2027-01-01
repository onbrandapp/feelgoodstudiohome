export interface UpcomingJournalIssue {
  issueNumber: number
  editionLabel: string
  isoDate: string
  dateLabel: string
  weekday: string
  monthShort: string
  day: string
  year: string
  topic: string
  accentColor: string
}

export const JOURNAL_SCHEDULE_DISCLAIMER = 'Dates and topics are subject to change.'

/**
 * Upcoming bi-weekly FeelGood Journal publication schedule.
 * Remove an entry here as it graduates into `JOURNAL_ISSUES`.
 */
export const UPCOMING_JOURNAL_SCHEDULE: readonly UpcomingJournalIssue[] = [
  {
    issueNumber: 2,
    editionLabel: 'ISSUE #02',
    isoDate: '2027-01-15',
    dateLabel: 'Fri, Jan 15, 2027',
    weekday: 'FRI',
    monthShort: 'JAN',
    day: '15',
    year: '2027',
    topic: 'Machine Experience (MX)',
    accentColor: '#00AEFF',
  },
  {
    issueNumber: 3,
    editionLabel: 'ISSUE #03',
    isoDate: '2027-01-29',
    dateLabel: 'Fri, Jan 29, 2027',
    weekday: 'FRI',
    monthShort: 'JAN',
    day: '29',
    year: '2027',
    topic: 'Interaction & Motion',
    accentColor: '#FF5A36',
  },
  {
    issueNumber: 4,
    editionLabel: 'ISSUE #04',
    isoDate: '2027-02-12',
    dateLabel: 'Fri, Feb 12, 2027',
    weekday: 'FRI',
    monthShort: 'FEB',
    day: '12',
    year: '2027',
    topic: 'UI Architecture',
    accentColor: '#2EE6C5',
  },
  {
    issueNumber: 5,
    editionLabel: 'ISSUE #05',
    isoDate: '2027-02-26',
    dateLabel: 'Fri, Feb 26, 2027',
    weekday: 'FRI',
    monthShort: 'FEB',
    day: '26',
    year: '2027',
    topic: 'Studio Operations',
    accentColor: '#F5C451',
  },
  {
    issueNumber: 6,
    editionLabel: 'ISSUE #06',
    isoDate: '2027-03-12',
    dateLabel: 'Fri, Mar 12, 2027',
    weekday: 'FRI',
    monthShort: 'MAR',
    day: '12',
    year: '2027',
    topic: 'Visual Craft & Taste',
    accentColor: '#FF75B5',
  },
  {
    issueNumber: 7,
    editionLabel: 'ISSUE #07',
    isoDate: '2027-03-26',
    dateLabel: 'Fri, Mar 26, 2027',
    weekday: 'FRI',
    monthShort: 'MAR',
    day: '26',
    year: '2027',
    topic: 'Performance & Systems',
    accentColor: '#84B6FF',
  },
] as const
