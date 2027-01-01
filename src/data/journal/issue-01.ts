import type { JournalIssue } from './types'

export const issue01: JournalIssue = {
  id: 'journal-issue-01',
  slug: 'issue-01',
  issueNumber: 1,
  editionLabel: 'ISSUE #01',
  publishedDate: 'January 2027',
  cadence: 'Bi-Weekly Monograph',
  title: 'Does AI Make Us Less Intelligent?',
  subtitle: 'The Cognitive Paradox of the Algorithmic Age',
  themes: ['Cognition', 'Design', 'Future'],
  pageCount: 12,
  readingTime: '14 min read',
  trimSize: '8.25 × 11.00 in (3:4 Print)',
  accentColor: '#00AEFF',
  secondaryAccentColor: '#FFEA00',
  pdfUrl: '/magazine/issue-01.pdf',
  pdfFileName: 'FeelGood-Journal-Issue-01-Does-AI-Make-Us-Less-Intelligent.pdf',
  coverImageSrc: '/magazine/issue-01/page-01.webp',
  coverImageAlt:
    'FeelGood Journal Issue #1 cover featuring the sculptural oo smile mark and title Does AI Make Us Less Intelligent?',
  executiveThesis:
    'Three years of peer-reviewed randomized trials, neuroimaging studies, and workforce microdata (2023–2026) refute both techno-panic and techno-utopianism. Generative AI does not lower innate biological IQ—nor does it automatically make us wiser. Instead, it triggers cognitive redistribution that acts as a cognitive wedge: compounding cognitive debt under unguided substitution while enabling cognitive amplification under structured scaffolding.',
  pullQuote: {
    text: 'Used naively, AI can make a beginner’s work look better without making the beginner better.',
    attribution: 'Microsoft New Future of Work Report (December 2026)',
  },
  editorialNote:
    'The views and perspectives expressed in this document are not necessarily those of the FeelGood Studio team. This piece is intended to spark curiosity, challenge assumptions, and foster deeper thinking.',
  highlights: [
    {
      value: '-17%',
      label: 'Unassisted Exam Drop',
      citation: 'After unrestricted ChatGPT math practice (Bastani et al., PNAS 2025)',
      tone: 'crimson',
    },
    {
      value: '-55%',
      label: 'EEG Connectivity Drop',
      citation: 'Lower dDTF brain connectivity vs. unaided writers (Kosmyna et al., MIT 2025)',
      tone: 'crimson',
    },
    {
      value: '80%',
      label: 'Faulty-AI Acceptance',
      citation: 'Users accept wrong AI answers with +11.7% confidence (Shaw & Nave, 2026)',
      tone: 'gold',
    },
    {
      value: '50%',
      label: 'K-Shaped Base Case',
      citation: 'Projected 2032 likelihood of The Bifurcated Mind cognitive divide',
      tone: 'blue',
    },
  ],
  tableOfContents: [
    { section: 'COVER', title: 'Issue #1 Cover — Cognition · Design · Future', page: 1 },
    { section: 'INTRO', title: 'Executive Summary & Core Thesis', page: 2 },
    { section: 'CH 01', title: 'Inside the AI-Assisted Brain: Neuroimaging & Offloading', page: 3 },
    { section: 'CH 01', title: 'Cognitive Surrender, Calibration & Evidence Chart', page: 4 },
    { section: 'CH 02', title: 'Crutch vs. Coach: Education & Creativity’s Paradox', page: 5 },
    { section: 'CH 02', title: 'Knowledge Work: Leveling, Deskilling & Pipeline Void', page: 6 },
    { section: 'CH 03', title: '2027–2032 Drivers: From Chatbots to Ambient Agents', page: 7 },
    { section: 'CH 03', title: 'Six Cognitive Domains: 2027 → 2029 → 2032 Matrix', page: 8 },
    { section: 'CH 04', title: 'Three Futures of the Human Mind (2032 Scenarios)', page: 9 },
    { section: 'CH 04', title: '2027–2028 Early Warning Watchlist & Implications', page: 10 },
    { section: 'CH 05', title: 'The Playbook: Cognitive Hygiene & Desirable Friction', page: 11 },
    { section: 'REFS', title: 'Selected References, Methodology & Colophon', page: 12 },
  ],
  pages: [
    {
      pageNumber: 1,
      section: 'COVER',
      title: 'Does AI Make Us Less Intelligent?',
      summary:
        'Issue #1 flagship digital monograph exploring the cognitive paradox of the algorithmic age.',
      imageSrc: '/magazine/issue-01/page-01.webp',
      alt: 'Page 1: FeelGood Journal Issue #1 Cover — Does AI Make Us Less Intelligent?',
    },
    {
      pageNumber: 2,
      section: 'INTRO',
      title: 'Executive Summary & Core Thesis',
      summary:
        'Cognitive redistribution as a wedge: key metrics, three structural paradoxes shaping 2027–2032, and the evidence standard synthesizing 40+ empirical studies.',
      imageSrc: '/magazine/issue-01/page-02.webp',
      alt: 'Page 2: Issue Overview, Executive Thesis, key empirical metrics, and Table of Contents',
    },
    {
      pageNumber: 3,
      section: 'CH 01',
      title: 'Inside the AI-Assisted Brain',
      summary:
        'Direct EEG, fMRI, and fNIRS measurements comparing process substitution against structured scaffolding and Expertise Duality.',
      imageSrc: '/magazine/issue-01/page-03.webp',
      alt: 'Page 3: Chapter 01 — Inside the AI-Assisted Brain neuroimaging and cognitive offloading analysis',
    },
    {
      pageNumber: 4,
      section: 'CH 01',
      title: 'Cognitive Surrender & The Illusion of Competence',
      summary:
        'Automation bias, the Flattened Dunning-Kruger effect, clinical RCT findings, and Chart 1 quantifying unguided AI substitution deficits.',
      imageSrc: '/magazine/issue-01/page-04.webp',
      alt: 'Page 4: Chapter 01 — Cognitive Surrender, calibration studies, and Chart 1 empirical cost comparison',
    },
    {
      pageNumber: 5,
      section: 'CH 02',
      title: 'Crutch vs. Coach: Learning & Homogenization',
      summary:
        'Why Socratic tutors double learning gains while unguarded chat penalizes retention and pulls collective brainstorming toward statistical centroids.',
      imageSrc: '/magazine/issue-01/page-05.webp',
      alt: 'Page 5: Chapter 02 — Education RCT comparison table and Creativity Homogenization Paradox chart',
    },
    {
      pageNumber: 6,
      section: 'CH 02',
      title: 'Leveling, Deskilling & The Apprenticeship Void',
      summary:
        'The Jagged Frontier across consulting, engineering, and clinical endoscopy—plus Stanford ADP payroll data on entry-level hiring drops.',
      imageSrc: '/magazine/issue-01/page-06.webp',
      alt: 'Page 6: Chapter 02 — The Jagged Frontier Chart 2 comparing novice gains against expert and pipeline risks',
    },
    {
      pageNumber: 7,
      section: 'CH 03',
      title: 'From Chatbots to Ambient Agents (2027–2032)',
      summary:
        'Five-year structural drivers as proactive agents, persistent memory graphs, and neural wearables shift offloading into continuous perception mediation.',
      imageSrc: '/magazine/issue-01/page-07.webp',
      alt: 'Page 7: Chapter 03 — Era 1 vs Era 2 comparison and Chart 3 six cognitive domains trajectory',
    },
    {
      pageNumber: 8,
      section: 'CH 03',
      title: 'Six Cognitive Domains: Where We Atrophy & Evolve',
      summary:
        '2027 → 2029 → 2032 milestone matrix spanning Declarative Memory, Sustained Attention, Analytical Thinking, Creativity, Metacognition, and Social EQ.',
      imageSrc: '/magazine/issue-01/page-08.webp',
      alt: 'Page 8: Chapter 03 — Domain-by-domain milestone matrix from 2027 through 2032',
    },
    {
      pageNumber: 9,
      section: 'CH 04',
      title: 'Three Futures of the Human Mind (2032)',
      summary:
        'Scenario architecture comparing The Atrophied Mind (25%), The Bifurcated Mind (50% base case), and The Symbiotic Mind (25%).',
      imageSrc: '/magazine/issue-01/page-09.webp',
      alt: 'Page 9: Chapter 04 — Chart 4 2032 scenario probability fan and three scenario deep-dives',
    },
    {
      pageNumber: 10,
      section: 'CH 04',
      title: 'The 2027–2028 Early Warning Watchlist',
      summary:
        'Six measurable signals across exams, clinical audits, junior hiring, AI defaults, school policy, and workplace training.',
      imageSrc: '/magazine/issue-01/page-10.webp',
      alt: 'Page 10: Chapter 04 — 2027–2028 Early Warning Watchlist table and The Inflection Principle',
    },
    {
      pageNumber: 11,
      section: 'CH 05',
      title: 'The Playbook: Cognitive Hygiene & Desirable Friction',
      summary:
        'Four actionable stakeholder playbooks for individuals, educators, employers, and product designers/policymakers.',
      imageSrc: '/magazine/issue-01/page-11.webp',
      alt: 'Page 11: Chapter 05 — Four-quadrant playbook for Cognitive Hygiene and Desirable Friction',
    },
    {
      pageNumber: 12,
      section: 'REFS',
      title: 'Selected References, Methodology & Colophon',
      summary:
        'Verified bibliography of 30+ peer-reviewed studies and preprints (2011–2026), forecast transparency notes, and FeelGood Studio colophon.',
      imageSrc: '/magazine/issue-01/page-12.webp',
      alt: 'Page 12: Appendix — Selected References, methodology transparency, and FeelGood Studio colophon',
    },
  ],
}
