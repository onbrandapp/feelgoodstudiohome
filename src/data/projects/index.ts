import type { ProjectTileItem } from '../types'
import { architecture3dProject } from './3d-architecture'
import { auraStylistProject } from './aura-stylist'
import { bathysProject } from './bathys'
import { dreamBigProject } from './dream-big'
import { falconF16Project } from './falcon-f16'
import { feelgoodProject } from './feelgood'
import { formaProject } from './forma'
import { immersiveWorldProject } from './immersive-world'
import { lifestatsProject } from './lifestats'
import { lostEmpiresProject } from './lost-empires'
import { lunaraProject } from './lunara'
import { mind2canvasProject } from './mind2canvas'

export {
  lostEmpiresProject,
  falconF16Project,
  feelgoodProject,
  formaProject,
  immersiveWorldProject,
  dreamBigProject,
  bathysProject,
  mind2canvasProject,
  architecture3dProject,
  lifestatsProject,
  auraStylistProject,
  lunaraProject,
}

/**
 * Ordered catalog of all studio case studies.
 * Adding a new case study requires creating a single file under `src/data/projects/`
 * and registering it here (validated against `ProjectTileItemSchema` in CI/build).
 */
export const PROJECT_REGISTRY: readonly ProjectTileItem[] = [
  lostEmpiresProject,
  falconF16Project,
  feelgoodProject,
  formaProject,
  immersiveWorldProject,
  dreamBigProject,
  bathysProject,
  mind2canvasProject,
  architecture3dProject,
  lifestatsProject,
  auraStylistProject,
  lunaraProject,
] as const

export const PROJECT_BY_ID: Readonly<Record<string, ProjectTileItem>> = Object.fromEntries(
  PROJECT_REGISTRY.map((project) => [project.id, project]),
)

export const PROJECT_BY_SLUG: Readonly<Record<string, ProjectTileItem>> = Object.fromEntries(
  PROJECT_REGISTRY.map((project) => [project.slug, project]),
)
