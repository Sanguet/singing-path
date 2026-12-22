import { useEffect, useRef, useState } from 'react'
import { detectPitchHz, type PitchSample } from '../audio/pitch'
import { requestMicrophone, stopStream } from '../audio/mic'

export function usePitchMonitor(enabled: boolean) {
  const [hz, setHz] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const samplesRef = useRef<PitchSample[]>([])
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    if (!enabled) {
      stopStream(streamRef.current)
      streamRef.current = null
      return
    }

    let cancelled = false
    let frame = 0
    let context: AudioContext | null = null
    samplesRef.current = []

    async function run() {
      try {
        const stream = await requestMicrophone()
        if (cancelled) {
          stopStream(stream)
          return
        }
        streamRef.current = stream
        context = new AudioContext()
        const source = context.createMediaStreamSource(stream)
        const analyser = context.createAnalyser()
        analyser.fftSize = 2048
        source.connect(analyser)
        const buffer = new Float32Array(analyser.fftSize)
        let last = performance.now()

        const tick = () => {
          if (cancelled || !context) return
          analyser.getFloatTimeDomainData(buffer)
          const detected = detectPitchHz(buffer, context.sampleRate)
          const now = performance.now()
          samplesRef.current.push({ hz: detected, durationMs: now - last })
          last = now
          setHz(detected)
          frame = window.setTimeout(tick, 80)
        }
        tick()
      } catch {
        setError('No se detecta tono usable porque el micrófono no está disponible.')
      }
    }

    void run()
    return () => {
      cancelled = true
      window.clearTimeout(frame)
      stopStream(streamRef.current)
      streamRef.current = null
      void context?.close()
    }
  }, [enabled])

  return { hz: enabled ? hz : null, error, samples: samplesRef }
}
