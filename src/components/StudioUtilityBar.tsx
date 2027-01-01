import { BookOpen, LayoutGrid, List, Volume2, VolumeX, X } from 'lucide-react'
import type { ProjectDiscipline } from '../data/gridData'

interface StudioUtilityBarProps {
  viewMode: 'grid' | 'index'
  activeDiscipline: ProjectDiscipline | 'All'
  isJournalOpen: boolean
  isSoundEnabled: boolean
  isHidden: boolean
  onToggleViewMode: () => void
  onOpenJournal: () => void
  onClearDiscipline: () => void
  onToggleSound: () => void
  onOpenCommand: () => void
  onPrefetchIndex?: () => void
  onPrefetchCommand?: () => void
  onPrefetchJournal?: () => void
}

export function StudioUtilityBar({
  viewMode,
  activeDiscipline,
  isJournalOpen,
  isSoundEnabled,
  isHidden,
  onToggleViewMode,
  onOpenJournal,
  onClearDiscipline,
  onToggleSound,
  onOpenCommand,
  onPrefetchIndex,
  onPrefetchCommand,
  onPrefetchJournal,
}: StudioUtilityBarProps) {
  if (isHidden) return null

  const isMac = typeof navigator !== 'undefined' && /mac|iphone|ipad|ipod/i.test(navigator.platform)
  const shortcutLabel = isMac ? '⌘K' : 'Ctrl K'

  return (
    <div
      role="toolbar"
      aria-label="Studio controls"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 flex items-stretch bg-white/95 backdrop-blur-sm border border-[#DEDEDE] shadow-[0_6px_24px_rgba(15,17,22,0.08)]"
    >
      {activeDiscipline !== 'All' ? (
        <button
          type="button"
          onClick={onClearDiscipline}
          aria-label={`Clear discipline filter: ${activeDiscipline}`}
          style={{ backgroundColor: '#FFEA00', color: '#0F1116' }}
          className="px-2.5 sm:px-3 h-9 flex items-center gap-1.5 border-r border-[#DEDEDE] bg-[#FFEA00] text-[#0F1116] font-sans text-[11px] font-semibold tracking-[0.04em] cursor-pointer hover:brightness-95 transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
        >
          <span className="max-w-[110px] truncate text-[#0F1116]">{activeDiscipline}</span>
          <X size={12} strokeWidth={2.2} color="#0F1116" aria-hidden="true" />
        </button>
      ) : null}

      <button
        type="button"
        onClick={onOpenJournal}
        onPointerEnter={onPrefetchJournal}
        onFocus={onPrefetchJournal}
        aria-pressed={isJournalOpen}
        aria-label={
          isJournalOpen ? 'Journal — Return to portfolio grid' : 'Journal — Open FeelGood Journal'
        }
        title="FeelGood Journal"
        style={{
          backgroundColor: isJournalOpen ? '#FFEA00' : undefined,
          color: '#0F1116',
        }}
        className="px-2.5 sm:px-3 h-9 flex items-center gap-1.5 border-r border-[#DEDEDE] text-[#0F1116] hover:bg-[#F9F7F7] transition-colors cursor-pointer font-sans text-[11px] font-semibold tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
      >
        <BookOpen size={13} strokeWidth={1.9} color="#0F1116" aria-hidden="true" />
        <span className="text-[#0F1116]">Journal</span>
      </button>

      <button
        type="button"
        onClick={onToggleViewMode}
        onPointerEnter={onPrefetchIndex}
        onFocus={onPrefetchIndex}
        aria-label={viewMode === 'grid' ? 'Switch to editorial index view' : 'Switch to grid view'}
        title={viewMode === 'grid' ? 'Index view' : 'Grid view'}
        style={{ color: '#0F1116' }}
        className="w-9 h-9 flex items-center justify-center border-r border-[#DEDEDE] text-[#0F1116] hover:bg-[#F9F7F7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
      >
        {viewMode === 'grid' ? (
          <List size={15} strokeWidth={1.75} color="#0F1116" aria-hidden="true" />
        ) : (
          <LayoutGrid size={15} strokeWidth={1.75} color="#0F1116" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={onToggleSound}
        aria-pressed={isSoundEnabled}
        aria-label={isSoundEnabled ? 'Mute studio audio' : 'Enable subtle studio audio'}
        title={isSoundEnabled ? 'Mute studio audio' : 'Enable studio audio'}
        style={{ color: '#0F1116' }}
        className="w-9 h-9 flex items-center justify-center border-r border-[#DEDEDE] text-[#0F1116] hover:bg-[#F9F7F7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
      >
        {isSoundEnabled ? (
          <Volume2 size={15} strokeWidth={1.75} color="#0F1116" aria-hidden="true" />
        ) : (
          <VolumeX
            size={15}
            strokeWidth={1.75}
            color="#0F1116"
            className="opacity-50"
            aria-hidden="true"
          />
        )}
      </button>

      <button
        type="button"
        onClick={onOpenCommand}
        onPointerEnter={onPrefetchCommand}
        onFocus={onPrefetchCommand}
        aria-label={`Open studio index and command menu, ${shortcutLabel}`}
        title="Command menu"
        style={{ color: '#0F1116' }}
        className="px-2.5 sm:px-3 h-9 flex items-center gap-1.5 text-[#0F1116] hover:bg-[#F9F7F7] transition-colors cursor-pointer font-sans text-[11px] font-semibold tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
      >
        <span className="text-[#0F1116]">{shortcutLabel}</span>
      </button>
    </div>
  )
}
