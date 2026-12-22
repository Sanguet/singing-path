export interface ActiveRecording {
  recorder: MediaRecorder
  chunks: Blob[]
  mimeType: string
}

export function startRecorder(stream: MediaStream): ActiveRecording {
  const mimeType = MediaRecorder.isTypeSupported('audio/webm')
    ? 'audio/webm'
    : MediaRecorder.isTypeSupported('audio/mp4')
      ? 'audio/mp4'
      : ''
  const recorder = mimeType
    ? new MediaRecorder(stream, { mimeType })
    : new MediaRecorder(stream)
  const chunks: Blob[] = []
  recorder.addEventListener('dataavailable', (event) => {
    if (event.data.size > 0) chunks.push(event.data)
  })
  recorder.start()
  return { recorder, chunks, mimeType: recorder.mimeType || mimeType || 'audio/webm' }
}

export function stopRecorder(active: ActiveRecording): Promise<Blob> {
  return new Promise((resolve, reject) => {
    active.recorder.addEventListener('stop', () => {
      resolve(new Blob(active.chunks, { type: active.mimeType }))
    })
    active.recorder.addEventListener('error', () => {
      reject(new Error('No se pudo terminar la grabación.'))
    })
    if (active.recorder.state !== 'inactive') active.recorder.stop()
    else resolve(new Blob(active.chunks, { type: active.mimeType }))
  })
}
