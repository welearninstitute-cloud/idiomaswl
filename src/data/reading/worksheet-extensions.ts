import type { ReadingLanguage } from '@/lib/reading/types'
import de from './worksheet-extensions/de.json'
import en from './worksheet-extensions/en.json'
import fr from './worksheet-extensions/fr.json'
import it from './worksheet-extensions/it.json'
import ja from './worksheet-extensions/ja.json'
import ko from './worksheet-extensions/ko.json'
import pt from './worksheet-extensions/pt.json'
import ru from './worksheet-extensions/ru.json'

const extensions: Record<ReadingLanguage, Readonly<Record<string, string>>> = {
  de, en, fr, it, ja, ko, pt, ru,
}

export function getReadingExtension(language: ReadingLanguage, exerciseId: string): string | undefined {
  return extensions[language][exerciseId]
}
