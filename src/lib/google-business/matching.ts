import type { Candidate } from './catalog.server';

const normalize = (str: string) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const terms = (s: string) => normalize(s).match(/[a-z0-9]+/g) ?? [];
const connectors = new Set('clases clase cursos curso online presencial aprender estudiar como que por para con los las una del donde cual cuando desde porque son hay sin mis sus nos'.split(' '));

// Preferir coincidencias literales. Para consultas largas mostrar primero los
// recursos con más términos específicos, priorizando título y ruta de la página.
export function findProposals(items: Candidate[], query: string) {
  const literal = normalize(query.trim());
  if (!literal) return items;
  const tokens = [...new Set(terms(literal).filter(t => t.length > 2 && !connectors.has(t)))];
  return items.map(item => {
    const heading = item.title + ' ' + item.category + ' ' + item.path;
    const text = normalize(heading + ' ' + item.summary);
    if (text.includes(literal)) return { item, score: 10000 };
    if (!tokens.length || tokens.length < 2 && !literal.includes(' ')) return { item, score: 0 };
    const title = new Set(terms(heading));
    const body = new Set(terms(text));
    const hits = tokens.filter(t => body.has(t));
    const score = hits.length < Math.ceil(tokens.length / 2) ? 0
      : hits.length * 10 + hits.filter(t => title.has(t)).length;
    return { item, score };
  }).filter(entry => entry.score).sort((a,b) => b.score - a.score).map(entry => entry.item);
}
