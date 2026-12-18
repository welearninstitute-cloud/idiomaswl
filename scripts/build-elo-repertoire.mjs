// Las familias del curso se toman del mismo banco que el entrenador.
// Contraste de nombres y órdenes de jugadas, incluido el repertorio ampliado:
// https://github.com/lichess-org/chess-openings (CC0, ficheros a.tsv–e.tsv).
// Los niveles ordenan la práctica. Conocer un nombre no asigna puntos de Elo.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { GAMBIT_LINES } from '../public/kids/ingles-ajedrez/practica/gambits.js'
import { OPENING_LINES } from '../public/kids/ingles-ajedrez/practica/openings.js'
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js'

const output = new URL('../public/kids/ingles-ajedrez/practica/test-elo/repertoire.js', import.meta.url)
const languages = ['en', 'es', 'it', 'fr', 'pt', 'de', 'ru', 'ja', 'ko']
function course(id, count) {
  const source = [...GAMBIT_LINES, ...OPENING_LINES].find(item => item.id === id)
  assert(source && source.moves.length >= count, id)
  return source.moves.slice(0, count).join(' ')
}

// Cada gambito termina al plantearlo. La captura o el rechazo quedan fuera.
const gambits = [
  ['queen', 1, course('gambit-queen-accepted', 3),
    'Queen’s Gambit|Gambito de dama|Gambetto di donna|Gambit dame|Gambito da dama|Damengambit|Ферзевый гамбит|クイーンズ・ギャンビット|퀸스 갬빗'],
  ['king', 1, course('gambit-king-accepted', 3),
    'King’s Gambit|Gambito de rey|Gambetto di re|Gambit du roi|Gambito do rei|Königsgambit|Королевский гамбит|キングズ・ギャンビット|킹스 갬빗'],
  ['danish', 1, course('gambit-danish-accepted', 5),
    'Danish Gambit|Gambito danés|Gambetto danese|Gambit danois|Gambito dinamarquês|Nordisches Gambit|Северный гамбит|デニッシュ・ギャンビット|데니시 갬빗'],
  ['budapest', 1, course('gambit-budapest-accepted', 4),
    'Budapest Gambit|Gambito de Budapest|Gambetto di Budapest|Gambit de Budapest|Gambito de Budapeste|Budapester Gambit|Будапештский гамбит|ブダペスト・ギャンビット|부다페스트 갬빗'],
  ['englund', 1, 'd4 e5',
    'Englund Gambit|Gambito Englund|Gambetto Englund|Gambit Englund|Gambito Englund|Englund-Gambit|Гамбит Энглунда|イングランド・ギャンビット|잉글런드 갬빗'],
  ['evans', 2, 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4',
    'Evans Gambit|Gambito Evans|Gambetto Evans|Gambit Evans|Gambito Evans|Evans-Gambit|Гамбит Эванса|エヴァンス・ギャンビット|에번스 갬빗'],
  ['morra', 2, course('italian-sicilian-morra', 5),
    'Smith–Morra Gambit|Gambito Smith-Morra|Gambetto Smith-Morra|Gambit Smith-Morra|Gambito Smith-Morra|Morra-Gambit|Гамбит Морра|スミス・モラ・ギャンビット|스미스 모라 갬빗'],
  ['vienna', 2, 'e4 e5 Nc3 Nf6 f4',
    'Vienna Gambit|Gambito de Viena|Gambetto viennese|Gambit viennois|Gambito de Viena|Wiener Gambit|Венский гамбит|ウィーン・ギャンビット|비엔나 갬빗'],
  ['stafford', 2, course('gambit-stafford-accepted', 6),
    'Stafford Gambit|Gambito Stafford|Gambetto Stafford|Gambit Stafford|Gambito Stafford|Stafford-Gambit|Гамбит Стаффорда|スタッフォード・ギャンビット|스태퍼드 갬빗'],
  ['scotchgambit', 2, 'e4 e5 Nf3 Nc6 d4 exd4 Bc4',
    'Scotch Gambit|Gambito escocés|Gambetto scozzese|Gambit écossais|Gambito escocês|Schottisches Gambit|Шотландский гамбит|スコッチ・ギャンビット|스카치 갬빗'],
  ['benko', 3, course('gambit-benko-accepted', 6),
    'Benko Gambit|Gambito Benko|Gambetto Benkő|Gambit Benko|Gambito Benko|Wolga-Gambit|Волжский гамбит|ベンコー・ギャンビット|벤코 갬빗'],
  ['albin', 3, 'd4 d5 c4 e5',
    'Albin Countergambit|Contragambito Albin|Controgambetto Albin|Contre-gambit Albin|Contragambito Albin|Albins Gegengambit|Контргамбит Альбина|アルビン・カウンターギャンビット|알빈 카운터 갬빗'],
  ['halloween', 3, 'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5',
    'Halloween Gambit|Gambito Halloween|Gambetto Halloween|Gambit Halloween|Gambito Halloween|Halloween-Gambit|Гамбит Хэллоуин|ハロウィン・ギャンビット|핼러윈 갬빗'],
  ['latvian', 3, 'e4 e5 Nf3 f5',
    'Latvian Gambit|Gambito letón|Gambetto lettone|Gambit letton|Gambito letão|Lettisches Gambit|Латышский гамбит|ラトビアン・ギャンビット|라트비안 갬빗'],
  ['elephant', 3, 'e4 e5 Nf3 d5',
    'Elephant Gambit|Gambito del elefante|Gambetto dell’elefante|Gambit de l’éléphant|Gambito do elefante|Elefantengambit|Гамбит слона|エレファント・ギャンビット|엘리펀트 갬빗'],
  ['falkbeer', 4, 'e4 e5 f4 d5',
    'Falkbeer Countergambit|Contragambito Falkbeer|Controgambetto Falkbeer|Contre-gambit Falkbeer|Contragambito Falkbeer|Falkbeer-Gegengambit|Контргамбит Фалькбеера|ファルクベーア・カウンターギャンビット|팔크베어 카운터 갬빗'],
  ['goring', 4, 'e4 e5 Nf3 Nc6 d4 exd4 c3',
    'Göring Gambit|Gambito Göring|Gambetto Göring|Gambit Göring|Gambito Göring|Göring-Gambit|Гамбит Геринга|ゲーリング・ギャンビット|괴링 갬빗'],
  ['blackmar', 4, 'd4 d5 e4 dxe4 Nc3 Nf6 f3',
    'Blackmar–Diemer Gambit|Gambito Blackmar-Diemer|Gambetto Blackmar-Diemer|Gambit Blackmar-Diemer|Gambito Blackmar-Diemer|Blackmar-Diemer-Gambit|Гамбит Блэкмара — Димера|ブラックマー・ディーマー・ギャンビット|블랙마 디머 갬빗'],
  ['from', 4, 'f4 e5',
    'From’s Gambit|Gambito From|Gambetto From|Gambit From|Gambito From|Froms Gambit|Гамбит Фрома|フロム・ギャンビット|프롬 갬빗'],
  ['staunton', 4, 'd4 f5 e4',
    'Staunton Gambit|Gambito Staunton|Gambetto Staunton|Gambit Staunton|Gambito Staunton|Staunton-Gambit|Гамбит Стаунтона|スタントン・ギャンビット|스턴턴 갬빗'],
  ['urusov', 5, 'e4 e5 Bc4 Nf6 d4 exd4 Nf3',
    'Urusov Gambit|Gambito Urusov|Gambetto Urusov|Gambit Ouroussov|Gambito Urusov|Urusow-Gambit|Гамбит Урусова|ウルソフ・ギャンビット|우루소프 갬빗'],
  ['portsmouth', 5, course('gambit-portsmouth-pawn', 5),
    'Portsmouth Gambit|Gambito Portsmouth|Gambetto Portsmouth|Gambit de Portsmouth|Gambito Portsmouth|Portsmouth-Gambit|Портсмутский гамбит|ポーツマス・ギャンビット|포츠머스 갬빗'],
  ['leonhardt', 5, course('gambit-leonhardt-accepted', 7),
    'Leonhardt Gambit|Gambito Leonhardt|Gambetto Leonhardt|Gambit Leonhardt|Gambito Leonhardt|Leonhardt-Gambit|Гамбит Леонгардта|レオンハルト・ギャンビット|레온하르트 갬빗'],
  ['blumenfeld', 5, 'd4 Nf6 c4 e6 Nf3 c5 d5 b5',
    'Blumenfeld Countergambit|Contragambito Blumenfeld|Controgambetto Blumenfeld|Contre-gambit Blumenfeld|Contragambito Blumenfeld|Blumenfeld-Gegengambit|Контргамбит Блюменфельда|ブルーメンフェルト・カウンターギャンビット|블루멘펠트 카운터 갬빗'],
  ['rousseau', 5, course('italian-rousseau', 6),
    'Rousseau Gambit|Gambito Rousseau|Gambetto Rousseau|Gambit Rousseau|Gambito Rousseau|Rousseau-Gambit|Гамбит Руссо|ルソー・ギャンビット|루소 갬빗'],
]

// El último campo marca las decisiones propias solicitadas. Se revela la
// secuencia previa para fijar el orden en aperturas que admiten transposición.
const openings = [
  ['italian', 1, course('italian-quiet', 5),
    'Italian Game|Apertura italiana|Partita italiana|Partie italienne|Abertura italiana|Italienische Partie|Итальянская партия|イタリアン・ゲーム|이탈리안 게임', 3],
  ['spanish', 1, 'e4 e5 Nf3 Nc6 Bb5',
    'Ruy Lopez|Apertura española|Partita spagnola|Partie espagnole|Abertura espanhola|Spanische Partie|Испанская партия|ルイ・ロペス|루이 로페즈', 3],
  ['scotch', 1, 'e4 e5 Nf3 Nc6 d4',
    'Scotch Game|Apertura escocesa|Partita scozzese|Partie écossaise|Abertura escocesa|Schottische Partie|Шотландская партия|スコッチ・ゲーム|스카치 게임', 3],
  ['petrov', 2, 'e4 e5 Nf3 Nf6',
    'Petrov’s Defense|Defensa Petrov|Difesa russa|Défense russe|Defesa Petroff|Russische Verteidigung|Русская партия|ペトロフ・ディフェンス|페트로프 디펜스', 2],
  ['caro', 2, course('caro-advance', 6),
    'Caro-Kann · Advance with the bishop|Caro-Kann · Avance con alfil|Caro-Kann · Avanzata con alfiere|Caro-Kann · Avance avec le fou|Caro-Kann · Avanço com bispo|Caro-Kann · Vorstoß mit Läufer|Каро-Канн · продвижение с выводом слона|カロカン・アドバンス（ビショップ展開）|카로칸 어드밴스 · 비숍 전개', 3],
  ['french', 2, course('italian-french-advance', 6),
    'French · Advance with a c-pawn break|Francesa · Avance y ruptura del peón c|Francese · Avanzata e spinta del pedone c|Française · Avance et poussée du pion c|Francesa · Avanço e ruptura com o peão c|Französisch · Vorstoß mit c-Hebel|Французская · продвижение и подрыв пешкой c|フレンチ・アドバンス（cポーンで反撃）|프렌치 어드밴스 · c폰 돌파', 3],
  ['philidor', 3, 'e4 e5 Nf3 d6',
    'Philidor Defense|Defensa Philidor|Difesa Philidor|Défense Philidor|Defesa Philidor|Philidor-Verteidigung|Защита Филидора|フィリドール・ディフェンス|필리도어 디펜스', 2],
  ['reti', 3, 'Nf3 d5 c4',
    'Réti Opening|Apertura Réti|Apertura Réti|Ouverture Réti|Abertura Réti|Réti-Eröffnung|Дебют Рети|レティ・オープニング|레티 오프닝', 2],
  ['slav', 3, 'd4 d5 c4 c6',
    'Slav Defense|Defensa eslava|Difesa slava|Défense slave|Defesa eslava|Slawische Verteidigung|Славянская защита|スラヴ・ディフェンス|슬라브 디펜스', 2],
  ['pirc', 4, 'e4 d6 d4 Nf6 Nc3 g6',
    'Pirc Defense|Defensa Pirc|Difesa Pirc|Défense Pirc|Defesa Pirc|Pirc-Verteidigung|Защита Пирца — Уфимцева|ピルツ・ディフェンス|피르츠 디펜스', 2],
  ['nimzo', 4, 'd4 Nf6 c4 e6 Nc3 Bb4',
    'Nimzo-Indian Defense|Defensa nimzoindia|Difesa nimzo-indiana|Défense nimzo-indienne|Defesa nimzoíndia|Nimzo-Indische Verteidigung|Защита Нимцовича|ニムゾ・インディアン・ディフェンス|님조 인디언 디펜스', 2],
  ['grunfeld', 4, 'd4 Nf6 c4 g6 Nc3 d5',
    'Grünfeld Defense|Defensa Grünfeld|Difesa Grünfeld|Défense Grünfeld|Defesa Grünfeld|Grünfeld-Indische Verteidigung|Защита Грюнфельда|グリュンフェルド・ディフェンス|그륀펠트 디펜스', 2],
  ['queenindian', 5, 'd4 Nf6 c4 e6 Nf3 b6',
    'Queen’s Indian Defense|Defensa india de dama|Difesa indiana di donna|Défense ouest-indienne|Defesa índia da dama|Damenindische Verteidigung|Новоиндийская защита|クイーンズ・インディアン・ディフェンス|퀸스 인디언 디펜스', 2],
  ['dragon', 5, course('italian-sicilian-dragon', 10),
    'Sicilian Dragon|Dragón siciliano|Dragone siciliano|Dragon sicilien|Dragão siciliano|Sizilianischer Drache|Сицилианский дракон|シシリアン・ドラゴン|시실리안 드래곤', 3],
  ['najdorf', 5, 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
    'Sicilian Najdorf|Siciliana Najdorf|Siciliana Najdorf|Sicilienne Najdorf|Siciliana Najdorf|Sizilianisch · Najdorf|Сицилианская · вариант Найдорфа|シシリアン・ナイドルフ|시실리안 나이도프', 3],
]

function numbered(sans) {
  return sans.map((san, i) => i % 2 ? san : `${i / 2 + 1}. ${san}`).join(' ')
}

function build([id, level, sequence, titles, decisions = 1]) {
  const labels = titles.split('|')
  assert.equal(labels.length, languages.length, id)
  assert(labels.every(title => title && title === title.trim() && !/[<>&]/.test(title)), id)
  const name = Object.fromEntries(languages.map((lang, i) => [lang, labels[i]]))
  const game = new Chess()
  const sans = sequence.split(' ')
  const prefixLength = sans.length - (2 * decisions - 1)
  assert(prefixLength >= 0 && decisions >= 1 && decisions <= 3, id)
  const before = sans.slice(0, prefixLength)
  for (const san of before) assert.equal(game.move(san, { strict: true }).san, san, id)

  const fen = game.fen(), side = game.turn(), line = [], legal = []
  for (const move of sans.slice(prefixLength)) {
    if (game.turn() === side) {
      const candidates = game.moves({ verbose: true })
      // La previsualización del tablero no admite promociones ni captura al paso.
      assert(!candidates.some(m => m.promotion || m.isEnPassant()), id)
      legal.push(candidates.map(m => m.lan))
    }
    const { from, to, piece, color, san, captured } = game.move(move, { strict: true })
    assert.equal(san, move, id)
    if (color === side) assert(legal.at(-1).includes(from + to), id)
    line.push({ from, to, piece, color, san, captured, after: game.fen().split(' ')[0] })
  }
  assert.equal(legal.length, decisions, id)
  assert.equal(line.at(-1).color, side, id)
  return { id, name, level, fen, side, line, legal, mates: [], prefix: numbered(before), moves: numbered(sans) }
}

const bank = { gambits: gambits.map(build), openings: openings.map(build) }
const all = [...bank.gambits, ...bank.openings]
for (const group of Object.values(bank)) {
  assert.deepEqual(new Set(group.map(p => p.level)), new Set([1, 2, 3, 4, 5]))
}
assert.equal(new Set(all.map(p => p.id)).size, all.length, 'Duplicate identifier')
assert.equal(new Set(all.map(p => p.line.at(-1).after)).size, all.length, 'Ambiguous diagram')
for (const lang of languages) {
  assert.equal(new Set(all.map(p => p.name[lang])).size, all.length, lang)
}
const code = 'const eloRepertoire = ' + JSON.stringify(bank) + '\n'
if (process.argv[2] === '--write') writeFileSync(output, code)
else assert.equal(readFileSync(output, 'utf8'), code)
console.log(`Verified ${bank.gambits.length} gambits and ${bank.openings.length} opening lines in ${languages.length} languages.`)
