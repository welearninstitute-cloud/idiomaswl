import { expect, test, type Locator } from '@playwright/test'

const hub = '/herramientas/ajedrez'
const testElo = `${hub}/test-elo`
const base = '/kids/ingles-ajedrez/practica/actividad/'
const activities = [
  ['mate', /\bmates?\b/i, /checkmates?/i],
  ['tactic', /táctic/i, /tactics?/i],
  ['principles', /Conceptos/i, /principles?/i],
  ['opening', /aperturas?/i, /openings?/i],
  ['gambit', /gambitos?/i, /gambits?\b/i],
  ['endgame', /finales?\b|\bfinal\b/i, /endgames?/i],
] as const

async function expectNoOverflow(root: Locator) {
  await expect.poll(() => root.evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0)
}

test.use({ viewport: { width: 320, height: 640 }, contextOptions: { reducedMotion: 'reduce' } })

test('Práctica conserva idiomas y exámenes sin entradas de ajedrez', async ({ page }) => {
  await page.goto('/practica')
  const catalog = page.locator('section.wl-section').filter({ has: page.locator('.wl-exams-catalog') })
  await expect(catalog.getByRole('heading', { name: 'IELTS Academic' })).toBeVisible()
  await expect(catalog).not.toContainText(/ajedrez|Misión Elo/i)
  await expect(page.locator('a[href="/practica/ielts"]').first()).toBeVisible()
  await expect(page.locator('a[href="/practica/ingles"]').first()).toBeVisible()
  await expect(page.locator(`a[href^="${hub}"], a[href^="/kids/ingles-ajedrez"]`)).toHaveCount(0)
  await expect(page.getByText(/Misión Elo|tablero de ajedrez|Práctica de ajedrez/i)).toHaveCount(0)
})

test('Herramientas muestra una entrada de Ajedrez y el menú reúne las siete tarjetas', async ({ page }) => {
  await page.goto('/herramientas')
  const card = page.locator(`a[href="${hub}"]`)
  await expect(card).toHaveCount(1)
  await expect(card.locator('h3')).toHaveText('Ajedrez')
  await expect(page.locator(`a[href="${testElo}"], a[href^="${base}"]`)).toHaveCount(0)
  await card.click()
  await expect(page).toHaveURL(hub)
  await expect(page.getByRole('heading', { name: 'Ajedrez', level: 1 })).toBeVisible()
  const cards = page.locator('.wlp-shell ul > li > a.wlp-card')
  await expect(cards).toHaveCount(activities.length + 1)
  const elo = cards.filter({ hasText: /test de Elo/i })
  await expect(elo.locator('h2')).toHaveText('Misión Elo')
  await expect(elo).toHaveAttribute('href', testElo)
  await expect(elo).toContainText('14 a 40 retos')
  await expect(page.locator(`a[href^="${base}"]`)).toHaveCount(activities.length)
  for (const [mode, spanish, english] of activities) {
    const link = page.locator(`a[href="${base}${mode}"]`)
    await expect(link).toBeVisible()
    await expect(link.locator('h2')).toHaveText(spanish)
    await expect(link.locator('[lang="en"]')).toHaveText(english)
  }
  await expectNoOverflow(page.locator('html'))
  await elo.click()
  await expect(page).toHaveURL(testElo)
})

const gameSrc = '/kids/ingles-ajedrez/practica/test-elo/index.html'
const eloFrame = `#test iframe[src="${gameSrc}"]`

test('El test de Elo se encuentra desde Kids y abre en inglés', async ({ page }) => {
  await page.goto('/kids')
  await page.getByRole('link', { name: /Ver clases de ajedrez para niños/i }).click()
  await expect(page).toHaveURL('/kids/ingles-ajedrez')
  const moreChess = page.getByRole('navigation', { name: 'Más ajedrez' })
  await expect(moreChess.getByRole('link', { name: /Practicar mates/i })).toHaveAttribute('href', hub)
  await moreChess.getByRole('link', { name: /test de Elo/i }).click()
  await expect(page).toHaveURL(testElo)
  await expect(page).toHaveTitle('Chess Elo test | Elo Quest · WeLearn')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.idiomaswl.com${testElo}`)
  await expect(page.locator('h1')).toHaveText('Chess Elo test')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /14 to 40.*gambits/)
  await expect(page.locator(eloFrame)).toHaveAttribute('title', /Elo Quest/)
  await expect(page.getByRole('heading', { name: 'How do I find my chess Elo rating?' })).toBeVisible()
  await expect(page.getByText(/haven’t been calibrated against real game results/)).toBeVisible()
  const faq = page.locator('main #preguntas details').first()
  await faq.locator('summary').click()
  await expect(faq.locator('p')).toBeVisible()
  for (const [mode] of activities) {
    await expect(page.locator(`a[href="${base}${mode}"]`)).toBeVisible()
  }
  for (const url of ['https://ratings.fide.com/', 'https://lichess.org/page/rating-systems', 'https://database.lichess.org/#puzzles']) {
    await expect(page.locator(`[data-active-practice] a[href="${url}"]`)).toBeVisible()
  }
  await expectNoOverflow(page.locator('html'))
})

test('El selector del tablero traduce la página en nueve idiomas sin recargarla', async ({ page }) => {
  await page.goto(testElo)
  const language = page.frameLocator(eloFrame).locator('select#elo-language')
  await expect(language).toHaveValue('en')
  const faq = page.locator('#preguntas details').first()
  await faq.locator('summary').click()
  for (const [code, app, faqHeading] of [
    ['it', 'Missione Elo', 'Domande frequenti'],
    ['fr', 'Mission Elo', 'Questions fréquentes'],
    ['ru', 'Миссия Эло', 'Частые вопросы'],
    ['de', 'Elo-Mission', 'Häufige Fragen'],
    ['pt', 'Missão Elo', 'Perguntas frequentes'],
    ['ja', 'Eloクエスト', 'よくある質問'],
    ['ko', 'Elo 미션', '자주 묻는 질문'],
    ['es', 'Misión Elo', 'Preguntas frecuentes'],
    ['en', 'Elo Quest', 'Frequently asked questions'],
  ]) {
    await language.selectOption(code)
    await expect(page.locator('[data-active-practice]')).toHaveAttribute('lang', code === 'pt' ? 'pt-BR' : code)
    await expect(page.locator('[data-active-practice] header p')).toContainText(/14.*40/)
    await expect(page.locator('#preguntas')).toContainText(/14.*20.*30.*40/)
    await expect(page.locator('#preguntas h2')).toHaveText(faqHeading)
    await expect(faq.locator('p')).toBeVisible()
    await expect(page.locator(eloFrame)).toHaveAttribute('title', new RegExp(app))
    await expect(page).toHaveTitle(new RegExp(app))
    await expect(language).toHaveValue(code)
    await expectNoOverflow(page.locator('html'))
  }
})

for (const [mode] of activities) {
  test(`Ajedrez móvil · ${mode} abre su ejercicio aunque se haya guardado otro modo`, async ({ page }) => {
    await page.goto(hub)
    await page.evaluate(selected => {
      const previous = selected === 'mate'
        ? { lastMode: 'tactic', lastRoute: 'fork' }
        : { lastMode: 'mate', lastRoute: 'mateIn3' }
      localStorage.setItem('matecraft-progress-v4', JSON.stringify({ ...previous, solved: 7 }))
      localStorage.setItem('matecraft.opening-principles.v1', JSON.stringify({ unit: 1, step: 1 }))
    }, mode)

    const path = base + mode
    await page.locator(`a[href="${path}"]`).click()
    await expect(page).toHaveURL(path)
    const frame = page.frameLocator('iframe[src*="/kids/ingles-ajedrez/practica/"]')
    await expect(frame.locator('.app')).toHaveAttribute('data-practice-mode', mode)
    await expect(frame.locator('.modes')).toBeHidden()

    if (mode === 'principles') {
      const lesson = frame.locator('#openings-play-16')
      await expect(lesson.locator('.op-title')).toHaveText('Develop your pieces')
      await expect(lesson.locator('.op-counter')).toHaveText('Practice 1 / 5')
      await lesson.getByRole('button', { name: /Knight to f3/ }).click()
      await expect(lesson.locator('.op-board')).toHaveAttribute('aria-label', /Knight to f3/)
      await expect(frame.locator('#board')).toBeHidden()
    } else {
      await expect(frame.locator('#openings-play-16')).toBeHidden()
      await expect(frame.locator('#board svg rect.square[data-square]')).toHaveCount(64)
      await expect(frame.locator('#board')).toBeVisible()
      const options = frame.locator('#activityOptions')
      await expect(options).not.toHaveAttribute('open', '')
      await options.locator('#activitySummary').click()
      if (mode === 'opening' || mode === 'gambit') {
        const opening = mode === 'opening'
        await expect(frame.locator('#openingPicker')).toHaveValue(opening ? 'italian-quiet' : 'gambit-queen-accepted')
        await expect(frame.locator(opening ? '#openingExplorer' : '#gambitLevels')).toBeVisible()
      } else {
        const titles = { mate: 'Find mate in 1', tactic: 'Find the idea: Fork', endgame: 'Convert the advantage' }
        await expect(frame.locator('#puzzleTitle')).toHaveText(titles[mode])
        await expect(frame.locator('#solvedValue')).toHaveText('7')
      }
      await options.locator('#activitySummary').click()
      const moves = frame.locator('#moveSelect')
      await expect(moves).toBeEnabled()
      await moves.selectOption({ index: 1 })
      await expect(moves).not.toHaveValue('')
    }

    await expectNoOverflow(frame.locator('html'))
    await expectNoOverflow(page.locator('html'))
    const back = page.locator(`a[href="${hub}"]`)
    await expect(back).toBeVisible()
    await back.click()
    await expect(page).toHaveURL(hub)
    await expect(page.locator(`a[href="${path}"]`)).toBeVisible()
  })
}
