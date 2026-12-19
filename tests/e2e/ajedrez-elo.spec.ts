import { expect, test, type Page } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const route = '/herramientas/ajedrez/test-elo'
const folder = 'public/kids/ingles-ajedrez/practica/test-elo/'
const read = (file: string) => readFileSync(folder + file, 'utf8')
const bank = JSON.parse(read('bank.json'))
const control = JSON.parse(read('control.json'))
const journey = runInNewContext(['assessment','skills','repertoire','gambit-ideas','adaptive']
  .map(file=>read(file+'.js')).join('\n')+';eloJourney')
type Answer = {pick?: number, moves?: string[], help: boolean}
type Move = {from:string, to:string}

async function playRound(page: Page, perfect: boolean) {
  await page.goto(route)
  const game = page.frameLocator('#test iframe')
  await game.locator('#elo-language').selectOption('es')
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem('wl.misionElo.v5')!))
  const history: Answer[] = state.history
  const progress = game.getByRole('progressbar')
  const doAction = (key: string) => game.locator('[data-do="'+key+'"]').first().click()
  const positions = new Set<string>()
  let reloaded = false
  const total = perfect ? 40 : 14
  for (let i=0; i<total; i++) {
    const {rows,goal}=journey(state,bank,control)
    const {kind,skill,p,key,options,fen}=rows[i]
    expect(goal).toBe(i<14?14:i<20?20:i<30?30:40)
    await expect(progress).toHaveAttribute('aria-valuemax',String(goal))
    await expect(progress).toHaveAttribute('aria-valuenow',String(i))
    await expect(game.locator('.arena')).toHaveAttribute('data-kind',kind)
    await expect(game.locator('.squares .piece').first()).toBeVisible()
    const peek = !perfect && i === 2
    if (skill!==undefined) {
      expect(positions.has(fen)).toBe(false)
      positions.add(fen)
    }
    if (kind==='blind'){
      await doAction('hide')
      const hidden=game.getByRole('group',{name:'Piezas ocultas'})
      await expect(hidden.locator('.piece')).toHaveCount(0)
      if(peek){
        await hidden.getByRole('button').first().click()
        await doAction('peek')
        await expect(game.locator('.squares .piece').first()).toBeVisible()
        await doAction('hide')
      }
    }
    if(options){
      const pick=perfect||peek?key:(key+1)%options.length
      await expect(game.locator('.choices button')).toHaveCount(options.length)
      await expect(game.locator('[data-do="check"]')).toBeDisabled()
      if(i===0){
        await doAction('choose-2')
        await doAction('undo')
        await expect(game.locator('[data-do="check"]')).toBeDisabled()
      }
      if(kind==='pattern'||kind==='judge')await doAction('play-1')
      await game.locator('.choices [data-do="'+(skill===undefined?'tag-':'choose-')+pick+'"]').click()
      await doAction('check')
      history.push({pick,help:peek})
      if(peek){
        await expect(game.locator('.level-note')).toContainText('Con ayuda')
        await page.reload()
        await expect(game.locator('.level-note')).toContainText('Con ayuda')
      }
    }else if(perfect){
      const moves: string[]=[]
      for(let j=0;j<p.line.length;j+=2){
        const {from,to}:Move=p.line[j]
        await doAction('origin-'+from)
        await game.locator('[data-do^="choose-"][aria-label$=" '+to+'"]').click()
        await doAction('confirmLine')
        moves.push(from+to)
        if(!reloaded && j===0 && p.legal.length>1){
          await page.reload()
          await expect(progress).toHaveAttribute('aria-valuenow',String(i))
          reloaded=true
        }
      }
      history.push({moves,help:false})
    }else{
      await doAction('skip')
      history.push({moves:[],help:false})
    }
    await expect(progress).toHaveAttribute('aria-valuenow',String(i+1))
    if(perfect && [14,20,30].includes(i+1))await expect(game.locator('.unlocked')).toBeVisible()
    await doAction('next')
  }
  await expect(game.getByRole('heading',{name:'¡Misión cumplida!'})).toBeVisible()
  if(perfect){
    expect(reloaded).toBe(true)
    await expect(game.locator('.score strong')).toHaveText(/^≈ \d+$/)
    await expect(game.locator('.score')).toContainText(/Rango del modelo · \d+–\d+/)
    await expect(game.locator('.skillrow b')).toHaveText(['5/5','7/7','4/4','10/10','1/1','1/1','4/4','8/8'])
    await expect(game.locator('.book-report').first().locator('button')).toHaveCount(8)
  } else {
    await expect(game.locator('.no-number')).toHaveText('Faltan datos')
    await expect(game.locator('.skillrow b')).toHaveText(['0/2','0/3','1/2','0/2','0/1','0/1','0/1','0/2'])
  }
  await doAction('review-7')
  await expect(game.locator('.arena')).toHaveAttribute('data-kind','gambitName')
  await doAction('result')
  await expect(progress).toHaveAttribute('aria-valuenow',String(total))
  return game
}

test('Misión Elo · amplía la misma prueba de 14 a 20, 30 y 40 con partidas y variantes', async ({ page }) => {
  test.setTimeout(90000)
  // El entrenador anterior sirve estas URL desde su caché, incluso tras publicar.
  // La versión antigua de start.js se bloquea al pasar del reto 13 al 14.
  await page.route(/\/test-elo\/(?:(?:assessment|start)\.js|(?:bank|control)\.json)$/, route => route.abort())
  const game=await playRound(page,true)
  await expect(game.locator('.score')).toContainText('Jugaste sin pistas')
  await game.getByRole('button',{name:'Otra ronda'}).click()
  await expect(game.getByRole('progressbar')).toHaveAttribute('aria-valuenow','0')
  await expect(game.locator('.difficulty')).toHaveText('Nivel 1')
})

test('Misión Elo móvil · 14 retos, ayudas, repaso y resultado estable', async ({ page }) => {
  await page.setViewportSize({width:390,height:844})
  const game=await playRound(page,false)
  const score=await game.locator('.score').innerText()
  await expect(game.locator('.score')).toContainText('Retos con ayuda · 1')
  await game.locator('[data-do="review-0"]').click()
  await expect(game.locator('[data-do="prevReview"]')).toBeDisabled()
  await game.locator('[data-do="mine"]').click()
  await expect(game.locator('[data-do="mine"]')).toHaveAttribute('aria-pressed','true')
  await game.locator('[data-do="solution"]').click()
  await game.locator('[data-do="nextReview"]').click()
  await expect(game.locator('.question h3')).toHaveText('Reto 2')
  await game.locator('[data-do="result"]').click()
  expect(await game.locator('.score').innerText()).toBe(score)
})

test('Gambits · oferta del Benko y vuelta al test sin perder la elección', async ({ page }) => {
  await page.goto(route)
  const game=page.frameLocator('#test iframe')
  const act=(id:string)=>game.locator('[data-do="'+id+'"]').first().click()
  await act('choose-1')
  await act('mode-gambits')
  await expect(game.locator('.book [data-do^="opening-"]')).toHaveCount(25)
  await act('studyIdeas')
  await expect(game.locator('.book [data-do^="idea-"]')).toHaveCount(12)
  await game.getByRole('button',{name:/Benko/}).click()
  await act('tag-0')
  await act('check')
  await expect(game.locator('.right-answer')).toContainText('White')
  await act('listOpen')
  await act('studyLines')
  await game.getByRole('button',{name:/Benko/}).click()
  await act('origin-b7')
  await game.getByRole('button',{name:'Pick a square b5',exact:true}).click()
  await act('confirmLine')
  await expect(game.locator('.question h3')).toHaveText('Full line solved!')
  await act('mode-test')
  await expect(game.locator('.choices [data-do="choose-1"]')).toHaveAttribute('aria-pressed','true')
})

test('Skills · diez motivos, juicio y primer mate sin perder una partida en curso', async ({ page }) => {
  await page.goto(route)
  const game = page.frameLocator('#test iframe')
  const act = (id: string) => game.locator(`[data-do="${id}"]`).first().click()
  await expect(game.locator('#elo-language')).toHaveValue('en')
  await act('choose-1')
  await act('mode-lab')
  for (const [i, key] of [0, 1, 2, 1, 0].entries()) {
    await expect(game.locator('.choices button')).toHaveCount(i < 3 ? 10 : 3)
    await act('play-1')
    await act('tag-' + key)
    await act('mark')
    await expect(game.locator('.right-answer')).toBeVisible()
    await act('nextLab')
  }
  await expect(game.locator('.question h3')).toHaveText('Mate in 3')
  await page.reload()
  await expect(game.locator('.question h3')).toHaveText('Mate in 3')
  await act('mode-test')
  await expect(game.locator('.choices [data-do="choose-1"]')).toHaveAttribute('aria-pressed', 'true')
})

test('Openings · las negras llegan a la variante Dragón con tres decisiones', async ({ page }) => {
  await page.goto(route)
  const game = page.frameLocator('#test iframe')
  const act = (id: string) => game.locator(`[data-do="${id}"]`).first().click()
  await act('mode-openings')
  await act('opening-3')
  await expect(game.locator('.flipped')).toBeVisible()
  for (const [from, to] of [['c5', 'd4'], ['g8', 'f6'], ['g7', 'g6']]) {
    await act('origin-' + from)
    await game.getByRole('button', { name: 'Pick a square ' + to, exact: true }).click()
    await act('confirmLine')
  }
  await expect(game.locator('.question h3')).toHaveText('Full line solved!')
  await expect(game.locator('.variation button')).toHaveText(['cxd4', 'Nxd4', 'Nf6', 'Nc3', 'g6'])
  await act('mode-test')
  await expect(game.getByRole('progressbar')).toHaveAttribute('aria-valuenow','0')
})

test('Un intento v4 se recupera en v5 sin sobrescribir su guardado', async ({ page }) => {
  await page.goto(route)
  const game = page.frameLocator('#test iframe')
  await game.locator('#elo-language').selectOption('it')
  await game.locator('.choices [data-do="choose-2"]').click()
  await game.locator('[data-do="check"]').click()
  const previous = await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('wl.misionElo.v5')!)
    const snapshot = JSON.stringify({...s,version:4})
    localStorage.setItem('wl.misionElo.v4',snapshot)
    localStorage.removeItem('wl.misionElo.v5')
    return snapshot
  })
  await page.reload()
  await expect(game.locator('#elo-language')).toHaveValue('it')
  await expect(game.getByRole('progressbar')).toHaveAttribute('aria-valuenow','1')
  await game.locator('[data-do="next"]').click()
  expect(await page.evaluate(()=>localStorage.getItem('wl.misionElo.v4'))).toBe(previous)
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('wl.misionElo.v5')!).version)).toBe(5)
})
