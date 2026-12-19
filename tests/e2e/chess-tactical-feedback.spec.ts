import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

const base = '/kids/ingles-ajedrez/practica/'
const samples = {
  fork:'00TOX', pin:'00ZeT', intermezzo:'01ddN', deflection:'04JNB', attraction:'01vxK',
  interference:'04mms', clearance:'00Aae', discoveredAttack:'00UHZ', sacrifice:'00ZPK',
}

test('Nine tactical motifs appear on demand without credit, hints or stale effects', async ({page}) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.setViewportSize({ width: 390, height: 844 })
  for (const [key,id] of Object.entries(samples)) {
    const bank = JSON.parse(readFileSync('public'+base+'data/'+key+'.json','utf8'))
    const puzzle = bank.find((item:{PuzzleId:string})=>item.PuzzleId===id)
    await page.route('**/data/'+key+'.json', route => route.fulfill({ json: [puzzle] }))
  }
  await page.goto(base+'index.html?mode=tactic')
  const map = page.locator('#motifBoard [data-motif]')
  const dance = page.locator('#victoryPiece svg')
  const solved = () => page.locator('#solvedValue').textContent()
  await expect(page.locator('#moveSelect')).toBeEnabled()
  const before = await solved()
  for (const key of Object.keys(samples)) {
    await page.locator('[data-route="'+key+'"]').click()
    await page.locator('#hintBtn').click()
    await expect(map).toHaveCount(0)
    await expect(dance).toHaveCount(0)
    await page.locator('#showSolution').click()
    await expect(map).toHaveAttribute('data-motif',key)
    await expect(dance).toHaveCount(0)
    await expect(page.locator('#moveSelect')).toBeDisabled()
    await page.locator('#repeatPly').click()
    await expect(map).toHaveCount(1)
    await page.locator('#nextPly').click()
    await expect(map).toHaveAttribute('data-motif','move')
    await page.locator('#prevPly').click()
    await expect(map).toHaveAttribute('data-motif',key)
    await page.locator('#resetBtn').click()
    await expect(map).toHaveCount(0)
    expect(await solved()).toEqual(before)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  }
  expect(errors).toEqual([])
})

test('Fork beams follow the correct knight jump and the dancer only rewards the player', async ({page}) => {
  const bank = JSON.parse(readFileSync('public'+base+'data/fork.json','utf8'))
  const puzzle = bank.find((item:{PuzzleId:string})=>item.PuzzleId===samples.fork)
  await page.route('**/data/fork.json', route => route.fulfill({ json: [puzzle] }))
  await page.goto(base+'index.html?mode=tactic')
  const play = async (uci: string) => {
    await page.locator('#moveSelect').selectOption(uci)
    await page.locator('#playMoveBtn').click()
  }
  const diagram = page.locator('#motifBoard .tac-map')
  const dancer = page.locator('#victoryPiece .wl-dance')
  await play('c3a4')
  await expect(diagram).toHaveCount(0)
  await expect(dancer).toHaveCount(0)
  await play('c3d5')
  await expect(diagram.locator('[data-link=ray]')).toHaveCount(2)
  await expect(diagram.locator('[data-mark=target]')).toHaveCount(2)
  await expect(page.locator('#moveSelect')).toBeEnabled()
  await expect(diagram).toHaveCount(0)
  await play('d5f6')
  await expect(dancer).toBeVisible()
  await expect(page.locator('#solvedValue')).toHaveText('1')
  await page.locator('#showSolution').click()
  await expect(dancer).toHaveCount(0)
  await expect(diagram).toHaveAttribute('data-motif','fork')
  await page.locator('#nextBtn').click()
  await expect(diagram).toHaveCount(0)
  await expect(dancer).toHaveCount(0)
})

test('Reduced motion keeps a static explanation on a board viewed from Black', async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  const bank = JSON.parse(readFileSync('public'+base+'data/attraction.json','utf8'))
  const puzzle = bank.find((item:{PuzzleId:string})=>item.PuzzleId==='05Tnn')
  await page.route('**/data/attraction.json', route => route.fulfill({ json: [puzzle] }))
  await page.goto(base+'index.html?mode=tactic')
  await page.locator('[data-route=attraction]').click()
  await page.locator('#showSolution').click()
  const map = page.locator('#motifBoard .tac-map')
  await expect(map.locator('[data-mark=offer]')).toHaveAttribute('transform','translate(550 450)')
  expect(await map.evaluate(e=>e.getAnimations({subtree:true}).length)).toBe(0)
  await page.locator('#resetBtn').click()
  await expect(map).toHaveCount(0)
})

test('Elo Skills withholds the fork until confirmation and never dances for a replay', async ({page}) => {
  await page.goto(base+'test-elo/index.html')
  const act = (key:string) => page.locator('[data-do="'+key+'"]').first().click()
  const dance = page.locator('.elo-dancer .wl-dance')
  const overlays = page.locator('.squares .tac-map')
  await act('mode-lab')
  await act('play-1')
  await act('tag-0')
  await expect(overlays).toHaveCount(0)
  await expect(dance).toHaveCount(0)
  await act('mark')
  await expect(overlays).toHaveAttribute('data-motif','fork')
  await expect(dance).toBeVisible()
  await act('play-1')
  await expect(dance).toHaveCount(0)
  await expect(overlays).toHaveAttribute('data-motif','fork')
  await act('nextLab')
  await act('play-1')
  await act('tag-0')
  await act('mark')
  await expect(overlays).toHaveCount(0)
  await expect(dance).toHaveCount(0)
  await act('play-1')
  await expect(overlays).toHaveAttribute('data-motif','discoveredAttack')
  await expect(dance).toHaveCount(0)
})
