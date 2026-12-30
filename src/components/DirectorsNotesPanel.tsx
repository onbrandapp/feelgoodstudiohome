import { AnimatePresence, motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '../constants/motion'
import type { ProjectTileItem } from '../data/gridData'

interface DirectorsNotesPanelProps {
  project: ProjectTileItem
  isOpen: boolean
}

const NOTE_SECTIONS = [
  { key: 'brief', index: '01', label: 'Brief' },
  { key: 'craft', index: '02', label: 'Craft & Tech' },
  { key: 'direction', index: '03', label: 'Direction Note' },
  { key: 'outcome', index: '04', label: 'Outcome' },
] as const

export function DirectorsNotesPanel({ project, isOpen }: DirectorsNotesPanelProps) {
  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.div
          key={`directors-notes-${project.id}`}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
          className="overflow-hidden border-t border-[#DEDEDE] bg-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-[#DEDEDE] gap-px">
            {NOTE_SECTIONS.map(({ key, index, label }) => (
              <div key={key} className="bg-white px-5 py-5 sm:px-6 sm:py-6 flex flex-col gap-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block w-2.5 h-[2px] shrink-0"
                    style={{ backgroundColor: project.accentColor }}
                    aria-hidden="true"
                  />
                  <span className="font-sans text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0F1116]/55">
                    {index} / {label}
                  </span>
                </div>
                <p className="font-serif text-[13.5px] leading-[1.68] text-[#0F1116]/85">
                  {project.directorsNotes[key]}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
