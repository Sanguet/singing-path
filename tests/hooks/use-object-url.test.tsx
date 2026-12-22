import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { useObjectUrl } from '../../src/hooks/useObjectUrl'

function Probe({ blob }: { blob: Blob }) {
  const url = useObjectUrl(blob)
  const [clicks, setClicks] = useState(0)
  return (
    <div>
      <p>{url}</p>
      <button type="button" onClick={() => setClicks((value) => value + 1)}>
        Re-render {clicks}
      </button>
    </div>
  )
}

describe('useObjectUrl', () => {
  it('keeps the same object URL across re-renders so the first play click can work', async () => {
    const user = userEvent.setup()
    const create = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:take-1')
    const revoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined)
    const blob = new Blob(['take'], { type: 'audio/webm' })
    render(<Probe blob={blob} />)

    expect(screen.getByText('blob:take-1')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Re-render 0' }))
    expect(screen.getByRole('button', { name: 'Re-render 1' })).toBeInTheDocument()
    expect(screen.getByText('blob:take-1')).toBeInTheDocument()
    expect(create).toHaveBeenCalledTimes(1)

    create.mockRestore()
    revoke.mockRestore()
  })
})
