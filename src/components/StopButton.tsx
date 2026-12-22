import { STOP_COPY } from '../content/copy'

interface StopButtonProps {
  onStop: () => void
}

export function StopButton({ onStop }: StopButtonProps) {
  return (
    <button type="button" className="stop-button" onClick={onStop}>
      {STOP_COPY.stopButton}
    </button>
  )
}
