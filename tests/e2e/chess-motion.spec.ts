import { expect, test, type Page } from '@playwright/test'

const base = '/kids/ingles-ajedrez/practica/'
const elo = base + 'test-elo/index.html'
const mate = base + 'index.html?mode=mate'
const wave = '[data-chess-impact]'
const flight = '[data-chess-flight=mate]'
const clean = wave + ',[data-lifted],[data-chess-flight]'

async function loadMate(page: Page) {
  await page.route('**/data/mateIn1.json', request => request.fulfill({
    json: [{
      PuzzleId: '008o6',
      FEN: 'Q5k1/p1p3p1/5rP1/8/3P4/7P/q3r3/B4RK1 b - - 1 34',
      Moves: 'f6f8 a8f8', Rating: 471, Themes: 'endgame mate mateIn1 oneMove',
    }],
  }))
  await page.goto(mate, { waitUntil: 'domcontentloaded' })
  await page.locator('#moveSelect option[value="f1f8"]').waitFor({state:'attached'})
}

test('Elo · la vista previa y la respuesta equivocada nunca anuncian el mate', async ({page}) => {
  await page.goto(elo)
  const board = page.locator('.squares')
  await board.locator('[data-square=c1]').click()
  const lifted = board.locator('[data-lifted]')
  await expect.poll(() => lifted.evaluate(el => parseFloat(getComputedStyle(el).translate.split(' ')[1]))).toBeLessThan(-2)
  await board.locator('[data-square=c8]').click()
  await expect(board.locator('[data-chess-flight]')).toHaveAttribute('data-chess-flight','move')
  await expect(board.locator(clean)).toHaveCount(0)
  await page.locator('[data-do=undo]').click()
  await expect(board.locator('[data-square=c1] .piece')).toBeVisible()
  await board.locator('[data-square=c1]').click()
  await board.locator('[data-square=c7]').click()
  await page.locator('[data-do=check]').click()
  await expect(page.locator('.solution')).toBeVisible()
  await expect(board.locator(flight)).toHaveCount(0)
  await expect(board.locator(wave)).toHaveCount(0)
})

test('Elo · el golpe llega al confirmar y la onda alcanza antes a las piezas cercanas', async ({page}) => {
  await page.goto(elo)
  await page.locator('.choices [data-do=choose-0]').click()
  await page.locator('[data-do=check]').click()
  await expect(page.locator(flight)).toHaveCount(1)
  await expect(page.locator(wave)).toHaveAttribute('aria-hidden','true')
  const delay = (square:string) => page.locator('.tile[data-square="'+square+'"] .piece')
    .evaluate(n => n.getAnimations()[0]?.effect?.getTiming().delay)
  const near = await delay('e6')
  const far = await delay('g1')
  expect(near).toBeGreaterThan(0)
  expect(far).toBeGreaterThan(near!)
  // A fragment must stay invisible after its own animation, while the wave finishes.
  const mote = page.locator(wave + ' span').nth(3)
  expect(await mote.evaluate(el => {
    el.getAnimations()[0].finish()
    return getComputedStyle(el).opacity
  })).toBe('0')
  await page.locator('[data-do=next]').click()
  await expect(page.locator(clean)).toHaveCount(0)
  await expect(page.locator('.arena')).toHaveAttribute('data-kind','plan')
})

test('Skills · una torre que también da mate permanece en la casilla elegida', async ({page}) => {
  await page.goto(elo)
  await page.locator('[data-do=mode-lab]').click()
  await page.evaluate(() => {
    const key='wl.misionElo.v5'
    const state=JSON.parse(localStorage.getItem(key)!)
    // Seed 1 selects 01QTc after a 4/5 introduction.
    state.seed=1
    state.lab.picks=[0,1,2,1,1]
    state.lab.start=2
    localStorage.setItem(key,JSON.stringify(state))
  })
  await page.reload()
  for (const [from,to] of [['a8','c8'],['c8','h8']]) {
    await page.locator('.tile[data-square='+from+']').click()
    await page.locator('.tile[data-square='+to+']').click()
    await expect(page.locator(wave)).toHaveCount(0)
    await expect(page.locator('.play-pick')).not.toContainText(/[#+]/)
    await page.locator('[data-do=confirmLine]').click()
  }
  await expect(page.locator(wave)).toHaveCount(1)
  await expect(page.locator('[data-square=h8] use')).toHaveAttribute('href','#wle-wr')
  await expect(page.locator('[data-square=c3] use')).toHaveAttribute('href','#wle-wq')
  await page.reload()
  await expect(page.locator('[data-square=h8] use')).toHaveAttribute('href','#wle-wr')
  await expect(page.locator(clean)).toHaveCount(0)
})

test('Entrenador · clic, cambiar la selección, golpe y reinicio sin residuos', async ({page}) => {
  await loadMate(page)
  const square=(id:string)=>page.locator('rect.square[data-square='+id+']')
  await expect(page.locator('#moveSelect')).not.toContainText(/[#+]/)
  await square('a8').click()
  await expect(page.locator('[data-lifted]')).toHaveAttribute('data-square','a8')
  await square('f1').click()
  await expect(page.locator('[data-lifted]')).toHaveAttribute('data-square','f1')
  await square('f8').click()
  await expect(page.locator(flight)).toHaveAttribute('data-square','f8')
  await expect(page.locator(wave)).toHaveCount(1)
  await expect(page.locator('#solvedValue')).toHaveText('1')
  await page.locator('#resetBtn').click()
  await expect(page.locator(clean)).toHaveCount(0)
  await expect(page.locator('#board .king-fall')).toHaveCount(0)
  await expect(page.locator('#board svg.cm-chessboard')).toHaveAttribute('aria-label', /rook f1/)
})

test('Entrenador · conserva la selección al cargar las piezas y al cambiar el ancho', async ({page}) => {
  let release!: () => void
  const spriteReady = new Promise<void>(resolve => { release = resolve })
  await page.route('**/pieces/standard.svg*', async route => {
    await spriteReady
    await route.continue()
  })
  try {
    await loadMate(page)
    await page.locator('rect.square[data-square=f1]').click()
    await expect(page.locator('#boardPiecesFallback [data-lifted]')).toHaveAttribute('data-square', 'f1')
  } finally {
    release()
  }
  const rook = page.locator('#board svg .pieces [data-lifted]')
  await expect(rook).toHaveAttribute('data-square','f1')
  const previous = await rook.elementHandle()
  await page.setViewportSize({width:390, height:844})
  await page.waitForFunction(el => !el.isConnected, previous)
  await expect(rook).toHaveAttribute('data-square','f1')
  await page.locator('rect.square[data-square=f8]').click()
  await expect(page.locator(wave)).toHaveCount(1)
  await expect(page.locator('#solvedValue')).toHaveText('1')
})

test('Entrenador · arrastrar y soltar da un solo mate', async ({page}) => {
  await loadMate(page)
  await page.locator('rect.square[data-square=f1]').dragTo(page.locator('rect.square[data-square=f8]'))
  await expect(page.locator(wave)).toHaveCount(1)
  await expect(page.locator(clean)).toHaveCount(0)
  await expect(page.locator('#solvedValue')).toHaveText('1')
  await expect(page.locator('#board svg.cm-chessboard')).toHaveAttribute('aria-label',/rook f8/)
})

test('Movimiento reducido · conserva la solución y permite apagar la animación en curso', async ({page}) => {
  await loadMate(page)
  await page.locator('rect.square[data-square=f1]').click()
  await expect(page.locator('[data-lifted]')).toHaveCount(1)
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(page.locator(clean)).toHaveCount(0)
  await page.locator('rect.square[data-square=f8]').click()
  await expect(page.locator('#feedback')).toContainText('Checkmate!')
  await expect(page.locator('#boardFrame.mate')).toHaveCount(1)
  await expect(page.locator(clean)).toHaveCount(0)
  await page.goto(elo)
  await page.locator('.tile[data-square=c1]').click()
  await page.locator('.tile[data-square=c8]').click()
  await page.locator('[data-do=check]').click()
  await expect(page.locator('.solution')).toBeVisible()
  await expect(page.locator(clean)).toHaveCount(0)
})

test('Mate en cinco · permite elegir caballo en el tablero y terminar la combinación', async ({page}) => {
  await page.setViewportSize({width:320,height:650})
  await page.route('**/data/mateIn5.json', route => route.fulfill({
    json: [{
      PuzzleId:'FeurL', FEN:'8/8/2Ppk3/3N1R2/3Pn1r1/3QP1p1/5P2/q3BK2 w - - 1 44',
      Moves:'f5f4 g3g2 f1e2 g2g1n e2f1 e4d2 d3d2 a1a6 d2e2 a6e2',
      Rating:1900, Themes:'mate mateIn5 promotion underPromotion',
    }],
  }))
  await page.goto(mate)
  await page.locator('[data-route=mateIn5]').click()
  const play = async (code:string) => {
    await page.locator('#moveSelect option[value="'+code+'"]').waitFor({state:'attached'})
    for (const id of [code.slice(0,2),code.slice(2,4)]) await page.locator('rect.square[data-square='+id+']').click()
  }
  await play('g3g2')
  await play('g2g1n')
  const panel=page.locator('#promotionPanel')
  await expect(panel).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await play('g2g1n')
  await panel.getByRole('button',{name:'Knight'}).click()
  await expect(page.locator('#board svg.cm-chessboard')).toHaveAttribute('aria-label',/knight g1/)
  await play('e4d2')
  await play('a1a6')
  await play('a6e2')
  await expect(page.locator(wave)).toHaveCount(1)
  await expect(page.locator('#solvedValue')).toHaveText('1')
})
