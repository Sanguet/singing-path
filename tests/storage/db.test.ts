import { beforeEach, describe, expect, it } from 'vitest'
import { createProfile } from '../../src/domain/profile'
import { createRoadmap } from '../../src/domain/roadmap'
import { buildExternalPractice } from '../../src/domain/external-practice'
import {
  clearAllData,
  loadActiveSession,
  loadExternalPractices,
  loadProfile,
  loadRoadmap,
  saveActiveSession,
  saveExternalPractice,
  saveProfile,
  saveRoadmap,
} from '../../src/storage/db'
import { createSession, reduceSession } from '../../src/domain/session'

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

  it('saves and restores an in-progress session', async () => {
    const started = reduceSession(createSession('breath_stable', 'continuous'), {
      type: 'begin_health',
    })
    const warmup = reduceSession(started, { type: 'submit_health', flags: [] })
    await saveActiveSession({
      id: 'local',
      session: warmup,
      healthContext: 'session',
      lastHealthFlags: [],
      realSongUnlocked: false,
    })
    const loaded = await loadActiveSession()
    expect(loaded?.session.status).toBe('warmup')
    expect(loaded?.session.warmupCompleted).toBe(false)
    await clearAllData()
    expect(await loadActiveSession()).toBeNull()
  })
})
