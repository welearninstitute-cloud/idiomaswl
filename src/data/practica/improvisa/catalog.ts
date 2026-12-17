import generated from './catalog.generated'
import type { ImprovisaExercise, ImprovisaLanguage, ImprovisaLevel } from './config'

export function getImprovisaExercises(language: ImprovisaLanguage, level: ImprovisaLevel): ImprovisaExercise[] {
  const catalog = generated as Record<ImprovisaLanguage, Record<ImprovisaLevel, ImprovisaExercise[]>>
  return catalog[language][level]
}
