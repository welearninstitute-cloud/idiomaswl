import { expect, test, type Page } from '@playwright/test'
import cafe from '../../src/data/reading/exercises/en-a1-my-morning-at-the-cafe.json'
import french from '../../src/data/reading/exercises/fr-a1-le-chat-du-troisieme-etage.json'
import extensions from '../../src/data/reading/worksheet-extensions/en.json'

const path = '/practica/ingles/a1/lectura/my-morning-at-the-cafe'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const fits = async (page: Page) => expect.poll(() => page.evaluate(
  () => document.documentElement.scrollWidth - window.innerWidth,
)).toBe(0)

test('a student can read the complete story immediately, with or without the guide', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 850 })
  await page.goto(path)
  const text = page.locator('[data-reading-passage]')
  await expect(text).toBeVisible()
  await expect(text.locator('p')).toHaveCount(5)
  expect((await text.innerText()).split(/\s+/).join(' ')).toEqual(cafe.content.targetText + ' ' + extensions['en-a1-my-morning-at-the-cafe'])
  await expect(page.getByText('121 palabras')).toBeVisible()
  await expect(page.getByText('Sigue leyendo')).toHaveCount(0)
  await expect(button(page, 'Escuchar el inicio')).toBeVisible()
  await button(page, 'Índice').click()
  await expect(page.locator('#reading-sibling-list a')).toHaveCount(10)
  await button(page, 'Índice').click()
  await text.getByText('orders', { exact: true }).nth(1).click()
  await expect(text.getByRole('status')).toHaveText('pide')
  await button(page, 'Aumentar letra').click()
  await expect(text).toHaveCSS('font-size', '22px')
  const vocabulary = page.locator('article aside h2').filter({ hasText: 'Vocabulario' })
  await expect(vocabulary).toBeVisible()
  await button(page, 'Solo texto').click()
  await expect(text.locator('button')).toHaveCount(0)
  await expect(vocabulary).toBeHidden()
  await page.keyboard.press('Escape')
  await expect(text.locator('button')).toHaveCount(5)
  await expect(vocabulary).toBeVisible()
  await fits(page)
})

for (const [url, content] of [
  [path, cafe],
  ['/practica/frances/a1/lectura/le-chat-du-troisieme-etage', french],
] as const) {
  test('graded choices, true/false and ordering in ' + content.id, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 810 })
    await page.goto(url)
    await button(page, 'Preguntas').click()
    const side = page.locator('section[aria-labelledby="reading-question"]')
    for (const [i, q] of content.questions.entries()) {
      await expect(side.locator('h2')).toContainText(q.prompt)
      await fits(page)
      if (!i) {
        const wrong = q.options.find(option => option.id !== q.answer)!
        await side.getByText(wrong.text, { exact: true }).click()
        await button(page, 'Comprobar').click()
        await expect(side.getByRole('status')).toContainText('Pista')
      }
      for (const id of Array.isArray(q.answer) ? q.answer : [q.answer]) {
        const label = q.options.find(option => option.id === String(id))!.text
        await side.getByText(label, { exact: true }).click()
      }
      await button(page, 'Comprobar').click()
      await expect(side.locator('[data-correct=true]')).toBeVisible()
      await button(page, i + 1 < content.questions.length ? 'Siguiente pregunta' : 'Ir a Tu turno').click()
    }
    await page.locator('#reading-production').fill('I usually have tea at home. Then I walk to school.')
    await button(page, 'Lectura').click()
    await button(page, 'Tu turno').click()
    await expect(page.locator('#reading-production')).toHaveValue(/walk to school/)
    await button(page, 'Ver mi resultado').click()
    await expect(page.getByText(content.questions.length + '/' + content.questions.length, { exact: true })).toBeVisible()
    await fits(page)
    await button(page, 'Reintentar').click()
    await expect(button(page, 'Lectura')).toHaveAttribute('aria-pressed', 'true')
  })
}

test('advanced Japanese retains the directory, glossary and language-specific units', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 })
  await page.goto('/en/practice/japanese/c2/reading/a-name-on-the-map')
  const text = page.locator('[data-reading-passage][lang=ja]')
  await expect(text).toBeVisible()
  await expect(page.locator('article header').getByText(/characters/)).toBeVisible()
  await expect(page.locator('article audio[src]')).toHaveCount(0)
  await expect(page.locator('#reading-sibling-list a')).toHaveCount(20)
  await text.getByRole('button').first().click()
  await expect(text.getByRole('status')).toBeVisible()
  await fits(page)
  await button(page, 'Questions').click()
  await expect(page.getByText('Question 1 of 6')).toBeVisible()
  await button(page, 'Your turn').click()
  await expect(page.locator('#reading-production')).toBeVisible()
  await fits(page)
})

test('the PDF is generated only on demand after the access check', async ({ page }) => {
  let accessChecks = 0
  await page.route('**/api/material-access', route => {
    accessChecks++
    return route.fulfill({ status: 200, json: { allowed: true } })
  })
  await page.goto(path)
  const download = page.waitForEvent('download', { timeout: 30000 })
  expect(accessChecks).toBe(0)
  await page.locator('article [data-exam-download]').click()
  expect((await download).suggestedFilename()).toMatch(/\.pdf$/i)
  expect(accessChecks).toBe(1)
})
