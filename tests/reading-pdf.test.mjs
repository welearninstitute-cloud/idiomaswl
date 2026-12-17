import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import { createJiti } from 'jiti'
import { jsPDF } from 'jspdf'

const src = new URL('../src/', import.meta.url)
const jiti = createJiti(import.meta.url, { alias: { '@': fileURLToPath(src) }, fsCache: false })
const { generateReadingPdf } = jiti('../src/lib/pdf/generateReadingPdf.ts')
const { getReadingWorksheetQuestions } = jiti('../src/lib/reading/worksheet-questions.ts')
const { readingArt } = jiti('../src/lib/reading/art.ts')
const json = async path => JSON.parse(await readFile(new URL('data/reading/' + path + '.json', src), 'utf8'))
const normalized = value => value.replace(/\s+/gu, '')

async function render(t, id, { skipArt = false } = {}) {
  const exercise = await json('exercises/' + id)
  const { language, level } = exercise
  const continuation = (await json('worksheet-extensions/' + language))[id]
  const pages = []
  const assets = []
  const footers = []
  t.mock.method(globalThis, 'fetch', async url => {
    assets.push(url)
    if (skipArt && url === readingArt(exercise)) return new Response(null, { status: 404 })
    return new Response(await readFile(new URL('../public' + url, import.meta.url)))
  })

  // Inspect the real jsPDF text and page breaks before encoding. Intercept
  // only the file save so tests never download or leave worksheets on disk.
  let output
  const events = jsPDF.API.events
  const before = events.length
  t.after(() => { events.splice(before) })
  events.push(['initialized', function () {
    this.save = name => {
      output = { name, bytes: this.output('arraybuffer').byteLength }
    }
  }])
  events.push(['preProcessText', function ({ text, y }) {
    const n = this.internal.getCurrentPageInfo().pageNumber - 1
    if (y < 30) return // Logo fallback when Node has no FileReader.
    const section = y > 273 ? footers : pages
    section[n] = (section[n] || '') + text.join(' ') + ' '
  }])
  await generateReadingPdf(exercise, level.cefr === 'C2' ? 'en' : 'es', continuation, { number: 1, total: 10 })
  assert.ok(output.bytes > 1000)
  assert.match(output.name, /^welearn-.*-lectura-.*\.pdf$/)
  assert.ok(assets.includes(readingArt(exercise)))
  assert.equal(footers.length, pages.length)
  assert.ok(footers.every(page => page.includes('idiomaswl.com')))
  const start = pages.findIndex(page => page.includes('Check your understanding'))
  assert.ok(start > 0)
  const story = pages.slice(0, start).join(' ')
  const tasks = pages.slice(start).join(' ')
  const content = normalized(story)
  assert.ok(content.includes(normalized(exercise.content.targetText)))
  if (continuation) assert.ok(content.includes(normalized(continuation)))
  assert.doesNotMatch(story, /Read a little more|Sigue leyendo/i)
  assert.match(tasks, /Your turn/)
  assert.doesNotMatch(tasks, /answer key|correct answer|distractor/i)
  return { exercise, story, tasks, pages }
}

test('the café fits two pages with its full story, five activities and the new inference', async t => {
  const { exercise, story, tasks, pages } = await render(t, 'en-a1-my-morning-at-the-cafe')
  assert.equal(pages.length, 2)
  assert.match(story, /121 words/)
  assert.match(story, /dinner alone/)
  for (const q of exercise.questions) assert.ok(normalized(tasks).includes(normalized(q.prompt)))
  assert.ok(tasks.indexOf('reads a message') < tasks.indexOf('arrives at the café'))
})

for (const id of ['ja-a1-atarashii-jitensha', 'ko-a1-beoseu-siganpyo', 'ru-c2-the-local-stage']) {
  test(id + ' retains the complete script and the English worksheet, even without optional art', async t => {
    const { exercise, tasks, pages } = await render(t, id, { skipArt: id.startsWith('ko-') })
    if (exercise.level.cefr === 'A1') assert.equal(pages.length, 2)
    for (const q of await getReadingWorksheetQuestions(exercise)) {
      assert.ok(normalized(tasks).includes(normalized(q.prompt)))
      for (const option of q.options) assert.ok(normalized(tasks).includes(normalized(option)))
    }
  })
}
