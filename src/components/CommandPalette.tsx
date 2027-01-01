import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  Check,
  CornerDownLeft,
  Info,
  LayoutGrid,
  List,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { EASE_OUT_EXPO } from '../constants/motion'
import { PROJECT_DISCIPLINES, type ProjectDiscipline, type ProjectTileItem } from '../data/gridData'
import type { JournalIssue } from '../data/journal'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { playSoundCue } from '../utils/sound'

interface CommandPaletteProps {
  isOpen: boolean
  projects: ProjectTileItem[]
  journalIssues: readonly JournalIssue[]
  viewMode: 'grid' | 'index'
  activeDiscipline: ProjectDiscipline | 'All'
  isSoundEnabled: boolean
  onClose: () => void
  onSelectProject: (projectId: string) => void
  onSelectJournalIssue: (slug: string) => void
  onSelectDiscipline: (discipline: ProjectDiscipline | 'All') => void
  onSetViewMode: (mode: 'grid' | 'index') => void
  onOpenAbout: () => void
  onToggleSound: () => void
}

interface PaletteItem {
  id: string
  group: 'Projects' | 'FeelGood Journal' | 'Filter by Discipline' | 'Studio Actions'
  title: string
  subtitle?: string
  accentColor?: string
  imageSrc?: string
  isActive?: boolean
  icon?: 'grid' | 'index' | 'about' | 'sound-on' | 'sound-off' | 'journal'
  onSelect: () => void
}

export function CommandPalette({
  isOpen,
  projects,
  journalIssues,
  viewMode,
  activeDiscipline,
  isSoundEnabled,
  onClose,
  onSelectProject,
  onSelectJournalIssue,
  onSelectDiscipline,
  onSetViewMode,
  onOpenAbout,
  onToggleSound,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)

  const dialogRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useFocusTrap(dialogRef, isOpen)

  useEffect(() => {
    if (!isOpen) return

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    setQuery('')
    setSelectedIndex(0)

    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true })
    })

    return () => {
      window.cancelAnimationFrame(raf)
      const prev = previousFocusRef.current
      previousFocusRef.current = null
      window.requestAnimationFrame(() => {
        prev?.focus({ preventScroll: true })
      })
    }
  }, [isOpen])

  const items = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase()

    const projectItems: PaletteItem[] = projects
      .filter((project) => {
        if (!q) return true
        const haystack = [
          project.title,
          project.discipline,
          project.year,
          ...project.techRoles.map((r) => r.label),
          ...project.credits.map((c) => `${c.label} ${c.subtitle ?? ''}`),
          project.directorsNotes.brief,
          project.directorsNotes.craft,
          project.directorsNotes.direction,
          project.directorsNotes.outcome,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(q)
      })
      .map((project) => ({
        id: `project-${project.id}`,
        group: 'Projects' as const,
        title: project.title,
        subtitle: `${project.discipline} · ${project.year}`,
        accentColor: project.accentColor,
        imageSrc: project.imageSrc,
        onSelect: () => {
          playSoundCue('select')
          onSelectProject(project.id)
          onClose()
        },
      }))

    const disciplineOptions: readonly (ProjectDiscipline | 'All')[] = [
      'All',
      ...PROJECT_DISCIPLINES,
    ]
    const disciplineItems: PaletteItem[] = disciplineOptions
      .filter((d) => !q || d.toLowerCase().includes(q) || 'filter discipline'.includes(q))
      .map((discipline) => ({
        id: `discipline-${discipline}`,
        group: 'Filter by Discipline' as const,
        title: discipline === 'All' ? 'All Disciplines' : discipline,
        subtitle:
          discipline === 'All'
            ? `${projects.length} works`
            : `${projects.filter((p) => p.discipline === discipline).length} works`,
        isActive: activeDiscipline === discipline,
        onSelect: () => {
          playSoundCue('snap')
          onSelectDiscipline(discipline)
          onClose()
        },
      }))

    const rawActions: PaletteItem[] = [
      {
        id: 'action-view-mode',
        group: 'Studio Actions',
        title: viewMode === 'grid' ? 'Switch to Editorial Index' : 'Switch to FEEL GOOD Grid',
        subtitle: viewMode === 'grid' ? 'Structured list view' : 'Signature 5×4 visual grid',
        icon: viewMode === 'grid' ? 'index' : 'grid',
        onSelect: () => {
          playSoundCue('snap')
          onSetViewMode(viewMode === 'grid' ? 'index' : 'grid')
          onClose()
        },
      },
      {
        id: 'action-about',
        group: 'Studio Actions',
        title: 'About FeelGood Studio',
        subtitle: 'Studio story, email & project brief',
        icon: 'about',
        onSelect: () => {
          playSoundCue('open')
          onClose()
          onOpenAbout()
        },
      },
      {
        id: 'action-sound',
        group: 'Studio Actions',
        title: isSoundEnabled ? 'Mute Studio Audio' : 'Enable Studio Audio',
        subtitle: isSoundEnabled ? 'Tactile feedback active' : 'Subtle WebAudio clicks (muted)',
        icon: isSoundEnabled ? 'sound-off' : 'sound-on',
        onSelect: () => {
          onToggleSound()
          onClose()
        },
      },
    ]

    const journalItems: PaletteItem[] = journalIssues
      .filter((issue) => {
        if (!q) return true
        const haystack = [
          'journal',
          'magazine',
          issue.editionLabel,
          issue.title,
          issue.subtitle,
          issue.publishedDate,
          ...issue.themes,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(q)
      })
      .map((issue) => ({
        id: `journal-${issue.slug}`,
        group: 'FeelGood Journal' as const,
        title: `${issue.editionLabel} — ${issue.title}`,
        subtitle: `${issue.publishedDate} · ${issue.pageCount} pp. · ${issue.themes.join(' · ')}`,
        icon: 'journal' as const,
        onSelect: () => {
          playSoundCue('open')
          onSelectJournalIssue(issue.slug)
          onClose()
        },
      }))

    const actionItems = rawActions.filter(
      (item) =>
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.subtitle ?? '').toLowerCase().includes(q),
    )

    return [...projectItems, ...journalItems, ...disciplineItems, ...actionItems]
  }, [
    projects,
    journalIssues,
    query,
    activeDiscipline,
    viewMode,
    isSoundEnabled,
    onClose,
    onOpenAbout,
    onSelectDiscipline,
    onSelectJournalIssue,
    onSelectProject,
    onSetViewMode,
    onToggleSound,
  ])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!isOpen) return
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-palette-index="${selectedIndex}"]`,
    )
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [selectedIndex, isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        setSelectedIndex((prev) => (items.length > 0 ? (prev + 1) % items.length : 0))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setSelectedIndex((prev) =>
          items.length > 0 ? (prev - 1 + items.length) % items.length : 0,
        )
      } else if (event.key === 'Enter' && items[selectedIndex]) {
        event.preventDefault()
        items[selectedIndex].onSelect()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, items, selectedIndex, onClose])

  if (typeof document === 'undefined') return null

  const groups: Array<PaletteItem['group']> = ['Projects', 'Filter by Discipline', 'Studio Actions']

  let runningIndex = 0

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="command-palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose()
            }
          }}
          className="fixed inset-0 z-50 bg-[#0F1116]/45 backdrop-blur-sm flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Studio command menu"
            initial={{ opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            className="w-full max-w-[600px] bg-white border border-[#E5E7EB] shadow-[0_24px_70px_rgba(15,17,22,0.22)] flex flex-col overflow-hidden max-h-[70dvh]"
          >
            {/* Search Input */}
            <div className="shrink-0 flex items-center gap-3 px-4 sm:px-5 h-14 border-b border-[#E5E7EB]">
              <Search
                size={16}
                strokeWidth={1.75}
                className="text-[#0F1116]/45 shrink-0"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, tech, disciplines, or studio actions…"
                aria-label="Search studio commands"
                className="flex-1 min-w-0 bg-transparent text-[14.5px] font-sans text-[#0F1116] placeholder:text-[#0F1116]/40 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                style={{ color: '#0F1116' }}
                className="w-8 h-8 flex items-center justify-center text-[#0F1116]/60 hover:text-[#0F1116] hover:bg-[#F9F7F7] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
              >
                <X size={16} strokeWidth={1.75} color="#0F1116" aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div ref={listRef} className="flex-1 min-h-0 overflow-y-auto py-2">
              {items.length === 0 ? (
                <div className="px-5 py-10 text-center font-serif italic text-[15px] text-[#0F1116]/55">
                  No matches for &ldquo;{query.trim()}&rdquo;
                </div>
              ) : (
                groups.map((group) => {
                  const groupItems = items.filter((item) => item.group === group)
                  if (groupItems.length === 0) return null

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-4 sm:px-5 pt-2 pb-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F1116]/45 flex items-center gap-2">
                        <span
                          className="inline-block w-2 h-[2px] bg-[#FFEA00]"
                          aria-hidden="true"
                        />
                        <span>{group}</span>
                      </div>

                      {groupItems.map((item) => {
                        const idx = runningIndex++
                        const isSelected = idx === selectedIndex

                        return (
                          <button
                            key={item.id}
                            type="button"
                            data-palette-index={idx}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            onClick={item.onSelect}
                            style={
                              isSelected
                                ? { backgroundColor: '#0F1116', color: '#FFFFFF' }
                                : { color: '#0F1116' }
                            }
                            className={`w-full px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF] ${
                              isSelected ? 'bg-[#0F1116] text-[#FFFFFF]' : 'bg-white text-[#0F1116]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {item.imageSrc ? (
                                <span className="w-7 h-7 flex items-center justify-center shrink-0 bg-white rounded-[2px] p-0.5">
                                  <img
                                    src={item.imageSrc}
                                    alt=""
                                    aria-hidden="true"
                                    className="w-full h-full object-contain"
                                  />
                                </span>
                              ) : item.icon === 'grid' ? (
                                <LayoutGrid
                                  size={15}
                                  strokeWidth={1.75}
                                  color={isSelected ? '#FFFFFF' : '#0F1116'}
                                  aria-hidden="true"
                                />
                              ) : item.icon === 'index' ? (
                                <List
                                  size={15}
                                  strokeWidth={1.75}
                                  color={isSelected ? '#FFFFFF' : '#0F1116'}
                                  aria-hidden="true"
                                />
                              ) : item.icon === 'about' ? (
                                <Info
                                  size={15}
                                  strokeWidth={1.75}
                                  color={isSelected ? '#FFFFFF' : '#0F1116'}
                                  aria-hidden="true"
                                />
                              ) : item.icon === 'journal' ? (
                                <BookOpen
                                  size={15}
                                  strokeWidth={1.75}
                                  color={isSelected ? '#FFFFFF' : '#0F1116'}
                                  aria-hidden="true"
                                />
                              ) : item.icon === 'sound-on' ? (
                                <Volume2
                                  size={15}
                                  strokeWidth={1.75}
                                  color={isSelected ? '#FFFFFF' : '#0F1116'}
                                  aria-hidden="true"
                                />
                              ) : item.icon === 'sound-off' ? (
                                <VolumeX
                                  size={15}
                                  strokeWidth={1.75}
                                  color={isSelected ? '#FFFFFF' : '#0F1116'}
                                  aria-hidden="true"
                                />
                              ) : (
                                <span className="w-4 h-4 flex items-center justify-center shrink-0">
                                  {item.isActive ? (
                                    <Check
                                      size={14}
                                      strokeWidth={2.2}
                                      color={isSelected ? '#FFEA00' : '#0F1116'}
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <span
                                      className="w-1.5 h-1.5 rounded-full"
                                      style={{
                                        backgroundColor: isSelected
                                          ? 'rgba(255,255,255,0.4)'
                                          : 'rgba(15,17,22,0.2)',
                                      }}
                                    />
                                  )}
                                </span>
                              )}

                              <div className="min-w-0">
                                <div
                                  className={`font-serif text-[14.5px] truncate ${
                                    isSelected ? 'text-[#FFFFFF] italic' : 'text-[#0F1116]'
                                  }`}
                                >
                                  {item.title}
                                </div>
                                {item.subtitle ? (
                                  <div
                                    className={`font-sans text-[11px] truncate ${
                                      isSelected ? 'text-[#FFFFFF]/65' : 'text-[#0F1116]/50'
                                    }`}
                                  >
                                    {item.subtitle}
                                  </div>
                                ) : null}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {item.accentColor ? (
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: item.accentColor }}
                                  aria-hidden="true"
                                />
                              ) : null}
                              {isSelected ? (
                                <CornerDownLeft
                                  size={13}
                                  strokeWidth={1.75}
                                  color="#FFFFFF"
                                  className="opacity-75"
                                  aria-hidden="true"
                                />
                              ) : null}
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer legend */}
            <div className="shrink-0 border-t border-[#E5E7EB] bg-[#F9F7F7]/60 px-4 sm:px-5 py-2 flex items-center justify-between text-[11px] font-sans text-[#0F1116]/50 select-none">
              <span>↑ / ↓ navigate · Enter select · Esc close</span>
              <span>{items.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
