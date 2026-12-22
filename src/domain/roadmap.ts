import type {
  RoadmapRecord,
  RoadmapStageId,
  RoadmapStepId,
  RoadmapStepState,
} from './types'

export interface RoadmapStepDef {
  id: RoadmapStepId
  stageId: RoadmapStageId
  optional: boolean
  shortLabel: string
}

export const ROADMAP_STEPS: RoadmapStepDef[] = [
  { id: 'app_purpose', stageId: 'beginner', optional: false, shortLabel: 'Para qué es esta app' },
  { id: 'when_to_stop', stageId: 'beginner', optional: false, shortLabel: 'Cuándo parar' },
  { id: 'hydration_tired_voice', stageId: 'beginner', optional: false, shortLabel: 'Hidratación y voz tomada' },
  { id: 'when_to_consult', stageId: 'beginner', optional: false, shortLabel: 'Cuándo consultar' },
  { id: 'stop_during_session', stageId: 'beginner', optional: false, shortLabel: 'Parar en la sesión' },
  { id: 'pitch_not_verdict', stageId: 'beginner', optional: false, shortLabel: 'Afinar mal al inicio' },
  { id: 'record_baseline', stageId: 'beginner', optional: false, shortLabel: 'Grabar el antes' },
  { id: 'hear_baseline', stageId: 'beginner', optional: false, shortLabel: 'Oír el antes' },
  { id: 'comfortable_range', stageId: 'beginner', optional: false, shortLabel: 'Rango cómodo' },
  { id: 'posture', stageId: 'beginner', optional: false, shortLabel: 'Postura' },
  { id: 'breath_no_stiffness', stageId: 'beginner', optional: false, shortLabel: 'Respirar sin rigidez' },
  { id: 'gentle_exercise', stageId: 'beginner', optional: false, shortLabel: 'Un ejercicio suave' },
  { id: 'warmup_before_song', stageId: 'beginner', optional: false, shortLabel: 'Calentar antes de cantar' },
  { id: 'one_focus', stageId: 'beginner', optional: false, shortLabel: 'Un solo foco' },
  { id: 'easy_sound', stageId: 'beginner', optional: false, shortLabel: 'Sonido fácil' },
  { id: 'one_thing', stageId: 'beginner', optional: false, shortLabel: 'Una cosa por vez' },
  { id: 'short_melody', stageId: 'beginner', optional: false, shortLabel: 'Melodía corta' },
  { id: 'see_pitch', stageId: 'beginner', optional: false, shortLabel: 'Ver el tono' },
  { id: 'hold_note', stageId: 'beginner', optional: false, shortLabel: 'Sostener una nota' },
  { id: 'few_notes', stageId: 'beginner', optional: false, shortLabel: 'Pocas notas' },
  { id: 'keep_pitching', stageId: 'beginner', optional: false, shortLabel: 'Seguir afinando' },
  { id: 'hear_model_optional', stageId: 'beginner', optional: true, shortLabel: 'Oír un modelo (opcional)' },
  { id: 'where_sound', stageId: 'intermediate', optional: false, shortLabel: 'Dónde suena' },
  { id: 'two_registers', stageId: 'intermediate', optional: false, shortLabel: 'Dos registros' },
  { id: 'keep_registers', stageId: 'intermediate', optional: false, shortLabel: 'Seguir en registros' },
  { id: 'comfortable_pass', stageId: 'intermediate', optional: false, shortLabel: 'Recorrido cómodo' },
  { id: 'if_it_breaks', stageId: 'intermediate', optional: false, shortLabel: 'Si se corta' },
  { id: 'keep_pass', stageId: 'intermediate', optional: false, shortLabel: 'Seguir el paso' },
  { id: 'sing_melody', stageId: 'intermediate', optional: false, shortLabel: 'Cantar la melodía' },
  { id: 'comfortable_key', stageId: 'intermediate', optional: false, shortLabel: 'Tonalidad cómoda' },
  { id: 'melody_not_enough', stageId: 'intermediate', optional: false, shortLabel: 'La melodía no basta' },
  { id: 'record_closing', stageId: 'intermediate', optional: false, shortLabel: 'Grabar al cierre' },
  { id: 'less_help', stageId: 'intermediate', optional: false, shortLabel: 'Menos ayuda' },
  { id: 'result_at_end', stageId: 'intermediate', optional: false, shortLabel: 'Resultado al final' },
  { id: 'hear_myself', stageId: 'intermediate', optional: false, shortLabel: 'Oírme después' },
  { id: 'note_effort', stageId: 'intermediate', optional: false, shortLabel: 'Anotar esfuerzo' },
  { id: 'brief_again', stageId: 'intermediate', optional: false, shortLabel: 'Otro día, otra vez' },
  { id: 'before_after', stageId: 'intermediate', optional: false, shortLabel: 'Antes y después' },
  { id: 'real_song_optional', stageId: 'intermediate', optional: true, shortLabel: 'Canción real (opcional)' },
  { id: 'health_still_first', stageId: 'advanced', optional: false, shortLabel: 'La salud sigue primero' },
  { id: 'keep_sequence', stageId: 'advanced', optional: false, shortLabel: 'Seguir la secuencia' },
  { id: 'mix_later', stageId: 'advanced', optional: false, shortLabel: 'Mix, tema posterior' },
  { id: 'style_later', stageId: 'advanced', optional: false, shortLabel: 'Estilo, tema posterior' },
  { id: 'interpretation_later', stageId: 'advanced', optional: false, shortLabel: 'Interpretación, tema posterior' },
  { id: 'belt_not_goal', stageId: 'advanced', optional: false, shortLabel: 'Belt y efectos no son la meta' },
  { id: 'no_brand_method', stageId: 'advanced', optional: false, shortLabel: 'Sin método de marca' },
  { id: 'real_song_health', stageId: 'advanced', optional: false, shortLabel: 'Canción real y salud' },
  { id: 'seek_help', stageId: 'advanced', optional: false, shortLabel: 'Cuándo buscar ayuda' },
  { id: 'path_does_not_close', stageId: 'advanced', optional: false, shortLabel: 'El camino no cierra' },
]

export const STAGE_LABELS: Record<RoadmapStageId, string> = {
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
}

const PRACTICE_STEP_IDS = new Set<RoadmapStepId>([
  'posture',
  'breath_no_stiffness',
  'gentle_exercise',
  'warmup_before_song',
  'easy_sound',
  'one_thing',
  'short_melody',
  'see_pitch',
  'hold_note',
  'few_notes',
  'keep_pitching',
  'where_sound',
  'two_registers',
  'keep_registers',
  'comfortable_pass',
  'if_it_breaks',
  'keep_pass',
  'sing_melody',
  'comfortable_key',
  'melody_not_enough',
  'record_closing',
  'hear_myself',
  'note_effort',
  'brief_again',
  'before_after',
])

export function daysTakenBetween(availableAt: string, completedAt: string): number {
  const start = Date.parse(`${availableAt}T00:00:00`)
  const end = Date.parse(`${completedAt}T00:00:00`)
  return Math.round((end - start) / 86_400_000)
}

export function createRoadmap(today: string, onboardingComplete: boolean): RoadmapRecord {
  return {
    id: 'local',
    steps: ROADMAP_STEPS.map((step, index) => ({
      id: step.id,
      stageId: step.stageId,
      optional: step.optional,
      availableAt: onboardingComplete && index === 0 ? today : null,
      completedAt: null,
      daysTaken: null,
    })),
  }
}

function requiredSteps(roadmap: RoadmapRecord): RoadmapStepState[] {
  return roadmap.steps.filter((step) => !step.optional)
}

export function currentStep(roadmap: RoadmapRecord): RoadmapStepState | null {
  return requiredSteps(roadmap).find((step) => step.availableAt && !step.completedAt) ?? null
}

export function nextStep(roadmap: RoadmapRecord): RoadmapStepState | null {
  const current = currentStep(roadmap)
  if (!current) return null
  const required = requiredSteps(roadmap)
  const index = required.findIndex((step) => step.id === current.id)
  return required[index + 1] ?? null
}

export function currentStage(roadmap: RoadmapRecord): RoadmapStageId {
  const current = currentStep(roadmap)
  if (!current) return 'advanced'
  return current.stageId
}

export function optionalStepsAvailable(
  roadmap: RoadmapRecord,
  hasSoundModel: boolean,
): RoadmapStepState[] {
  return roadmap.steps.filter((step) => {
    if (!step.optional || !step.availableAt) return false
    if (step.id === 'hear_model_optional' && !hasSoundModel) return false
    return true
  })
}

export function stageRequiredCount(stageId: RoadmapStageId): number {
  return ROADMAP_STEPS.filter((step) => step.stageId === stageId && !step.optional).length
}

export function stageRequiredDone(roadmap: RoadmapRecord, stageId: RoadmapStageId): number {
  return roadmap.steps.filter(
    (step) => step.stageId === stageId && !step.optional && step.completedAt,
  ).length
}

function unlockNextRequired(steps: RoadmapStepState[], completedId: RoadmapStepId, today: string): void {
  const required = steps.filter((step) => !step.optional)
  const index = required.findIndex((step) => step.id === completedId)
  const next = required[index + 1]
  if (!next) return
  const target = steps.find((step) => step.id === next.id)
  if (target && !target.availableAt) target.availableAt = today
}

export function completeRoadmapStep(
  roadmap: RoadmapRecord,
  stepId: RoadmapStepId,
  today: string,
  options: { hasSoundModel: boolean; sessionStoppedForHealth?: boolean },
): RoadmapRecord {
  if (options.sessionStoppedForHealth && PRACTICE_STEP_IDS.has(stepId)) return roadmap

  const steps = roadmap.steps.map((step) => ({ ...step }))
  const target = steps.find((step) => step.id === stepId)
  if (!target || !target.availableAt || target.completedAt) return roadmap

  target.completedAt = today
  target.daysTaken = daysTakenBetween(target.availableAt, today)

  if (!target.optional) unlockNextRequired(steps, stepId, today)

  if (stepId === 'hold_note' && options.hasSoundModel) {
    const model = steps.find((step) => step.id === 'hear_model_optional')
    if (model && !model.availableAt) model.availableAt = today
  }

  if (stepId === 'short_melody') {
    const realSong = steps.find((step) => step.id === 'real_song_optional')
    if (realSong && !realSong.availableAt) realSong.availableAt = today
  }

  return { ...roadmap, steps }
}

export function isRoadmapComplete(roadmap: RoadmapRecord): boolean {
  return requiredSteps(roadmap).every((step) => step.completedAt)
}
