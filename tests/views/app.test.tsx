import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../../src/App'
import { ROADMAP_CONTENT } from '../../src/content/roadmap-content'
import { ROADMAP_STEPS } from '../../src/domain/roadmap'
import { clearAllData } from '../../src/storage/db'
import { afterEach } from 'vitest'

describe('views', () => {
  beforeEach(async () => {
    await clearAllData()
    window.history.pushState({}, '', '/')
  })

  afterEach(() => {
    cleanup()
  })

  it('shows the Spanish role notice and blocks practice until confirmed', async () => {
    render(<App />)
    expect(await screen.findByRole('heading', { name: 'Singing Path' })).toBeInTheDocument()
    expect(screen.getByText(/compañera de práctica/i)).toBeInTheDocument()
    expect(screen.getByText(/no diagnostica/i)).toBeInTheDocument()
    expect(screen.getByText(/no reemplaza a un profesor/i)).toBeInTheDocument()
    expect(screen.getByText(/no promete resultados/i)).toBeInTheDocument()
    expect(screen.getByText(/no ve la laringe/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Continuar' })).toBeDisabled()
    expect(screen.queryByText(/método probado/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/30 días/i)).not.toBeInTheDocument()
  })

  it('does not offer warmup when hoarseness is marked', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByRole('heading', { name: 'Singing Path' })
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    expect(await screen.findByRole('heading', { name: 'Chequeo de salud' })).toBeInTheDocument()
    await user.click(screen.getByLabelText('Ronquera'))
    expect(screen.queryByRole('button', { name: 'Puedo practicar' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Ver indicaciones para parar' }))
    expect(await screen.findByRole('heading', { name: 'La práctica está detenida' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Calentamiento' })).not.toBeInTheDocument()
    expect(screen.getByText(/no fuerces/i)).toBeInTheDocument()
  })

  it('asks for a baseline take without a live pitch meter', async () => {
    const user = userEvent.setup()
    render(<App />)
    await screen.findByRole('heading', { name: 'Singing Path' })
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: 'Continuar' }))
    await user.click(await screen.findByRole('button', { name: 'Puedo practicar' }))
    await user.click(await screen.findByRole('button', { name: 'Continuar' }))
    expect(await screen.findByRole('heading', { name: 'Línea de base' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Empezar la toma' })).toBeInTheDocument()
    expect(screen.getByText(/uno, dos, tres, cuatro/i)).toBeInTheDocument()
    expect(screen.getByText(/no suena, para que el micrófono no la grabe/i)).toBeInTheDocument()
    expect(screen.queryByText(/Indicador de tono/)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Grabar' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Detener' })).not.toBeInTheDocument()
    expect(screen.getByRole('list', { name: 'Pasos del inicio' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toBeInTheDocument()
  })
})

describe('roadmap content', () => {
  it('has 49 short labels and extended texts from the functional spec', () => {
    expect(ROADMAP_STEPS).toHaveLength(49)
    expect(ROADMAP_CONTENT).toHaveLength(49)
    for (const step of ROADMAP_STEPS) {
      const content = ROADMAP_CONTENT.find((item) => item.id === step.id)
      expect(content?.shortLabel).toBe(step.shortLabel)
      expect(content?.purpose.length).toBeGreaterThan(10)
      expect(content?.action.length).toBeGreaterThan(10)
      expect(content?.notMeaning.length).toBeGreaterThan(10)
      expect(content?.completion).toMatch(/no significa que ya sepas cantar/)
    }
  })

  it('names mix, style and interpretation as later topics, without brand methods', () => {
    const advanced = ROADMAP_CONTENT.filter((step) =>
      ['mix_later', 'style_later', 'interpretation_later', 'no_brand_method'].includes(step.id),
    )
    expect(advanced.find((step) => step.id === 'mix_later')?.purpose).toMatch(/tema posterior/)
    expect(advanced.find((step) => step.id === 'style_later')?.purpose).toMatch(/tema posterior/)
    expect(advanced.find((step) => step.id === 'interpretation_later')?.purpose).toMatch(/tema posterior/)
    const brand = ROADMAP_CONTENT.find((step) => step.id === 'no_brand_method')
    expect(brand?.action).toMatch(/no se presenta como una de ellas/)
    const joined = ROADMAP_CONTENT.map((step) => `${step.purpose} ${step.action}`).join(' ')
    expect(joined).not.toMatch(/método probado/)
    expect(joined).not.toMatch(/ya sabes cantar”\./)
  })
})
