import { describe, expect, it } from 'vitest'
import { buildExternalPractice } from '../../src/domain/external-practice'

describe('external practice', () => {
  it('stores an empty score as null, not 0', () => {
    const record = buildExternalPractice({
      id: 'p1',
      createdAt: '2026-12-22T12:00:00.000Z',
      songName: 'Example',
      externalAppName: 'KaraFun',
      scoreText: '   ',
      recordingId: 'r1',
    })
    expect(record.scoreText).toBeNull()
    expect(record.scoreText).not.toBe(0)
    expect(record.scoreText).not.toBe('0')
  })

  it('keeps a copied score when the person writes one', () => {
    const record = buildExternalPractice({
      id: 'p2',
      createdAt: '2026-12-22T12:00:00.000Z',
      songName: 'Example',
      externalAppName: 'KaraFun',
      scoreText: ' 8500 ',
      recordingId: 'r1',
    })
    expect(record.scoreText).toBe('8500')
  })
})
