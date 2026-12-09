#!/usr/bin/env node

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const output = resolve(root, 'tmp/japanese-grammar-a1/topics.json')
const jiti = createJiti(import.meta.url, { interopDefault: true })
const { getTopicsByLevel } = await jiti.import(resolve(root, 'src/data/grammar/registry.ts'))
const topics = getTopicsByLevel('japones', 'a1')
  .filter((topic) => !['hiragana-basico', 'katakana-basico', 'kanji-esencial-a1'].includes(topic.slug))

await mkdir(dirname(output), { recursive: true })
await writeFile(output, `${JSON.stringify(topics, null, 2)}\n`, 'utf8')
console.log(`Exportados ${topics.length} temas japoneses A1 a ${output}`)
