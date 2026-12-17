import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import test from 'node:test'
import { countJapaneseCharacters } from '../scripts/lib/reading-blueprint.mjs'
import { readingArt } from '../src/lib/reading/art.ts'
import { readingParagraphs, readingWordCount } from '../src/lib/reading/layout.ts'

async function data(path) {
  return JSON.parse(await readFile(new URL('../src/data/reading/' + path, import.meta.url), 'utf8'))
}

test('the café story flows from the audio transcript into lunch in five paragraphs', async () => {
  const exercise = await data('exercises/en-a1-my-morning-at-the-cafe.json')
  const continuation = (await data('worksheet-extensions/en.json'))[exercise.id]
  const paragraphs = readingParagraphs(exercise, continuation)
  assert.equal(readingWordCount(exercise), 58)
  assert.equal(readingWordCount(exercise, continuation), 121)
  assert.deepEqual(paragraphs.map(p => p.split(' ').at(-1)), ['milk.', 'school.', 'leaves.', 'too.', 'sister.'])
  assert.deepEqual(paragraphs.slice(0, 3), readingParagraphs(exercise))
  assert.equal(paragraphs.join(' '), exercise.content.targetText + ' ' + continuation)
})

test('editorial breaks, dates, names, quotations and dialogue turns stay intact', () => {
  const prefix = 'Auf der Reise durch das Land '.repeat(4)
  const suffix = 'Noch eine Nachricht von Emma. '.repeat(5).trimEnd()
  for (const phrase of ['Dr. Schmidt', '12. Dezember', '«Was nun? Wir warten.»']) {
    const line = prefix + phrase + ' am Bahnhof.'
    const exercise = { language: 'de', level: { cefr: 'A1' }, content: { targetText: line + ' ' + suffix } }
    assert.equal(readingParagraphs(exercise)[0], line)
  }
  const turn = '— ' + prefix + 'war es kalt. Wir mussten warten.'
  const dialogue = { language: 'de', level: { cefr: 'A1' }, content: { targetText: turn + ' — ' + suffix } }
  assert.deepEqual(readingParagraphs(dialogue, 'Ende.\r\n\r\nEmma'), [turn, '— ' + suffix, 'Ende.', 'Emma'])
})

test('the continuation adds Japanese script, Korean eojeol and words without counting punctuation as a word', () => {
  const content = { wordCount: 7 }
  assert.equal(readingWordCount({ language: 'ja', content }, '金曜日の 8時。'), 12)
  assert.equal(readingWordCount({ language: 'ko', content }, '저는 차 한 잔을 마셔요.'), 12)
  assert.equal(readingWordCount({ language: 'pt', content }, '— Você abre a banca?'), 11)
})

test('every published reading preserves the exact source text and continuation in order', async () => {
  const extensions = new Map()
  const art = new Set(await readdir(new URL('../public/images/lectura/', import.meta.url)))
  const files = await readdir(new URL('../src/data/reading/exercises/', import.meta.url))
  let published = 0
  for (const filename of files.filter(file => file.endsWith('.json'))) {
    const exercise = await data('exercises/' + filename)
    if (exercise.status !== 'published') continue
    published++
    const { language, id, content } = exercise
    assert.ok(art.has(readingArt(exercise).split('/').at(-1)), id + ' missing artwork')
    if (!extensions.has(language)) extensions.set(language, await data('worksheet-extensions/' + language + '.json'))
    const continuation = extensions.get(language)[id] ?? ''
    const paragraphs = readingParagraphs(exercise, continuation)
    let source = (content.targetText + ' ' + continuation).trim()
    for (const paragraph of paragraphs) {
      assert.ok(paragraph.length > 0 && source.startsWith(paragraph), id)
      source = source.slice(paragraph.length).trimStart()
    }
    assert.equal(source, '', id)
    const extra = language === 'ja' ? countJapaneseCharacters(continuation)
      : continuation.split(/\s+/u).filter(word => /[\p{L}\p{N}]/u.test(word)).length
    assert.equal(readingWordCount(exercise, continuation), content.wordCount + extra, id)
  }
  assert.ok(published >= 720)
  assert.ok(extensions.size >= 8)
})
