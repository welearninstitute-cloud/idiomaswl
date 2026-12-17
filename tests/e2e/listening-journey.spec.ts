import { expect, test, type Page } from '@playwright/test'
import { LISTENING_A1_ALL, type ListeningQuestion } from '../../src/data/practica/ingles-a1-listening'
import { balanceOptions } from '../../src/data/practica/listening-shuffle'

const path = '/practica/ingles/a1/escucha'
const progressKey = 'wl-listening-ingles-a1-progress'
const [first, second, previous] = balanceOptions(LISTENING_A1_ALL)
const directory = (page: Page) => page.locator('button[aria-controls="listening-episode-list"]')
const panel = (page: Page, stage: number) => page.locator(`#listening-player [data-stage="${stage}"]`)
const advance = (page: Page, stage: number) => panel(page, stage).locator('.listen-primary').click()
const fits = async (page: Page) => expect.poll(() => page.evaluate(
  () => document.documentElement.scrollWidth - window.innerWidth,
)).toBeLessThanOrEqual(0)

test('keyboard controls play the requested audio, rewind it and switch episodes', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => {
    if (request.url().includes('/audio/ingles/a1/')) requests.push(request.url())
  })
  await page.goto(path)
  const audio = page.locator('#listening-player audio')
  const play = page.locator('#listening-player .listen-play')
  const time = () => audio.evaluate((node: HTMLAudioElement) => node.currentTime)
  await expect(directory(page)).toHaveAttribute('aria-expanded', 'false')
  await expect(panel(page, 0)).toBeVisible()
  await expect(audio).toHaveAttribute('preload', 'none')
  expect(requests).toHaveLength(0)
  await play.press('Enter')
  await expect.poll(time).toBeGreaterThan(0)
  await play.press('Space')
  await expect(audio).toHaveJSProperty('paused', true)
  await page.locator('.listen-rate').press('Enter')
  await expect(audio).toHaveJSProperty('playbackRate', 0.75)
  const before = await time()
  await page.locator('.listen-timeline').press('PageUp')
  await expect.poll(time).toBeGreaterThan(before)
  const position = await time()
  await page.locator('.listen-rewind').press('Enter')
  await expect.poll(time).toBeCloseTo(Math.max(0, position - 5), 1)

  await advance(page, 0)
  await expect(panel(page, 1)).toBeVisible()
  await directory(page).press('Enter')
  await expect(directory(page)).toHaveAttribute('aria-expanded', 'true')
  const episodes = page.locator('#listening-episode-list button')
  await expect(episodes).toHaveCount(20)
  await episodes.nth(1).press('Enter')
  await expect(page).toHaveURL(url => url.searchParams.get('episodio') === second.id)
  await expect(directory(page)).toHaveAttribute('aria-expanded', 'false')
  await expect(panel(page, 0)).toBeVisible()
  await expect(audio).toHaveAttribute('src', '/audio/ingles/a1/listening-02.mp3')
  await expect(audio).toHaveJSProperty('paused', true)
  await expect.poll(time).toBe(0)
  await page.reload()
  await expect(audio).toHaveAttribute('src', '/audio/ingles/a1/listening-02.mp3')
  await fits(page)
})

test('a phone shows one question at a time and keeps earlier progress after the next episode', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 810 })
  await page.addInitScript(({ key, id }) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify([id]))
  }, { key: progressKey, id: previous.id })
  await page.goto(path)
  await advance(page, 0)
  await expect(panel(page, 1)).toBeVisible()
  await page.locator('.listen-play').click()
  const audio = page.locator('#listening-player audio')
  await expect(audio).toHaveJSProperty('paused', false)
  await page.locator('.listen-play').click()
  await expect(audio).toHaveJSProperty('paused', true)

  async function answer(stage: number, question: ListeningQuestion) {
    const current = panel(page, stage)
    await expect(current).toContainText(question.prompt)
    const answers = current.locator('.listen-options button')
    await expect(answers).toHaveCount(question.options.length)
    await expect(current.locator('.listen-primary')).toBeDisabled()
    const chosen = answers.nth(question.options.findIndex(option => option.correct))
    await chosen.click()
    await expect(chosen).toHaveAttribute('aria-pressed', 'true')
    await fits(page)
    await advance(page, stage)
  }

  await answer(1, first.gist)
  for (const detail of first.details) await answer(2, detail)
  const transcript = panel(page, 3).locator('.listen-transcript')
  await expect(transcript).toContainText(first.transcript[0].en)
  const translation = first.transcript.find(line => line.es.trim())?.es
  if (translation) {
    await panel(page, 3).locator('.listen-text-toggle').click()
    await expect(transcript).toContainText(translation)
  }
  await fits(page)
  await advance(page, 3)
  await expect(panel(page, 4).locator('.listen-transcript')).toContainText(first.transcript[0].en)
  await advance(page, 4)
  await answer(5, first.consolidation)
  await advance(page, 6)
  const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key) ?? '[]'), progressKey)
  await expect.poll(saved).toEqual(expect.arrayContaining([previous.id, first.id]))
  await panel(page, 6).locator('.listen-secondary').click()
  await expect(page).toHaveURL(url => url.searchParams.get('episodio') === second.id)
  await expect(panel(page, 0)).toBeVisible()
  await page.reload()
  await expect.poll(saved).toEqual(expect.arrayContaining([previous.id, first.id]))
  await fits(page)
})

for (const series of ['aleman/a2', 'japones/b1']) {
  test('the directory fits a 320 px screen in ' + series, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 })
    await page.goto('/practica/' + series + '/escucha')
    await expect(directory(page)).toHaveAttribute('aria-expanded', 'false')
    await fits(page)
    await directory(page).click()
    const episodes = page.locator('#listening-episode-list button')
    await expect(episodes).toHaveCount(20)
    await expect(episodes.first()).toBeVisible()
    await fits(page)
    await episodes.last().click()
    await expect(directory(page)).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('#listening-player audio')).toHaveAttribute('src', '/audio/' + series + '/listening-20.mp3')
    await advance(page, 0)
    await expect(panel(page, 1)).toBeVisible()
    await fits(page)
  })
}

test('both PDFs check access on demand and belong to the selected episode', async ({ page }) => {
  let checks = 0
  await page.route('**/api/material-access', route => {
    checks++
    return route.fulfill({ status: 200, json: { allowed: true } })
  })
  await page.goto(path + '?episodio=' + second.id)
  await expect(page.locator('#listening-player audio')).toHaveAttribute('src', '/audio/ingles/a1/listening-02.mp3')
  const buttons = page.locator('#listening-player [data-exam-download]')
  await expect(buttons).toHaveCount(2)
  expect(checks).toBe(0)
  const names = []
  for (const button of await buttons.all()) {
    const download = page.waitForEvent('download', { timeout: 30000 })
    await button.click()
    names.push((await download).suggestedFilename())
    expect(checks).toBe(names.length)
  }
  expect(names).toEqual(expect.arrayContaining([
    expect.stringContaining(second.id + '-preguntas.pdf'),
    expect.stringContaining(second.id + '-transcripcion.pdf'),
  ]))
})
