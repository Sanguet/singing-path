import { CONSERVATIVE_RANGE } from './range'
import type { Profile } from './types'

export function createProfile(): Profile {
  return {
    id: 'local',
    disclaimerAcceptedAt: null,
    onboardingCompletedAt: null,
    onboardingStep: 'disclaimer',
    rangeLowMidi: CONSERVATIVE_RANGE.lowMidi,
    rangeHighMidi: CONSERVATIVE_RANGE.highMidi,
    rangeMeasured: false,
    phaseId: 'breath_stable',
    phase4Closed: false,
    feedbackMode: 'continuous',
    baselineRecordingId: null,
  }
}

export function localDateString(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}
