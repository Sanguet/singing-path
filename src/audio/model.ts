import { hzFromMidi } from './pitch'
import type { Melody } from '../domain/types'

let sharedContext: AudioContext | null = null
let activeOscillators: OscillatorNode[] = []
let playbackWait: number | null = null
let playbackResolve: (() => void) | null = null

function getContext(): AudioContext {
  if (!sharedContext) sharedContext = new AudioContext()
  return sharedContext
}

export function melodyDurationMs(melody: Melody, bpm = 80): number {
  const beats = melody.notes.reduce((sum, note) => sum + note.beats, 0)
  return (beats * 60 * 1000) / bpm
}

export function stopMelodyModel(): void {
  for (const oscillator of activeOscillators) {
    try {
      oscillator.stop()
    } catch {
      // Already stopped.
    }
  }
  activeOscillators = []
  if (playbackWait != null) {
    window.clearTimeout(playbackWait)
    playbackWait = null
  }
  playbackResolve?.()
  playbackResolve = null
}

export async function playMelodyModel(melody: Melody, bpm = 80): Promise<void> {
  stopMelodyModel()
  const context = getContext()
  if (context.state === 'suspended') await context.resume()
  const beatSeconds = 60 / bpm
  let time = context.currentTime + 0.05
  for (const note of melody.notes) {
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = hzFromMidi(note.midi)
    gain.gain.value = 0.08
    oscillator.connect(gain)
    gain.connect(context.destination)
    const duration = note.beats * beatSeconds
    oscillator.start(time)
    oscillator.stop(time + duration * 0.9)
    activeOscillators.push(oscillator)
    time += duration
  }
  const waitMs = Math.max(0, (time - context.currentTime) * 1000)
  await new Promise<void>((resolve) => {
    playbackResolve = resolve
    playbackWait = window.setTimeout(() => {
      playbackWait = null
      playbackResolve = null
      activeOscillators = []
      resolve()
    }, waitMs)
  })
}

export async function playTargetNote(midi: number, seconds = 1.2): Promise<void> {
  await playMelodyModel({
    id: 'target',
    name: 'objetivo',
    notes: [{ midi, beats: seconds * (80 / 60) }],
  })
}
