import { track } from '@vercel/analytics'
import { ArrowUpRight, LayoutGrid } from 'lucide-react'
import { PROJECT_DISCIPLINES, type ProjectDiscipline, type ProjectTileItem } from '../data/gridData'
import { preloadProjectAssets } from '../utils/preload'
import { playSoundCue } from '../utils/sound'

interface StudioIndexViewProps {
  projects: ProjectTileItem[]
  activeProjectId: string | null
  activeDiscipline: ProjectDiscipline | 'All'
  onSelectDiscipline: (discipline: ProjectDiscipline | 'All') => void
  onSelectProject: (projectId: string, trigger: HTMLElement | null) => void
  onSwitchToGrid: () => void
}

const FILTER_OPTIONS: readonly (ProjectDiscipline | 'All')[] = ['All', ...PROJECT_DISCIPLINES]

export function StudioIndexView({
  projects,
  activeProjectId,
  activeDiscipline,
  onSelectDiscipline,
  onSelectProject,
  onSwitchToGrid,
}: StudioIndexViewProps) {
  const filteredProjects =
    activeDiscipline === 'All'
      ? projects
      : projects.filter((project) => project.discipline === activeDiscipline)

  const countFor = (option: ProjectDiscipline | 'All') =>
    option === 'All'
      ? projects.length
      : projects.filter((project) => project.discipline === option).length

  return (
    <section
      aria-label="FeelGood Studio editorial index"
      className="w-full bg-white min-h-[100dvh] pb-24"
    >
      {/* Header & Discipline Filter Bar */}
      <div className="border-b border-[#E5E7EB] px-5 sm:px-8 lg:px-10 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter by discipline"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeDiscipline === option
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  playSoundCue('snap')
                  onSelectDiscipline(option)
                }}
                style={
                  isSelected
                    ? { backgroundColor: '#0F1116', color: '#FFFFFF', borderColor: '#0F1116' }
                    : { color: '#0F1116' }
                }
                className={`px-3 py-1.5 border text-[11.5px] font-sans font-medium tracking-[0.02em] transition-colors cursor-pointer flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[#00AEFF] ${
                  isSelected
                    ? 'bg-[#0F1116] text-[#FFFFFF] border-[#0F1116]'
                    : 'bg-white border-[#E5E7EB] hover:border-[#0F1116]/40'
                }`}
              >
                <span className={isSelected ? 'text-[#FFFFFF]' : 'text-[#0F1116]/80'}>
                  {option}
                </span>
                <span
                  className={`tabular-nums text-[10px] ${
                    isSelected ? 'text-[#FFFFFF]/70' : 'text-[#0F1116]/40'
                  }`}
                >
                  {countFor(option)}
                </span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            playSoundCue('snap')
            onSwitchToGrid()
          }}
          style={{ color: '#0F1116' }}
          className="self-start md:self-auto inline-flex items-center gap-2 px-3 py-1.5 border border-[#E5E7EB] hover:border-[#0F1116] bg-white text-[#0F1116] font-sans text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
        >
          <LayoutGrid size={13} strokeWidth={1.75} color="#0F1116" aria-hidden="true" />
          <span className="text-[#0F1116]">Grid View</span>
        </button>
      </div>

      {/* Column Headers (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden md:grid grid-cols-[52px_56px_minmax(0,1.4fr)_140px_minmax(0,1.2fr)_64px_92px] items-center px-5 sm:px-8 lg:px-10 py-2.5 border-b border-[#E5E7EB] bg-[#F9F7F7]/60 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F1116]/45"
      >
        <span>No.</span>
        <span />
        <span>Project</span>
        <span>Discipline</span>
        <span className="hidden lg:block">Stack &amp; Craft</span>
        <span className="text-right lg:text-left">Year</span>
        <span className="text-right">Link</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-[#E5E7EB] border-b border-[#E5E7EB]">
        {filteredProjects.map((project, idx) => {
          const isActive = activeProjectId === project.id
          const globalIndex = projects.findIndex((p) => p.id === project.id)
          const formattedNo = String((globalIndex >= 0 ? globalIndex : idx) + 1).padStart(2, '0')
          const highlights = project.techRoles
            .slice(0, 2)
            .map((r) => r.label)
            .join(' · ')

          return (
            <div
              key={project.id}
              className={`group relative transition-colors ${
                isActive ? 'bg-[#F9F7F7]' : 'bg-white hover:bg-[#F9F7F7]/75'
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                onPointerEnter={() => {
                  preloadProjectAssets(project)
                  playSoundCue('hover')
                }}
                onFocus={() => preloadProjectAssets(project)}
                onClick={(event) => {
                  playSoundCue('select')
                  onSelectProject(project.id, event.currentTarget)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    playSoundCue('select')
                    onSelectProject(project.id, event.currentTarget)
                  }
                }}
                aria-expanded={isActive}
                className="grid grid-cols-[36px_44px_minmax(0,1fr)_auto] md:grid-cols-[52px_56px_minmax(0,1.4fr)_140px_minmax(0,1.2fr)_64px_92px] items-center gap-y-1 px-5 sm:px-8 lg:px-10 py-3.5 sm:py-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00AEFF]"
              >
                <span
                  className="absolute left-0 top-0 bottom-0 w-[3px] transition-opacity"
                  style={{
                    backgroundColor: project.accentColor,
                    opacity: isActive ? 1 : 0,
                  }}
                  aria-hidden="true"
                />

                <span className="font-sans tabular-nums text-[12px] text-[#0F1116]/45">
                  {formattedNo}
                </span>

                <div className="w-9 h-9 flex items-center justify-center shrink-0">
                  <img
                    src={project.imageSrc}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain select-none"
                  />
                </div>

                <div className="min-w-0 pr-3">
                  <div
                    className={`font-serif text-[18px] sm:text-[20px] leading-tight text-[#0F1116] truncate transition-all ${
                      isActive ? 'italic font-medium' : 'group-hover:italic'
                    }`}
                  >
                    {project.title}
                  </div>
                  <div className="md:hidden font-sans text-[11px] text-[#0F1116]/55 mt-0.5 truncate">
                    {project.discipline} · {project.year}
                  </div>
                </div>

                <span className="hidden md:inline-flex items-center gap-2 font-sans text-[12px] text-[#0F1116]/75 truncate">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: project.accentColor }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{project.discipline}</span>
                </span>

                <span className="hidden lg:block font-sans text-[10.5px] uppercase tracking-[0.06em] text-[#0F1116]/55 truncate pr-3">
                  {highlights}
                </span>

                <span className="hidden md:block font-serif italic text-[14px] text-[#0F1116]/80 text-right lg:text-left">
                  {project.year}
                </span>

                <div className="flex items-center justify-end">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(event) => {
                      event.stopPropagation()
                      track('project_launch_clicked', {
                        project: project.slug,
                        title: project.title,
                      })
                    }}
                    aria-label={`Launch ${project.title} live website`}
                    className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E5E7EB] hover:border-[#0F1116] bg-white font-sans text-[11px] font-medium text-[#0F1116] transition-colors focus-visible:outline-2 focus-visible:outline-[#00AEFF]"
                  >
                    <span>Launch</span>
                    <ArrowUpRight size={11} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
