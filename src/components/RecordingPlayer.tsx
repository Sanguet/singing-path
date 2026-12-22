import { useObjectUrl } from '../hooks/useObjectUrl'

interface RecordingPlayerProps {
  blob: Blob
  onPlay?: () => void
}

export function RecordingPlayer({ blob, onPlay }: RecordingPlayerProps) {
  const url = useObjectUrl(blob)
  if (!url) return null

  return (
    <audio controls src={url} onPlay={onPlay}>
      Tu navegador no puede reproducir esta grabación.
    </audio>
  )
}
