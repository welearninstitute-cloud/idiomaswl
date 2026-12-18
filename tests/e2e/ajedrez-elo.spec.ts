import { expect, test, type FrameLocator, type Page } from '@playwright/test'

const route = '/herramientas/ajedrez/test-elo'
const skills = ['Táctica', 'Posición', 'A ciegas']

test.use({ contextOptions: { reducedMotion: 'reduce' } })

async function playRound(page: Page, perfect: boolean) {
  await page.goto(route)
  const game = page.frameLocator('iframe[title*="Misión Elo"]')
  const progress = game.getByRole('progressbar', { name: 'Retos completados' })
  const board = game.getByRole('group', { name: 'Tablero con blancas abajo' })
  const hidden = game.getByRole('group', { name: 'Tablero sin piezas' })
  const check = game.getByRole('button', { name: 'Comprobar' })
  const positions = new Set<string>()

  for (let i = 0; i < 15; i++) {
    const skill = i % 3
    // En la segunda ronda solo se acierta el primer reto de memoria, con ayuda.
    const peek = !perfect && i === 2
    const hit = perfect || peek
    const level = perfect ? 1 + Math.floor(i / 3) : skill === 2 && i > 2 ? 2 : 1
    await expect(progress).toHaveAttribute('aria-valuenow', String(i))
    await expect(game.locator('.badges .tag')).toHaveText(skills[skill])
    await expect(game.locator('.difficulty')).toHaveText(`Nivel ${level}`)
    await expect(board).toBeVisible()
    const pieces = await board.locator('.tile[aria-label]').evaluateAll(tiles => tiles.map(tile => tile.ariaLabel))
    expect(pieces.length).toBeGreaterThanOrEqual(2)
    const position = `${skill}-${pieces.join('|')}`
    expect(positions.has(position), `Posición repetida en el reto ${i + 1}`).toBe(false)
    positions.add(position)

    if (skill === 2) {
      const hide = game.getByRole('button', { name: 'Ya memoricé' })
      await hide.click()
      await expect(hidden).toBeVisible()
      await expect(hidden.locator('.piece')).toHaveCount(0)
      if (peek) {
        await hidden.getByRole('button').first().click()
        await expect(check).toBeEnabled()
        await game.getByRole('button', { name: /Volver a mirar/ }).click()
        await expect(board).toBeVisible()
        await hide.click()
        await expect(hidden).toBeVisible()
      }
    }

    // El orden visual A–D se mezcla. El índice del banco se conserva en data-do.
    const choices = game.locator('.choices')
    await expect(choices.getByRole('button')).toHaveCount(4)
    await expect(check).toBeDisabled()
    if (i === 0) {
      await choices.locator('[data-do="choose-2"]').click()
      await expect(check).toBeEnabled()
      await game.getByRole('button', { name: 'Deshacer' }).click()
      await expect(check).toBeDisabled()
    }
    await choices.locator(`[data-do="choose-${hit ? 0 : 1}"]`).click()
    await expect(progress).toHaveAttribute('aria-valuenow', String(i))
    await check.click()
    await expect(progress).toHaveAttribute('aria-valuenow', String(i + 1))
    await expect(check).toHaveCount(0)
    await expect(game.locator('[data-do="mine"]')).toHaveCount(hit ? 0 : 1)
    if (peek) {
      await expect(game.locator('.level-note')).toContainText('Con ayuda')
      await page.reload()
      await expect(progress).toHaveAttribute('aria-valuenow', '3')
      await expect(game.locator('.level-note')).toContainText('Con ayuda')
    }
    await game.getByRole('button', { name: i === 14 ? 'Ver mi rango' : 'Siguiente reto' }).click()
  }
  await expect(game.getByRole('heading', { name: '¡Misión cumplida!' })).toBeVisible()
  if (perfect) await expect(game.locator('.score strong')).toHaveText(/^\d+–\d+$/)
  else await expect(game.locator('.no-number')).toHaveText('Aún sin rango')
  await expect(game.locator('.skillrow b')).toHaveText(perfect ? ['5/5', '5/5', '5/5'] : ['0/5', '0/5', '1/5'])
  return game
}

async function review(game: FrameLocator) {
  const score = await game.locator('.score').innerText()
  await game.getByRole('button', { name: 'Repasar' }).click()
  await expect(game.getByRole('heading', { name: 'Reto 1', exact: true })).toBeVisible()
  await expect(game.getByRole('button', { name: 'Reto anterior' })).toBeDisabled()
  await game.getByRole('button', { name: /Tu elección/ }).click()
  await expect(game.locator('[data-do="mine"]')).toHaveAttribute('aria-pressed', 'true')
  await game.locator('[data-do="solution"]').click()
  await game.getByRole('button', { name: 'Reto siguiente' }).click()
  await expect(game.getByRole('heading', { name: 'Reto 2', exact: true })).toBeVisible()
  await game.getByRole('button', { name: 'Ver resultado' }).click()
  expect(await game.locator('.score').innerText()).toBe(score)
  await expect(game.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '15')
}

test('Misión Elo · quince aciertos llevan cada habilidad del nivel 1 al 5', async ({ page }) => {
  const game = await playRound(page, true)
  await expect(game.locator('.report')).toContainText('Jugaste sin pistas')
  await game.getByRole('button', { name: 'Otra ronda' }).click()
  await expect(game.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
  await expect(game.locator('.difficulty')).toHaveText('Nivel 1')
  await expect(game.getByRole('button', { name: 'Comprobar' })).toBeDisabled()
})

test('Misión Elo móvil · los fallos mantienen el nivel, el vistazo cuenta y el repaso conserva el resultado', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const game = await playRound(page, false)
  await expect(game.locator('.report')).toContainText('Usaste ayuda en 1 reto.')
  await review(game)
})
