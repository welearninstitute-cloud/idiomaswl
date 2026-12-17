/** Pair each authored speaking task with its six published vocabulary cues. */
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { advancedTerms, advancedTermGlosses, advancedCategory } from './improvisa-advanced-content.mjs'
import { a1Questions, a1QuestionsEs } from './improvisa-a1-questions.mjs'
import { B1_EXERCISES } from '../src/data/practica/improvisa/english-b1-original.ts'
import { IMPROVISA_LANGUAGES as languages, IMPROVISA_LEVELS as levels } from '../src/data/practica/improvisa/config.ts'
import { speakingFocus } from './improvisa-prompts/focus.mjs'
import { prompts as spanish } from './improvisa-prompts/es.mjs'

const keys = { ingles: 'en', frances: 'fr', aleman: 'de', italiano: 'it', portugues: 'pt', ruso: 'ru', japones: 'ja', coreano: 'ko' }
const targetNames = { ingles: 'name', frances: 'nameFr', aleman: 'nameDe', italiano: 'nameIt', portugues: 'namePt', ruso: 'nameRu', japones: 'nameJa', coreano: 'nameKo' }
const englishTopics = {
  'Yo y mi gente': 'Me and my people',
  'Números, hora y calendario': 'Numbers, time and dates',
  'Casa y objetos cotidianos': 'Home and everyday objects',
  'Comida y bebida': 'Food and drink',
  'Ropa, colores y describir': 'Clothes and colors',
  'Ciudad, lugares y direcciones': 'Places and directions',
  'Rutina diaria y acciones': 'Daily routines',
  'Cuerpo, salud y sensaciones': 'Body and feelings',
  'Estudio, trabajo y dinero': 'Study, work and money',
  'Cortesía y supervivencia': 'Polite everyday words',
  'Casa, barrio y convivencia': 'Home and neighborhood',
  'Comer fuera y restaurante': 'Eating out',
  'Trabajo y empleo': 'Work and jobs',
  'Tecnología y comunicación': 'Technology and communication',
  'Ocio, planes y tiempo libre': 'Free time and plans',
  'Describir personas y carácter': 'People and personality',
  'Compras, dinero y trámites': 'Shopping and money',
  'Viajes y transporte': 'Travel and transport',
  'Clima, naturaleza y entorno': 'Weather and nature',
  'Salud y consulta médica': 'Health and medical visits',
}

function parse(file) {
  return ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
}
function literal(node) {
  return node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) ? node.text : undefined
}
function prop(object, key) {
  if (!object || !ts.isObjectLiteralExpression(object)) return undefined
  return object.properties.find((item) => ts.isPropertyAssignment(item) && item.name.getText() === key)?.initializer
}
function readSets(language, level) {
  const file = path.join('src/app/(site)/practica', language, level, 'vocabulario/Content.tsx')
  const ast = parse(file)
  let expression
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(ast) === 'SETS' && node.initializer && ts.isArrayLiteralExpression(node.initializer)) expression = node.initializer
    ts.forEachChild(node, visit)
  }
  visit(ast)
  if (!expression) throw Error(`Missing SETS: ${language}/${level}`)
  return expression.elements.map((set) => {
    const wordArray = prop(set, 'words')
    const nameEs = literal(prop(set, 'nameEs')) || literal(prop(set, 'name'))
    const rawNameTarget = literal(prop(set, targetNames[language])) || literal(prop(set, 'name'))
    const nameTarget = ['ruso', 'japones', 'coreano'].includes(language)
      ? rawNameTarget?.replace(/\s*\([^)]*\)/g, '').trim()
      : rawNameTarget
    const words = wordArray.elements.map((word) => ({
      target: literal(prop(word, level === 'b1' ? keys[language] : 'word')),
      es: literal(prop(word, 'es')),
    })).filter((item) => item.target && item.es)
    if (!nameEs || !nameTarget || words.length < 6) throw Error(`Incomplete set: ${language}/${level}/${nameEs}`)
    return { nameEs, nameTarget, words }
  })
}
function readEnglishLevel(level) {
  const file = `src/data/practica/vocabulario/ingles-${level}.ts`
  const ast = parse(file)
  const variables = new Map()
  let blocks
  function visit(node) {
    if (ts.isVariableDeclaration(node)) {
      if (node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
        const words = node.initializer.elements.filter((element) => ts.isCallExpression(element) && element.expression.getText(ast) === 'en')
          .map((call) => ({ target: literal(call.arguments[1]), es: literal(call.arguments[2]) }))
          .filter((item) => item.target && item.es)
        if (words.length) variables.set(node.name.getText(ast), words)
      }
      if (node.name.getText(ast) === `INGLES_${level.toUpperCase()}`) blocks = prop(node.initializer, 'bloques')
    }
    ts.forEachChild(node, visit)
  }
  visit(ast)
  if (!blocks || !ts.isArrayLiteralExpression(blocks)) throw Error(`Missing English ${level} blocks`)
  return blocks.elements.map((block) => {
    const entries = prop(block, 'entradas')
    const words = ts.isArrayLiteralExpression(entries)
      ? entries.elements.flatMap((element) => ts.isSpreadElement(element) ? variables.get(element.expression.getText(ast)) || [] : [])
      : []
    const nameEs = literal(prop(block, 'nombre'))
    if (!nameEs) throw Error(`Incomplete English ${level} block`)
    return { nameEs, nameTarget: englishTopics[nameEs] || nameEs, words }
  }).filter((set) => set.words.length >= 6)
}
function cuesForRound(sets, index, level, language) {
  const setIndex = index % sets.length
  const pass = Math.floor(index / sets.length)
  if (['b2', 'c1', 'c2'].includes(level)) {
    const topicalCount = level === 'b2' ? 4 : level === 'c1' ? 3 : 2
    const topical = cuesForRound(sets, index, 'b1', language).slice(0, topicalCount)
    const used = new Set(topical.map((cue) => cue.word.toLowerCase()))
    const terms = advancedTerms[language][level]
    const selected = []
    for (let step = 0; selected.length < 6 - topicalCount && step < terms.length; step++) {
      const termIndex = (index * 2 + step) % terms.length
      const word = terms[termIndex]
      if (used.has(word.toLowerCase())) continue
      used.add(word.toLowerCase())
      selected.push({ category: { es: advancedCategory[level].es, target: advancedCategory[level][keys[language]] }, word, gloss: advancedTermGlosses[level][termIndex] })
    }
    if (topical.length + selected.length !== 6) throw Error(`Insufficient advanced cues: ${language}/${level}/${index}`)
    return [...topical, ...selected]
  }
  const counts = level === 'a1' ? [4, 2] : level === 'a2' ? [3, 3] : [2, 2, 2]
  const used = new Set()
  return counts.flatMap((count, group) => {
    const set = sets[(setIndex + group * (pass + 1)) % sets.length]
    const selected = []
    for (let step = 0; selected.length < count && step < set.words.length; step++) {
      const word = set.words[(pass * 3 + step) % set.words.length]
      const key = word.target.toLowerCase()
      if (used.has(key)) continue
      used.add(key)
      selected.push({ category: { es: set.nameEs, target: set.nameTarget }, word: word.target, gloss: word.es })
    }
    if (selected.length !== count) throw Error(`Insufficient unique cues: ${index}/${level}`)
    return selected
  })
}

// Keep the first five English rounds and their hand-picked words in their original slots.
const englishOpening = B1_EXERCISES.map((item) => ({
  title: { es: item.title.es, target: item.title.en },
  question: item.question,
  followUp: item.followUp,
  focus: { es: item.focus.es, target: item.focus.en },
  cues: item.cues.map((cue) => ({
    category: { es: cue.category.es, target: cue.category.en },
    word: cue.word,
    gloss: '',
  })),
}))
if (englishOpening.length !== 5) throw Error('Expected the five original English B1 exercises')

const catalog = {}
const vagueQuestion = /in this area|about this topic|in this situation|en este ámbito|sobre este tema|dans ce domaine|de ce sujet|in diesem Bereich|über dieses Thema|in questo ambito|su questo argomento|nessa área|sobre este tema|в этой области|об этой теме|このテーマ|이 주제/i
for (const language of languages) {
  catalog[language] = {}
  const { prompts: questions } = await import(`./improvisa-prompts/${language}.mjs`)
  const bilingual = ['ruso', 'japones', 'coreano'].includes(language)
  const vocabulary = {
    a1: language === 'ingles' ? readEnglishLevel('a1') : readSets(language, 'a1'),
    a2: language === 'ingles' ? readEnglishLevel('a2') : readSets(language, 'a2'),
    b1: readSets(language, 'b1'),
  }
  for (const level of levels) {
    const sets = vocabulary[level] || vocabulary.b1
    const prompts = level === 'a1' ? a1Questions[language] : questions[level]
    const support = level === 'a1' ? a1QuestionsEs[language] : spanish[level]
    const rounds = language === 'ingles' && level === 'b1' ? [...englishOpening] : []
    for (const [index, question] of prompts.entries()) {
      const set = sets[index % sets.length]
      const focus = speakingFocus(keys[language], level, index)
      rounds.push({
        title: { es: set.nameEs, target: set.nameTarget },
        question,
        ...(bilingual ? { questionEs: support[index] } : {}),
        followUp: focus.target,
        focus,
        cues: cuesForRound(sets, index, level, language),
      })
    }
    catalog[language][level] = rounds
    checkPrompts(rounds.map((round) => round.question), `${language}/${level}`)
    if (bilingual) checkPrompts(support, `${language}/${level}/es`)
    for (const round of rounds) {
      if (!round.question || (bilingual && !round.questionEs)
        || /\{(?:subject|choice|claim)\}/.test(round.question + (round.questionEs || ''))) {
        throw Error(`Incomplete contextual question: ${language}/${level}/${round.title.es}`)
      }
      if (vagueQuestion.test(round.question + (round.questionEs || ''))) {
        throw Error(`Vague speaking question: ${language}/${level}/${round.title.es}`)
      }
      if (level === 'a1' && ((language !== 'japones' && !round.question.includes('?'))
        || (round.questionEs && !round.questionEs.includes('?')))) {
        throw Error(`A1 prompt must ask a direct question: ${language}/${round.title.es}`)
      }
      if (round.cues.length !== 6 || round.cues.some((cue) => !cue.word) || new Set(round.cues.map((cue) => cue.word.toLowerCase())).size !== 6) {
        throw Error(`Expected six distinct cues: ${language}/${level}/${round.title.es}`)
      }
    }
  }
}

// Changing a noun inside the same question used to pass exact-string uniqueness.
function checkPrompts(prompts, group) {
  const normalized = prompts.map((question) => question.trim().normalize('NFC').toLowerCase())
  if (normalized.length !== 20 || new Set(normalized).size !== 20) {
    throw Error(`Expected 20 distinct speaking prompts: ${group}`)
  }
  const openings = new Set()
  const endings = new Set()
  for (const text of normalized) {
    const sentences = text.split(/[.?!。？！]+/u).map((part) => part.trim()).filter(Boolean)
    if (sentences.length < 2) throw Error(`Missing context or task in ${group}: ${text}`)
    openings.add(text.slice(0, 18))
    endings.add(text.slice(-22))
  }
  if (openings.size < 16 || endings.size < 16) {
    throw Error(`Repeated speaking frame in ${group}: ${openings.size} openings, ${endings.size} endings`)
  }
}

const output = 'src/data/practica/improvisa/catalog.generated.ts'
const content = `// Generated from authored prompts and published vocabulary. Run node scripts/generate-improvisa-catalog.mjs.\nexport default JSON.parse(${JSON.stringify(JSON.stringify(catalog))}) as unknown\n`
if (process.argv.includes('--check')) {
  if (!fs.existsSync(output) || fs.readFileSync(output, 'utf8') !== content) throw Error(`${output} is stale; regenerate it`)
  console.log('Improvisa catalog OK: 8 languages × 6 levels × 20 rounds × 6 distinct cues')
} else {
  fs.writeFileSync(output, content)
  console.log(`Generated ${languages.length * levels.length * 20} rounds from authored prompts and vocabulary in ${output}`)
}
