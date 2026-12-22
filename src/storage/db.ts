import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type {
  ActiveSessionRecord,
  ExternalPracticeRecord,
  PitchAttemptRecord,
  Profile,
  RecordingRecord,
  RoadmapRecord,
  SessionRecord,
} from '../domain/types'

interface SingingPathDb extends DBSchema {
  profile: { key: string; value: Profile }
  sessions: { key: string; value: SessionRecord }
  recordings: { key: string; value: RecordingRecord }
  pitchAttempts: { key: string; value: PitchAttemptRecord }
  externalPractices: { key: string; value: ExternalPracticeRecord }
  roadmap: { key: string; value: RoadmapRecord }
  activeSession: { key: string; value: ActiveSessionRecord }
}

export type { ActiveSessionRecord }

const DB_NAME = 'singing-path'
const DB_VERSION = 2

let dbPromise: Promise<IDBPDatabase<SingingPathDb>> | null = null

function getDb(): Promise<IDBPDatabase<SingingPathDb>> {
  if (!dbPromise) {
    dbPromise = openDB<SingingPathDb>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('profile')) {
          db.createObjectStore('profile', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('sessions')) {
          db.createObjectStore('sessions', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('recordings')) {
          db.createObjectStore('recordings', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('pitchAttempts')) {
          db.createObjectStore('pitchAttempts', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('externalPractices')) {
          db.createObjectStore('externalPractices', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('roadmap')) {
          db.createObjectStore('roadmap', { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains('activeSession')) {
          db.createObjectStore('activeSession', { keyPath: 'id' })
        }
      },
    })
  }
  return dbPromise
}

export async function saveProfile(profile: Profile): Promise<void> {
  const db = await getDb()
  await db.put('profile', profile)
}

export async function loadProfile(): Promise<Profile | null> {
  const db = await getDb()
  return (await db.get('profile', 'local')) ?? null
}

export async function saveSession(session: SessionRecord): Promise<void> {
  const db = await getDb()
  await db.put('sessions', session)
}

export async function loadSessions(): Promise<SessionRecord[]> {
  const db = await getDb()
  return db.getAll('sessions')
}

export async function saveRecording(recording: RecordingRecord): Promise<void> {
  const db = await getDb()
  await db.put('recordings', recording)
}

export async function loadRecording(id: string): Promise<RecordingRecord | null> {
  const db = await getDb()
  return (await db.get('recordings', id)) ?? null
}

export async function loadRecordings(): Promise<RecordingRecord[]> {
  const db = await getDb()
  return db.getAll('recordings')
}

export async function savePitchAttempt(attempt: PitchAttemptRecord): Promise<void> {
  const db = await getDb()
  await db.put('pitchAttempts', attempt)
}

export async function loadPitchAttempts(): Promise<PitchAttemptRecord[]> {
  const db = await getDb()
  return db.getAll('pitchAttempts')
}

export async function saveExternalPractice(practice: ExternalPracticeRecord): Promise<void> {
  const db = await getDb()
  await db.put('externalPractices', practice)
}

export async function loadExternalPractices(): Promise<ExternalPracticeRecord[]> {
  const db = await getDb()
  return db.getAll('externalPractices')
}

export async function saveRoadmap(roadmap: RoadmapRecord): Promise<void> {
  const db = await getDb()
  await db.put('roadmap', roadmap)
}

export async function loadRoadmap(): Promise<RoadmapRecord | null> {
  const db = await getDb()
  return (await db.get('roadmap', 'local')) ?? null
}

export async function saveActiveSession(record: ActiveSessionRecord): Promise<void> {
  const db = await getDb()
  await db.put('activeSession', record)
}

export async function loadActiveSession(): Promise<ActiveSessionRecord | null> {
  const db = await getDb()
  return (await db.get('activeSession', 'local')) ?? null
}

export async function clearActiveSession(): Promise<void> {
  const db = await getDb()
  await db.delete('activeSession', 'local')
}

export async function clearAllData(): Promise<void> {
  const db = await getDb()
  await Promise.all([
    db.clear('profile'),
    db.clear('sessions'),
    db.clear('recordings'),
    db.clear('pitchAttempts'),
    db.clear('externalPractices'),
    db.clear('roadmap'),
    db.clear('activeSession'),
  ])
}
