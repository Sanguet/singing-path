import type { Melody } from '../domain/types'

export const BASELINE_MELODY_ID = 'linea-base'

export const PRACTICE_MELODIES: Melody[] = [
  {
    id: BASELINE_MELODY_ID,
    name: 'Línea de base',
    notes: [
      { midi: 60, beats: 1 },
      { midi: 62, beats: 1 },
      { midi: 64, beats: 1 },
      { midi: 62, beats: 1 },
      { midi: 60, beats: 2 },
    ],
  },
  {
    id: 'melodia-corta',
    name: 'Melodía corta',
    notes: [
      { midi: 60, beats: 1 },
      { midi: 62, beats: 1 },
      { midi: 64, beats: 2 },
      { midi: 62, beats: 1 },
      { midi: 60, beats: 2 },
    ],
  },
  {
    id: 'pocas-notas',
    name: 'Pocas notas',
    notes: [
      { midi: 60, beats: 1 },
      { midi: 62, beats: 1 },
      { midi: 60, beats: 2 },
    ],
  },
  {
    id: 'melodia-estrecha',
    name: 'Melodía estrecha',
    notes: [
      { midi: 60, beats: 1 },
      { midi: 62, beats: 1 },
      { midi: 60, beats: 2 },
    ],
  },
]

export function melodyById(id: string): Melody {
  return PRACTICE_MELODIES.find((melody) => melody.id === id) ?? PRACTICE_MELODIES[0]
}
