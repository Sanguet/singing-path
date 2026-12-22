import { beforeEach, describe, expect, it } from 'vitest'
import { createProfile } from '../../src/domain/profile'
import { createRoadmap } from '../../src/domain/roadmap'
import { buildExternalPractice } from '../../src/domain/external-practice'
import {
  clearAllData,
  loadExternalPractices,
  loadProfile,
  loadRoadmap,
  saveExternalPractice,
  saveProfile,
  saveRoadmap,
} from '../../src/storage/db'

describe('local persistence', () => {
  beforeEach(async () => {
    await clearAllData()
  })

  it('saves and loads the local profile', async () => {
    const profile = createProfile()
    profile.disclaimerAcceptedAt = '2026-12-22T12:00:00.000Z'
    await saveProfile(profile)
    const loaded = await loadProfile()
    expect(loaded?.disclaimerAcceptedAt).toBe('2026-12-22T12:00:00.000Z')
  })

  it('stores an external practice with a null score', async () => {
    const practice = buildExternalPractice({
      id: 'p1',
      createdAt: '2026-12-22T12:00:00.000Z',
      songName: 'Example',
      externalAppName: 'KaraFun',
      scoreText: '',
      recordingId: 'r1',
    })
    await saveExternalPractice(practice)
    const loaded = await loadExternalPractices()
    expect(loaded[0]?.scoreText).toBeNull()
  })

  it('clears profile, roadmap and practices', async () => {
    await saveProfile(createProfile())
    await saveRoadmap(createRoadmap('2026-12-22', true))
    await clearAllData()
    expect(await loadProfile()).toBeNull()
    expect(await loadRoadmap()).toBeNull()
    expect(await loadExternalPractices()).toEqual([])
  })
})
