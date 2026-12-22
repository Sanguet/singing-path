import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAppState } from '../app/app-state-context'
import { roadmapContentById } from '../content/roadmap-content'
import {
  STAGE_LABELS,
  currentStage,
  currentStep,
  isRoadmapComplete,
  nextStep,
  optionalStepsAvailable,
  stageRequiredCount,
  stageRequiredDone,
} from '../domain/roadmap'
import type { RoadmapStageId, RoadmapStepId, RoadmapStepState } from '../domain/types'

const STAGES: RoadmapStageId[] = ['beginner', 'intermediate', 'advanced']

function StepCard({
  step,
  onOpen,
  onComplete,
}: {
  step: RoadmapStepState
  onOpen: (id: RoadmapStepId) => void
  onComplete: (id: RoadmapStepId) => void | Promise<void>
}) {
  const content = roadmapContentById(step.id)
  return (
    <article className="card">
      <h3>
        {content.shortLabel}
        {step.optional ? ' · opcional' : ''}
      </h3>
      {step.completedAt && (
        <p>
          Completado. Días: {step.daysTaken ?? 0}. Es un registro, no una meta.
        </p>
      )}
      <button type="button" className="secondary" onClick={() => onOpen(step.id)}>
        Información de este paso
      </button>
      {!step.completedAt && step.availableAt && (
        <button
          type="button"
          onClick={() => onComplete(step.id)}
        >
          Marcar como completado
        </button>
      )}
    </article>
  )
}

export function RoadmapView() {
  const { ready, profile, roadmap, markRoadmapStep } = useAppState()
  const [openStages, setOpenStages] = useState<RoadmapStageId[]>([])
  const [openStep, setOpenStep] = useState<RoadmapStepId | null>(null)

  if (!ready) return <p>Cargando…</p>
  if (!profile?.onboardingCompletedAt) return <Navigate to="/" replace />
  if (!roadmap) return <p>Cargando el camino…</p>

  const stage = currentStage(roadmap)
  const current = currentStep(roadmap)
  const next = nextStep(roadmap)
  const optionals = optionalStepsAvailable(roadmap, true)
  const detail = openStep ? roadmapContentById(openStep) : null

  return (
    <section className="page">
      <p className="kicker">Un paso a la vez</p>
      <h1>Camino de práctica</h1>
      <p>Etapa actual: {STAGE_LABELS[stage]}</p>
      {isRoadmapComplete(roadmap) ? (
        <p>
          El camino de esta versión quedó recorrido. Eso no significa saber cantar. La práctica diaria
          y la salud siguen.
        </p>
      ) : (
        <>
          {current && (
            <StepCard
              step={current}
              onOpen={setOpenStep}
              onComplete={(id) => markRoadmapStep(id)}
            />
          )}
          {next && (
            <p>
              Paso siguiente: {roadmapContentById(next.id).shortLabel}
            </p>
          )}
        </>
      )}
      {optionals.length > 0 && (
        <div>
          <h2>Pasos opcionales</h2>
          {optionals.map((step) => (
            <StepCard
              key={step.id}
              step={step}
              onOpen={setOpenStep}
              onComplete={(id) => markRoadmapStep(id)}
            />
          ))}
        </div>
      )}
      {STAGES.map((stageId) => {
        const expanded = openStages.includes(stageId)
        const steps = roadmap.steps.filter((step) => step.stageId === stageId)
        return (
          <section key={stageId} className="stage-fold">
            <h2>
              {STAGE_LABELS[stageId]} · {stageRequiredDone(roadmap, stageId)} de{' '}
              {stageRequiredCount(stageId)}
            </h2>
            <button
              type="button"
              className="secondary"
              onClick={() =>
                setOpenStages((currentOpen) =>
                  currentOpen.includes(stageId)
                    ? currentOpen.filter((id) => id !== stageId)
                    : [...currentOpen, stageId],
                )
              }
            >
              {expanded ? 'Plegar etapa' : 'Desplegar etapa'}
            </button>
            {expanded &&
              steps.map((step) => (
                <StepCard
                  key={step.id}
                  step={step}
                  onOpen={setOpenStep}
                  onComplete={(id) => markRoadmapStep(id)}
                />
              ))}
          </section>
        )
      })}
      {detail && (
        <aside className="card" role="dialog" aria-label={detail.shortLabel}>
          <h2>{detail.shortLabel}</h2>
          <p>
            <strong>Para qué sirve:</strong> {detail.purpose}
          </p>
          <p>
            <strong>Qué hacer:</strong> {detail.action}
          </p>
          <p>
            <strong>Qué no significa:</strong> {detail.notMeaning}
          </p>
          <p>{detail.completion}</p>
          <button type="button" onClick={() => setOpenStep(null)}>
            Cerrar
          </button>
        </aside>
      )}
    </section>
  )
}
