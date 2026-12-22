import { expect, test } from '@playwright/test'

async function finishOnboarding(page: import('@playwright/test').Page) {
  await page.goto('/')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Puedo practicar' }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Empezar la toma' }).click()
  await expect(page.getByText('uno', { exact: true })).toBeVisible()
  await expect(page.getByText(/Indicador de tono/)).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Aceptar esta toma' })).toBeEnabled({ timeout: 20000 })
  await expect(page.getByText(/Esto muestra qué tan cerca o lejos estuvo la voz/)).toBeVisible()
  await expect(page.locator('.note-closeness li')).toHaveCount(5)
  await page.getByRole('button', { name: 'Aceptar esta toma' }).click()
  await page.getByRole('button', { name: 'No pude medir el rango' }).click()
  await expect(page.getByRole('heading', { name: 'Plan de hoy' })).toBeVisible()
}

test('onboarding reaches today plan and song stays blocked before warmup', async ({ page }) => {
  await finishOnboarding(page)
  await expect(page.getByText('Salud')).toBeVisible()
  await expect(page.getByText('Calentamiento')).toBeVisible()
  await expect(page.getByText('Un foco')).toBeVisible()
  await expect(page.getByText('Canción cómoda')).toBeVisible()
  await page.goto('/sesion/cancion')
  await expect(page.getByRole('heading', { name: 'Plan de hoy' })).toBeVisible()
})

test('health stop during focus does not complete the session', async ({ page }) => {
  await finishOnboarding(page)
  await page.getByRole('button', { name: 'Empezar la sesión' }).click()
  await page.getByRole('button', { name: 'Puedo practicar' }).click()
  await page.getByRole('button', { name: 'Marcar este tramo' }).nth(0).click()
  await page.getByRole('button', { name: 'Marcar este tramo' }).nth(0).click()
  await page.getByRole('button', { name: 'Marcar este tramo' }).nth(0).click()
  await page.getByRole('button', { name: 'Pasar al foco' }).click()
  await page.getByRole('button', { name: 'Parar: me duele o estoy ronco' }).click()
  await expect(page.getByRole('heading', { name: 'La práctica está detenida' })).toBeVisible()
  await page.getByRole('link', { name: 'Progreso' }).click()
  await expect(page.getByText('Sesiones completadas: 0')).toBeVisible()
  await expect(page.getByText('Sesiones interrumpidas por salud: 1')).toBeVisible()
})

test('roadmap first view stays short and a marked step keeps its days', async ({ page }) => {
  await finishOnboarding(page)
  await page.getByRole('link', { name: 'Camino de práctica' }).click()
  await expect(page.getByText('Etapa actual: Principiante')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Para qué es esta app' })).toBeVisible()
  await expect(page.getByText('Paso siguiente: Cuándo parar')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Cuándo consultar' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Marcar como completado' }).click()
  await expect(page.getByText('Paso siguiente: Hidratación y voz tomada')).toBeVisible()
  await page.reload()
  await page.getByRole('button', { name: 'Desplegar etapa' }).first().click()
  await expect(page.getByText(/Días: 0/)).toBeVisible()
  await page.getByRole('link', { name: 'Hoy' }).click()
  await expect(page.getByText('Foco de hoy: Aire y emisión estable')).toBeVisible()
})

test('real song practice can be saved without a score', async ({ page }) => {
  await finishOnboarding(page)
  await page.getByRole('link', { name: /Canción real/ }).click()
  await page.getByRole('button', { name: 'Puedo practicar' }).click()
  await expect(page.getByRole('heading', { name: 'Canción real (opcional)' })).toBeVisible()
  await expect(page.getByText(/210 canciones/)).toBeVisible()
  await expect(page.locator('input[placeholder*="http"]')).toHaveCount(0)
  await page.getByRole('button', { name: 'Grabar en Singing Path' }).click()
  await page.waitForTimeout(600)
  await page.getByRole('button', { name: 'Detener' }).click()
  await page.getByLabel('Nombre de la canción').fill('Example Song')
  await page.getByRole('button', { name: 'Guardar práctica' }).click()
  await expect(page.getByText(/sin puntaje/)).toBeVisible()
  await expect(page.getByText(/puntaje anotado: 0/)).toHaveCount(0)
})

test('reloading mid-session keeps the warmup instead of today plan', async ({ page }) => {
  await finishOnboarding(page)
  await page.getByRole('button', { name: 'Empezar la sesión' }).click()
  await page.getByRole('button', { name: 'Puedo practicar' }).click()
  await expect(page.getByRole('heading', { name: 'Calentamiento' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Calentamiento' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Plan de hoy' })).toHaveCount(0)
})

test('range view offers live pitch capture and the bounded note list', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Puedo practicar' }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Empezar la toma' }).click()
  await expect(page.getByText('uno', { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Aceptar esta toma' })).toBeEnabled({ timeout: 20000 })
  await page.getByRole('button', { name: 'Aceptar esta toma' }).click()
  await expect(page.getByRole('heading', { name: 'Rango cómodo' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Cantar la nota grave' })).toBeVisible()
  await expect(page.getByLabel('Nota más grave')).toBeVisible()
  await expect(page.getByRole('button', { name: 'No pude medir el rango' })).toBeVisible()
})

test('baseline recording keeps the melody visible and does not play the model', async ({ page }) => {
  await page.addInitScript(() => {
    const original = AudioContext.prototype.createOscillator
    ;(window as Window & { __oscillatorStarts?: number }).__oscillatorStarts = 0
    AudioContext.prototype.createOscillator = function createOscillator() {
      const oscillator = original.call(this)
      const start = oscillator.start.bind(oscillator)
      oscillator.start = (...args) => {
        const state = window as Window & { __oscillatorStarts?: number }
        state.__oscillatorStarts = (state.__oscillatorStarts ?? 0) + 1
        return start(...args)
      }
      return oscillator
    }
  })
  await page.goto('/')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Puedo practicar' }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Empezar la toma' }).click()
  await expect(page.getByText(/Canta siguiendo las notas en pantalla/)).toBeVisible({ timeout: 10000 })
  await expect(page.getByText(/Melodía:/)).toBeVisible()
  await expect(page.getByRole('button', { name: 'Oír el modelo' })).toBeDisabled()
  await expect
    .poll(async () => page.evaluate(() => (window as Window & { __oscillatorStarts?: number }).__oscillatorStarts ?? 0))
    .toBe(0)
})

test('the first play click after a baseline take starts playback', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Puedo practicar' }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Empezar la toma' }).click()
  await expect(page.getByRole('button', { name: 'Aceptar esta toma' })).toBeEnabled({ timeout: 20000 })
  const audio = page.locator('audio')
  await expect(audio).toBeVisible()
  await expect
    .poll(async () =>
      audio.evaluate(async (element: HTMLAudioElement) => {
        try {
          const response = await fetch(element.currentSrc || element.src)
          return response.ok
        } catch {
          return false
        }
      }),
    )
    .toBe(true)
  const box = await audio.boundingBox()
  expect(box).toBeTruthy()
  await page.mouse.click((box?.x ?? 0) + 18, (box?.y ?? 0) + (box?.height ?? 0) / 2)
  await expect
    .poll(async () =>
      audio.evaluate((element: HTMLAudioElement) => !element.paused && element.currentTime > 0),
    )
    .toBe(true)
})

test('deleting local data returns to the notice', async ({ page }) => {
  await finishOnboarding(page)
  await page.getByRole('navigation', { name: 'Ayuda y secciones' }).getByRole('link', { name: 'Ajustes' }).click()
  await page.getByRole('button', { name: 'Borrar datos locales' }).click()
  await page.getByRole('button', { name: 'Confirmar borrado' }).click()
  await expect(page.getByRole('heading', { name: 'Singing Path' })).toBeVisible()
})
