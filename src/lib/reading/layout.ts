import type { ReadingExercise } from './types'

/** The published count covers the original passage, which is also the audio transcript. */
export function readingWordCount(exercise: ReadingExercise, continuation = ''): number {
  // Match scripts/lib/reading-blueprint.mjs (Japanese characters) and the
  // foundation normalizer (space-delimited words or Korean eojeol).
  const extra = exercise.language === 'ja'
    ? (continuation.match(/[ぁ-ヿ一-鿿々〆]/gu) ?? []).length
    : continuation.split(/\s+/u).filter(token => /[\p{L}\p{N}]/u.test(token)).length
  return exercise.content.wordCount + extra
}

// Consume quotations intact before considering sentence breaks. Explicit rules
// keep server HTML, hydrated text and printed pages identical across ICU versions.
const boundary = /«[^»]*»|„[^“]*“|“[^”]*”|「[^」]*」|『[^』]*』|"[^"]*"|[.!?]\s+|[。！？]\s*/gu
const shortForm = /(?:^|\s)(?:\d{1,2}|\p{Lu}|(?:\p{L}\.)+\p{L}|Mr|Mrs|Ms|Dr|Prof|St|Mme|Mlle|Sr|Sra|Sig|Nr|Str)\.$/iu

function splitBlock(block: string, minimum: number): string[] {
  const dialogue = /^[—–]\s/u.test(block)
  const paragraphs: string[] = []
  let start = 0
  for (const match of block.matchAll(boundary)) {
    if (!/^[.!?。！？]/u.test(match[0])) continue
    const end = match.index + match[0].length
    if (block.length - end < minimum * 0.8) break
    if (end - start < minimum || /\p{Ll}/u.test(block[end])) continue
    if (dialogue && !/^[—–]\s/u.test(block.slice(end))) continue
    const part = block.slice(start, end).trim()
    if (shortForm.test(part)) continue
    paragraphs.push(part)
    start = end
  }
  paragraphs.push(block.slice(start).trim())
  return paragraphs
}

/** Keep editorial breaks and only divide longer blocks between complete sentences. */
export function readingParagraphs(exercise: ReadingExercise, continuation = ''): string[] {
  const level = exercise.level.cefr
  const length = level === 'A1' ? 100 : level === 'A2' ? 180 : level === 'B1' ? 240 : 320
  const minimum = exercise.language === 'ja' || exercise.language === 'ko' ? length / 2 : length
  return [exercise.content.targetText, continuation]
    .flatMap(text => text.split(/\r?\n/u))
    .map(block => block.trim())
    .filter(Boolean)
    .flatMap(block => splitBlock(block, minimum))
}
