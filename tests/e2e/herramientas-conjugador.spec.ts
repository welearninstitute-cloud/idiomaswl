import { expect, test } from '@playwright/test'

const languages = ['ingles', 'italiano', 'frances', 'portugues', 'aleman', 'ruso', 'japones', 'coreano']
const selector = '/herramientas/conjugador'

test('Más herramientas abre el selector y mantiene el acceso al conjugador general', async ({ page }) => {
  await page.goto('/herramientas')
  const tools = page.getByRole('region', { name: 'Más herramientas' })
  await expect(tools.getByRole('link')).toHaveCount(6)
  const card = tools.getByRole('link', { name: /Conjugador de verbos/ })
  await expect(card).toHaveAttribute('href', selector)
  await card.press('Enter')
  await expect(page).toHaveURL(selector)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Conjugador de verbos por idioma')
  const links = page.locator('ul a[href^="/conjugador/"]')
  await expect(links).toHaveCount(languages.length)
  for (const [index, language] of languages.entries()) {
    await expect(links.nth(index)).toHaveAttribute('href', '/conjugador/' + language)
    await expect(links.nth(index).locator('[lang]')).toBeVisible()
    await expect(links.nth(index)).toContainText(/\d[\d.]* fichas/)
  }
  await expect(page.getByRole('link', { name: /Abrir el conjugador general/ })).toHaveAttribute('href', '/conjugador')
  await links.first().click()
  await expect(page).toHaveURL(/\/conjugador\/ingles$/)
})

test.describe('acceso móvil sin JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } })

  test('las ocho tarjetas se sirven en el HTML y enlazan a las fichas originales', async ({ page }) => {
    await page.goto('/herramientas')
    await page.locator(`a[href="${selector}"]`).click()
    const links = page.locator('ul a[href^="/conjugador/"]')
    await expect(links).toHaveCount(languages.length)
    await expect(links.last()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    await links.last().click()
    await expect(page).toHaveURL(/\/conjugador\/coreano$/)
  })
})
