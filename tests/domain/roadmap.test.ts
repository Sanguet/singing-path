import { describe, expect, it } from 'vitest'
import {
  ROADMAP_STEPS,
  completeRoadmapStep,
  createRoadmap,
  currentStage,
  currentStep,
  daysTakenBetween,
  nextStep,
  optionalStepsAvailable,
  stageRequiredCount,
  stageRequiredDone,
} from '../../src/domain/roadmap'
import { createProfile } from '../../src/domain/profile'

const today = '2026-12-22'

describe('roadmap', () => {
  it('has 49 steps, 47 required and 2 optional, in three stages', () => {
    expect(ROADMAP_STEPS).toHaveLength(49)
    expect(ROADMAP_STEPS.filter((step) => !step.optional)).toHaveLength(47)
    expect(ROADMAP_STEPS.filter((step) => step.optional).map((step) => step.id)).toEqual([
      'hear_model_optional',
      'real_song_optional',
    ])
    expect(stageRequiredCount('beginner')).toBe(21)
    expect(stageRequiredCount('intermediate')).toBe(16)
    expect(stageRequiredCount('advanced')).toBe(10)
  })

  it('after onboarding, current step is app_purpose and next is when_to_stop', () => {
    const roadmap = createRoadmap(today, true)
    expect(currentStage(roadmap)).toBe('beginner')
    expect(currentStep(roadmap)?.id).toBe('app_purpose')
    expect(nextStep(roadmap)?.id).toBe('when_to_stop')
  })

  it('counts 0 days when completed on the same local day', () => {
    expect(daysTakenBetween('2026-12-22', '2026-12-22')).toBe(0)
    expect(daysTakenBetween('2026-12-20', '2026-12-22')).toBe(2)
  })

  it('completing short_melody enables real_song_optional and does not complete seek_help', () => {
    let roadmap = createRoadmap(today, true)
    for (const step of ROADMAP_STEPS.filter((item) => !item.optional)) {
      if (step.id === 'short_melody') {
        roadmap = completeRoadmapStep(roadmap, 'short_melody', today, {
          hasSoundModel: true,
        })
        break
      }
      roadmap = completeRoadmapStep(roadmap, step.id, today, { hasSoundModel: true })
    }
    const realSong = roadmap.steps.find((step) => step.id === 'real_song_optional')
    const seekHelp = roadmap.steps.find((step) => step.id === 'seek_help')
    expect(realSong?.availableAt).toBe(today)
    expect(seekHelp?.completedAt).toBeNull()
  })

  it('completing hold_note enables hear_model_optional when a model exists, without blocking few_notes', () => {
    let roadmap = createRoadmap(today, true)
    for (const step of ROADMAP_STEPS.filter((item) => !item.optional)) {
      roadmap = completeRoadmapStep(roadmap, step.id, today, { hasSoundModel: true })
      if (step.id === 'hold_note') break
    }
    const model = roadmap.steps.find((step) => step.id === 'hear_model_optional')
    expect(model?.availableAt).toBe(today)
    expect(currentStep(roadmap)?.id).toBe('few_notes')
    expect(optionalStepsAvailable(roadmap, true).map((step) => step.id)).toContain(
      'hear_model_optional',
    )
  })

  it('leaving both optional steps unmarked does not block required progress', () => {
    let roadmap = createRoadmap(today, true)
    for (const step of ROADMAP_STEPS.filter((item) => !item.optional)) {
      roadmap = completeRoadmapStep(roadmap, step.id, today, { hasSoundModel: true })
    }
    expect(currentStep(roadmap)).toBeNull()
    expect(currentStage(roadmap)).toBe('advanced')
    expect(roadmap.steps.find((step) => step.id === 'hear_model_optional')?.completedAt).toBeNull()
    expect(roadmap.steps.find((step) => step.id === 'real_song_optional')?.completedAt).toBeNull()
  })

  it('marking a roadmap step does not change phaseId', () => {
    const profile = createProfile()
    const phaseBefore = profile.phaseId
    let roadmap = createRoadmap(today, true)
    roadmap = completeRoadmapStep(roadmap, 'app_purpose', today, { hasSoundModel: true })
    expect(profile.phaseId).toBe(phaseBefore)
    expect(roadmap.steps[0].completedAt).toBe(today)
  })

  it('beginner count ignores the optional step', () => {
    let roadmap = createRoadmap(today, true)
    roadmap = completeRoadmapStep(roadmap, 'app_purpose', today, { hasSoundModel: true })
    expect(stageRequiredDone(roadmap, 'beginner')).toBe(1)
    expect(stageRequiredCount('beginner')).toBe(21)
  })

  it('a health-stopped session does not complete a practice step', () => {
    let roadmap = createRoadmap(today, true)
    const before = roadmap.steps.find((step) => step.id === 'easy_sound')?.completedAt
    roadmap = completeRoadmapStep(roadmap, 'easy_sound', today, {
      hasSoundModel: true,
      sessionStoppedForHealth: true,
    })
    expect(roadmap.steps.find((step) => step.id === 'easy_sound')?.completedAt).toBe(before)
  })

  it('completing the last required beginner step moves the current stage to intermediate', () => {
    let roadmap = createRoadmap(today, true)
    const beginnerRequired = ROADMAP_STEPS.filter(
      (step) => step.stageId === 'beginner' && !step.optional,
    )
    for (const step of beginnerRequired) {
      roadmap = completeRoadmapStep(roadmap, step.id, today, { hasSoundModel: true })
    }
    expect(currentStage(roadmap)).toBe('intermediate')
    expect(currentStep(roadmap)?.id).toBe('where_sound')
  })
})
