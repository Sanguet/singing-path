import { hzFromMidi } from './pitch'
import type { Melody } from '../domain/types'

let sharedContext: AudioContext | null = null

function getContext(): AudioContext {
  if (!sharedContext) sharedContext = new AudioContext()
  return sharedContext
}

export async function playMelodyModel(melody: Melody, bpm = 80): Promise<void> {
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
    time += duration
  }
  const waitMs = Math.max(0, (time - context.currentTime) * 1000)
  await new Promise((resolve) => {
    window.setTimeout(resolve, waitMs)
  })
}

export async function playTargetNote(midi: number, seconds = 1.2): Promise<void> {
  await playMelodyModel({ id: 'target', name: 'objetivo', notes: [{ midi, beats: seconds * (80 / 60) }] })
}
