export interface DecodedMono {
  buffer: Float32Array
  sampleRate: number
}

export async function decodeRecordingMono(blob: Blob): Promise<DecodedMono | null> {
  if (typeof AudioContext === 'undefined') return null
  const context = new AudioContext()
  try {
    const encoded = await blob.arrayBuffer()
    const audio = await context.decodeAudioData(encoded.slice(0))
    const channel = audio.getChannelData(0)
    const buffer = new Float32Array(channel.length)
    buffer.set(channel)
    return { buffer, sampleRate: audio.sampleRate }
  } catch {
    return null
  } finally {
    await context.close()
  }
}
