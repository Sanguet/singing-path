import { useEffect, useRef } from 'react'

interface RecordingPlayerProps {
  blob: Blob
  onPlay?: () => void
}

export function RecordingPlayer({ blob, onPlay }: RecordingPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const url = URL.createObjectURL(blob)
    audio.src = url
    return () => {
      audio.removeAttribute('src')
      audio.load()
      URL.revokeObjectURL(url)
    }
  }, [blob])

  return (
    <audio ref={audioRef} controls onPlay={onPlay}>
      Tu navegador no puede reproducir esta grabación.
    </audio>
  )
}
