import type { ExternalPracticeRecord } from './types'

export function normalizeScoreText(scoreText: string | null | undefined): string | null {
  if (scoreText == null) return null
  const trimmed = scoreText.trim()
  return trimmed.length === 0 ? null : trimmed
}

export function buildExternalPractice(input: {
  id: string
  createdAt: string
  songName: string
  externalAppName: string
  scoreText: string | null | undefined
  recordingId: string
}): ExternalPracticeRecord {
  return {
    id: input.id,
    createdAt: input.createdAt,
    songName: input.songName.trim(),
    externalAppName: input.externalAppName.trim() || 'KaraFun',
    scoreText: normalizeScoreText(input.scoreText),
    recordingId: input.recordingId,
  }
}
