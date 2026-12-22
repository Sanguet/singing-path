export const MIC_EXPLANATION =
  'El micrófono se usa en este equipo para grabar tu voz y para estimar el tono. El audio no se envía a un servidor.'

export async function requestMicrophone(): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Este navegador no permite usar el micrófono.')
  }
  return navigator.mediaDevices.getUserMedia({ audio: true, video: false })
}

export function stopStream(stream: MediaStream | null): void {
  stream?.getTracks().forEach((track) => track.stop())
}
