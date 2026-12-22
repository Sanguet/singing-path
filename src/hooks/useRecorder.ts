import { useCallback, useRef, useState } from 'react'
import { MIC_EXPLANATION, requestMicrophone, stopStream } from '../audio/mic'
import { startRecorder, stopRecorder, type ActiveRecording } from '../audio/recorder'

export function useRecorder() {
  const streamRef = useRef<MediaStream | null>(null)
  const activeRef = useRef<ActiveRecording | null>(null)
  const [status, setStatus] = useState<'idle' | 'recording' | 'ready' | 'error'>('idle')
  const [blob, setBlob] = useState<Blob | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [mimeType, setMimeType] = useState('audio/webm')

  const stopAll = useCallback(() => {
    if (activeRef.current && activeRef.current.recorder.state !== 'inactive') {
      activeRef.current.recorder.stop()
    }
    stopStream(streamRef.current)
    streamRef.current = null
    activeRef.current = null
  }, [])

  const start = useCallback(async () => {
    setError(null)
    try {
      const stream = await requestMicrophone()
      streamRef.current = stream
      const active = startRecorder(stream)
      activeRef.current = active
      setMimeType(active.mimeType)
      setBlob(null)
      setStatus('recording')
      return true
    } catch {
      setStatus('error')
      setError(
        `No se pudo usar el micrófono. ${MIC_EXPLANATION} Si el permiso fue denegado, la toma no se guarda.`,
      )
      return false
    }
  }, [])

  const stop = useCallback(async () => {
    if (!activeRef.current) return null
    try {
      const recorded = await stopRecorder(activeRef.current)
      stopStream(streamRef.current)
      streamRef.current = null
      activeRef.current = null
      setBlob(recorded)
      setStatus('ready')
      return recorded
    } catch {
      setStatus('error')
      setError('No se pudo terminar la grabación.')
      return null
    }
  }, [])

  const reset = useCallback(() => {
    stopAll()
    setBlob(null)
    setStatus('idle')
    setError(null)
  }, [stopAll])

  return { status, blob, error, mimeType, start, stop, reset, stopAll, explanation: MIC_EXPLANATION }
}
