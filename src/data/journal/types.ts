export type JournalStatTone = 'crimson' | 'gold' | 'blue' | 'ink'

export interface JournalMetricCallout {
  value: string
  label: string
  citation: string
  tone: JournalStatTone
}

export interface JournalTocEntry {
  section: string
  title: string
  page: number
}

export interface JournalPage {
  pageNumber: number
  section: string
  title: string
  summary: string
  imageSrc: string
  alt: string
}

export interface JournalIssue {
  id: string
  slug: string
  issueNumber: number
  editionLabel: string
  publishedDate: string
  cadence: string
  title: string
  subtitle: string
  themes: string[]
  pageCount: number
  readingTime: string
  trimSize: string
  accentColor: string
  secondaryAccentColor: string
  pdfUrl: string
  pdfFileName: string
  coverImageSrc: string
  coverImageAlt: string
  executiveThesis: string
  pullQuote: {
    text: string
    attribution: string
  }
  editorialNote: string
  highlights: JournalMetricCallout[]
  tableOfContents: JournalTocEntry[]
  pages: JournalPage[]
}
