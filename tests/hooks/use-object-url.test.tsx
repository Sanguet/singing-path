import { render, waitFor } from '@testing-library/react'
import { StrictMode } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { RecordingPlayer } from '../../src/components/RecordingPlayer'

describe('recording playback URL', () => {
  it('does not revoke the object URL that the audio player is using', async () => {
    let created = 0
    const live = new Set<string>()
    const create = vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
      created += 1
      const url = `blob:take-${created}`
      live.add(url)
      return url
    })
    const revoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation((url) => {
      live.delete(String(url))
    })

    const blob = new Blob(['take'], { type: 'audio/webm' })
    render(
      <StrictMode>
        <RecordingPlayer blob={blob} />
      </StrictMode>,
    )

    await waitFor(() => {
      const audio = document.querySelector('audio')
      expect(audio?.getAttribute('src')).toBeTruthy()
      expect(live.has(audio?.getAttribute('src') ?? '')).toBe(true)
    })

    create.mockRestore()
    revoke.mockRestore()
  })
})
