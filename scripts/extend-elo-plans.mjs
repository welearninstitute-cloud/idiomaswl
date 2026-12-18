// Verifica el bloque avanzado. Con --write solo anexa las posiciones que faltan.
// Las líneas muestran ejemplos de juego, sin exigir que el rival coopere.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js'

const plans = [
  {
    fen: 'r2q1rk1/pp2bppp/3p1n2/2p1p1B1/2P1P3/2N5/PP3PPP/R2Q1RK1 w - - 0 17',
    line: 'Bxf6 Bxf6 Nd5',
    alternatives: 'Nd5 Be3 Re1',
    achievesGoal: board => board.get('c3')?.type === 'n' && !board.isAttacked('d5', 'b'),
    text: {
      en: ["How can you prepare a lasting outpost on d5 for the knight on c3?","Your pawns already support d5. Which black piece could trade itself for your knight?","After Bxf6 Bxf6, play Nd5. The bishop runs on the opposite color and the pawns on c5 and e5 can no longer challenge d5."],
      es: ["¿Cómo preparas un puesto avanzado estable en d5 para tu caballo de c3?","Tus peones ya apoyan d5. ¿Qué pieza negra podría cambiarse por tu caballo?","Tras Bxf6 Bxf6, juega Nd5. El alfil negro va por el otro color y los peones de c5 y e5 ya no pueden atacar d5."],
      it: ["Come puoi far sì che il cavallo di c3 resti in d5 dopo il salto?","I tuoi pedoni sostengono già d5. Quale pezzo nero potrebbe cambiarsi per il tuo cavallo?","Dopo Bxf6 Bxf6 gioca Nd5. L’alfiere nero corre sull’altro colore e i pedoni c5 ed e5 non possono più attaccare d5."],
      fr: ["Comment installer durablement le cavalier de c3 en d5 ?","Tes pions soutiennent déjà d5. Quelle pièce noire pourrait s’échanger contre ton cavalier ?","Après Bxf6 Bxf6, joue Nd5. Le fou noir circule sur l’autre couleur et les pions c5 et e5 ne peuvent plus attaquer d5."],
      pt: ["Como fazer o cavalo de c3 se firmar em d5 depois do salto?","Seus peões já apoiam d5. Qual peça preta poderia ser trocada pelo seu cavalo?","Após Bxf6 Bxf6, jogue Nd5. O bispo preto anda pela outra cor e os peões de c5 e e5 já não podem atacar d5."],
      de: ["Wie verschaffst du dem Springer c3 einen dauerhaften Stützpunkt auf d5?","Deine Bauern decken d5 schon. Welche schwarze Figur könnte sich gegen deinen Springer tauschen?","Nach Bxf6 Bxf6 folgt Nd5. Der schwarze Läufer zieht auf der anderen Farbe. Die Bauern c5 und e5 können d5 nicht mehr angreifen."],
      ru: ["Как закрепить коня с c3 на поле d5?","Твои пешки уже защищают d5. Какая чёрная фигура может разменяться на твоего коня?","После Bxf6 Bxf6 играй Nd5. Чёрный слон ходит по полям другого цвета, а пешки c5 и e5 уже не могут атаковать d5."],
      ja: ["c3のナイトをd5に長く居座らせるには、まずどうする？","d5は白のポーンが守っているね。ナイトと交換できる黒の駒はどれ？","Bxf6 Bxf6の後にNd5。黒のビショップはd5とは違う色のマスを進み、c5とe5のポーンはもうd5を攻撃できないよ。"],
      ko: ["c3 나이트가 d5에 오래 자리 잡으려면 먼저 어떤 수를 둘까요?","백 폰들이 이미 d5를 지켜요. 어떤 흑 기물이 나이트와 교환될 수 있을까요?","Bxf6 Bxf6 뒤에 Nd5를 두세요. 흑 비숍은 d5와 다른 색 칸으로만 다니고, c5와 e5 폰은 더 이상 d5를 공격할 수 없어요."],
    },
  },
  {
    fen: '2r2rk1/1p2bppp/p2p4/2pP4/P3P3/5P2/1PPN2PP/R4RK1 w - - 0 21',
    line: 'a5 Rfe8 Nc4 Bf8 Nb6',
    alternatives: 'b3 c4 h3',
    achievesGoal: board => board.attackers('b6', 'w').some(s => board.get(s).type === 'p'),
    text: {
      en: ["Your knight needs two jumps to attack the rook on c8. Which push secures its landing square with a pawn?","Plan a route through c4. Look for a square behind the black pawns on a6 and c5.","After a5 the knight can travel via c4 to b6. There the a5-pawn protects it and the knight attacks the rook."],
      es: ["Tu caballo necesita dos saltos para atacar la torre de c8. ¿Qué avance asegura con un peón la casilla de llegada?","Traza una ruta por c4. Busca una casilla detrás de los peones negros de a6 y c5.","Tras a5 el caballo puede ir por c4 hasta b6. Allí lo protege el peón de a5 y el caballo ataca la torre."],
      it: ["Al cavallo servono due salti per attaccare la torre in c8. Quale spinta protegge con un pedone la casa di arrivo?","Passa per c4. Cerca una casa dietro i pedoni neri a6 e c5.","Dopo a5 il cavallo può passare per c4 e arrivare in b6. Lì il pedone a5 lo protegge e il cavallo attacca la torre."],
      fr: ["Ton cavalier peut attaquer la tour c8 en deux sauts. Quelle poussée fait protéger sa case d’arrivée par un pion ?","Passe par c4. Cherche une case derrière les pions noirs a6 et c5.","Après a5, le cavalier peut rejoindre b6 en passant par c4. Le pion a5 le protège et le cavalier attaque la tour."],
      pt: ["Seu cavalo precisa de dois saltos para atacar a torre de c8. Qual avanço protege a casa de chegada com um peão?","Passe por c4. Procure uma casa atrás dos peões pretos de a6 e c5.","Após a5, o cavalo pode passar por c4 e chegar a b6. Ali o peão de a5 o protege e o cavalo ataca a torre."],
      de: ["Dein Springer kann in zwei Sprüngen den Turm c8 angreifen. Welcher Bauernzug sichert das Zielfeld?","Plane den Weg über c4. Suche ein Feld hinter den schwarzen Bauern a6 und c5.","Nach a5 kann der Springer über c4 nach b6 gelangen. Dort ist er vom Bauern a5 gedeckt und greift den Turm an."],
      ru: ["Коню нужны два прыжка, чтобы напасть на ладью c8. Какой ход пешкой защитит конечное поле?","Ищи путь через c4. Цель за спиной чёрных пешек a6 и c5.","После a5 конь может через c4 попасть на b6. Там его защищает пешка a5, а сам он нападает на ладью."],
      ja: ["ナイトが2回跳ねてc8のルークを攻めるよ。着地点をポーンで守る手は？","c4を経由しよう。黒のa6とc5のポーンの後ろにあるマスを探してね。","a5の後、ナイトはc4を経由してb6に行けるよ。そこでa5のポーンに守られながらルークを攻められるね。"],
      ko: ["나이트가 두 번 뛰어 c8 룩을 노려요. 도착할 칸을 폰으로 지키는 수는?","c4를 거치는 길을 그려 보세요. 흑의 a6 폰과 c5 폰 뒤에 있는 칸을 찾아보세요.","a5 뒤에 나이트는 c4를 거쳐 b6로 갈 수 있어요. 그곳에서 a5 폰의 보호를 받으며 룩을 공격해요."],
    },
  },
  {
    fen: 'r2q1rk1/pb3ppp/1p2p3/8/2BP4/3Q4/PP3PPP/R2R2K1 w - - 0 19',
    line: 'd5 exd5 Bxd5 Bxd5 Qxd5 Qxd5 Rxd5',
    alternatives: 'b4 Bxe6 Qe3',
    achievesGoal: board => board.get('d5')?.type === 'p' && board.moves().includes('exd5'),
    text: {
      en: ["Which move offers a series of equal trades that can bring your rook to the fifth rank?","Count how many white pieces can recapture on the square just ahead of the isolated pawn.","After d5 exd5, take with the bishop first. If Black keeps trading, your queen and finally your rook can recapture on d5."],
      es: ["¿Qué jugada propone una serie de cambios de igual valor que puede llevar tu torre a la quinta fila?","Cuenta cuántas piezas blancas podrían recapturar en la casilla justo delante del peón aislado.","Tras d5 exd5, captura primero con el alfil. Si las negras siguen cambiando piezas, tu dama y por último tu torre pueden recapturar en d5."],
      it: ["Quale mossa propone una serie di cambi alla pari che può portare la tua torre sulla quinta traversa?","Conta quanti pezzi bianchi possono riprendere sulla casa davanti al pedone isolato.","Dopo d5 exd5 riprendi prima con l’alfiere. Se il Nero continua i cambi, la donna e infine la torre possono riprendere in d5."],
      fr: ["Quel coup propose une série d’échanges à valeur égale qui peut amener ta tour sur la cinquième rangée ?","Compte les pièces blanches qui peuvent reprendre sur la case juste devant le pion isolé.","Après d5 exd5, reprends d’abord avec le fou. Si les noirs poursuivent les échanges, ta dame puis ta tour peuvent reprendre en d5."],
      pt: ["Qual lance propõe uma série de trocas de peças de mesmo valor que pode levar sua torre à quinta fileira?","Conte quantas peças brancas podem recapturar na casa à frente do peão isolado.","Após d5 exd5, recapture primeiro com o bispo. Se as pretas continuarem as trocas, sua dama e por fim sua torre podem recapturar em d5."],
      de: ["Welcher Zug bietet eine Reihe gleichwertiger Abtäusche an, die deinen Turm auf die fünfte Reihe bringen kann?","Zähle die weißen Figuren, die direkt vor dem isolierten Bauern zurückschlagen können.","Nach d5 exd5 nimm zuerst mit dem Läufer. Tauscht Schwarz weiter, können die Dame und zuletzt der Turm auf d5 zurückschlagen."],
      ru: ["Как предложить серию равноценных разменов, после которых твоя ладья сможет выйти на пятую горизонталь?","Сосчитай белые фигуры, которые смогут взять в ответ на поле перед изолированной пешкой.","После d5 exd5 сначала бери слоном. Если чёрные продолжат размены, на d5 смогут взять ферзь и затем ладья."],
      ja: ["同じ価値の駒を次々に交換してルークを5段目に出すには、どの手から始める？","孤立ポーンの一つ前のマスで取り返せる白の駒を数えよう。","d5 exd5の後はまずビショップで取り返そう。黒が交換を続けたら、次はクイーン、最後はルークがd5で取り返せるよ。"],
      ko: ["같은 가치의 기물을 차례로 교환하면서 룩을 5행까지 올리려면 어떤 수로 시작할까요?","고립 폰 바로 앞 칸에서 되잡을 수 있는 백 기물이 몇 개인지 세어 보세요.","d5 exd5 뒤에 먼저 비숍으로 되잡아요. 흑이 계속 교환하면 퀸, 마지막으로 룩이 d5에서 되잡을 수 있어요."],
    },
  },
  {
    fen: '7r/8/8/8/4pk2/8/R7/4K3 w - - 0 45',
    line: 'Ra3 e3 Ra7 Kf3 Rf7+',
    alternatives: 'Ra6 Ra7 Rb2',
    achievesGoal: board => !board.moves().some(m => ['Kf3', 'Kg3'].includes(m)),
    text: {
      en: ["Black wants to bring the king closer before pushing the pawn. How can your rook block every way forward?","Cut off the king from the side. Once the pawn advances, the king has less shelter from checks from behind.","Ra3 seals the third rank. After ...e3, the rook can switch to a7 and answer ...Kf3 with Rf7+."],
      es: ["Las negras quieren acercar el rey antes de avanzar el peón. ¿Cómo puede tu torre cerrar todos los caminos hacia delante?","Corta el paso desde el costado. Cuando avance el peón, su rey tendrá menos refugio frente a los jaques por detrás.","Ra3 cierra la tercera fila. Tras ...e3, la torre puede ir a a7 y responder a ...Kf3 con Rf7+."],
      it: ["Il Nero vuole avvicinare il re prima di spingere il pedone. Come può la tua torre chiudere ogni via in avanti?","Taglia la strada di lato. Dopo la spinta il re avrà meno riparo dagli scacchi da dietro.","Ra3 chiude la terza traversa. Dopo ...e3 la torre può andare in a7 e rispondere a ...Kf3 con Rf7+."],
      fr: ["Les noirs veulent avancer le roi avant de pousser le pion. Comment ta tour peut-elle lui barrer toutes les voies vers l’avant ?","Barre le passage de côté. Après la poussée, le roi aura moins d’abris contre les échecs par derrière.","Ra3 ferme la troisième rangée. Après ...e3, la tour peut passer en a7 et répondre à ...Kf3 par Rf7+."],
      pt: ["As pretas querem aproximar o rei antes de avançar o peão. Como sua torre pode fechar todos os caminhos para a frente?","Corte o caminho pela lateral. Após o avanço, o rei terá menos abrigo contra xeques por trás.","Ra3 fecha a terceira fileira. Após ...e3, a torre pode ir a a7 e responder a ...Kf3 com Rf7+."],
      de: ["Schwarz will zuerst den König vorziehen, dann den Bauern. Wie versperrt dein Turm dem König jeden Weg nach vorn?","Sperre den Weg von der Seite. Nach dem Vorstoß findet der König weniger Schutz vor Schachs von hinten.","Ra3 sperrt die dritte Reihe. Nach ...e3 kann der Turm nach a7 wechseln und ...Kf3 mit Rf7+ beantworten."],
      ru: ["Чёрные хотят сначала приблизить короля и только потом двинуть пешку. Как ладьёй перекрыть королю все пути вперёд?","Перекрой путь сбоку. После хода пешки королю будет труднее укрыться от шахов с тыла.","Ra3 перекрывает третью горизонталь. После ...e3 ладья может перейти на a7 и ответить на ...Kf3 ходом Rf7+."],
      ja: ["黒はポーンを進める前にキングを近づけたいよ。ルークでキングの前進をすべて防ぐには？","横から道を塞ごう。ポーンが進むとキングは後ろからのチェックを避けにくくなるよ。","Ra3で3段目を封鎖。...e3の後はルークをa7に移し、...Kf3にRf7+で応じられるよ。"],
      ko: ["흑은 폰을 밀기 전에 킹을 가까이 두려 해요. 룩으로 킹의 모든 전진 경로를 막는 수는?","옆에서 길을 막아 보세요. 폰이 전진하면 킹이 뒤에서 오는 체크를 피하기 어려워져요.","Ra3로 3행을 막아요. ...e3 뒤에 룩을 a7로 옮기면 ...Kf3에 Rf7+로 응수할 수 있어요."],
    },
  },
  {
    fen: '8/4k3/8/4K2p/4P3/8/7P/8 w - - 0 48',
    line: 'h4 Kd7 Kf6',
    alternatives: 'h3 Kd5 Kf5',
    achievesGoal: board => board.get('e5')?.type === 'k' && board.moves({ verbose: true }).every(m => m.piece === 'k'),
    text: {
      en: ["How can White take the opposition and deny Black a waiting move on the wing?","Keep your king on e5. If Black can still push a pawn, the black king can stay put too.","The two-square push h4 locks both pawns. Black must move the king. After ...Kd7, White slips in on f6."],
      es: ["¿Cómo tomas la oposición sin dejar a las negras una jugada de espera en el flanco?","Conserva el rey en e5. Si las negras aún pueden mover un peón, su rey también puede quedarse quieto.","El avance doble h4 bloquea ambos peones. Las negras deben mover el rey. Tras ...Kd7, las blancas entran por f6."],
      it: ["Come prendere l’opposizione senza lasciare al Nero una mossa di attesa sull’ala?","Tieni il re in e5. Se il Nero può ancora spingere un pedone, anche il suo re può restare fermo.","La spinta di due case h4 blocca entrambi i pedoni. Il Nero deve muovere il re. Dopo ...Kd7 il Bianco entra in f6."],
      fr: ["Comment prendre l’opposition sans laisser aux noirs de coup d’attente sur l’aile ?","Garde ton roi en e5. Si les noirs peuvent encore pousser un pion, leur roi peut aussi rester en place.","La poussée de deux cases h4 bloque les deux pions. Les noirs doivent bouger le roi. Après ...Kd7, les blancs entrent en f6."],
      pt: ["Como ganhar a oposição sem deixar um lance de espera para as pretas na ala?","Mantenha o rei em e5. Se as pretas ainda puderem avançar um peão, o rei preto também pode ficar parado.","O avanço de duas casas h4 bloqueia os dois peões. As pretas têm de mover o rei. Após ...Kd7, as brancas entram por f6."],
      de: ["Wie gewinnst du die Opposition, ohne Schwarz einen Wartezug am Flügel zu lassen?","Lass den König auf e5. Kann Schwarz noch einen Bauern ziehen, darf auch der schwarze König stehen bleiben.","Der Doppelschritt h4 blockiert beide Randbauern. Schwarz muss den König ziehen. Nach ...Kd7 dringt Weiß über f6 ein."],
      ru: ["Как занять оппозицию и лишить чёрных запасного хода на фланге?","Оставь короля на e5. Если у чёрных есть ход пешкой, их король тоже может остаться на месте.","Ход сразу на два поля h4 блокирует обе крайние пешки. Чёрные обязаны пойти королём. После ...Kd7 белые проникают на f6."],
      ja: ["黒に端での待ち手を残さず、オポジションを取るには？","キングはe5に置いたままにしよう。黒がポーンを動かせるなら、黒キングもその場にいられるよ。","2マス進むh4で端のポーン同士が動けなくなるよ。黒はキングを動かすしかないね。...Kd7なら白はf6から入れるよ。"],
      ko: ["흑에게 가장자리에서 대기할 수를 주지 않고 오포지션을 잡으려면?","킹은 e5에 두세요. 흑이 폰을 움직일 수 있다면 흑 킹도 그대로 있을 수 있어요.","두 칸 전진하는 h4로 양쪽 h폰이 막혀요. 흑은 킹을 움직여야 해요. ...Kd7 뒤에 백은 f6로 진입해요."],
    },
  },
]

const base = new URL('../public/kids/ingles-ajedrez/practica/test-elo/', import.meta.url)
const bankFile = new URL('bank.json', base)
const languageFile = new URL('languages.js', base)
const rawBank = readFileSync(bankFile, 'utf8')
const rawLanguages = readFileSync(languageFile, 'utf8')
const bank = JSON.parse(rawBank)
const prefix = 'const eloLanguages = '
const locales = JSON.parse(rawLanguages.slice(prefix.length))
const write = process.argv.includes('--write')
const placement = fen => fen.split(' ')[0]
const translations = locales.languages.filter(code => code !== 'es')
const formatBank = () => '[\n' + bank.map(group => '[\n' + group.map(row => JSON.stringify(row)).join(',\n') + '\n]').join(',\n') + '\n]\n'
const formatLanguages = () => prefix + JSON.stringify(locales, null, 2) + '\n'

// Mantener las posiciones ya indexadas por las partidas guardadas.
assert.equal(rawBank, formatBank())
assert.equal(rawLanguages, formatLanguages())
for (const code of translations) assert.equal(locales.content[code][1].length, bank[1].length)

function play(board, notation) {
  const { from, to, piece, san, color, captured } = board.move(notation, { strict: true })
  assert.equal(san, notation)
  return { from, to, piece, san, color, ...(captured ? { captured } : {}), after: placement(board.fen()) }
}

let appended = 0
for (const { fen, line: variation, alternatives, achievesGoal, text } of plans) {
  const board = new Chess(fen)
  const line = variation.split(' ').map(san => play(board, san))
  const choices = [line[0].san, ...alternatives.split(' ')]
  const moves = choices.map((san, index) => {
    const attempt = new Chess(fen)
    const move = play(attempt, san)
    assert.equal(achievesGoal(attempt), index === 0, 'Objetivo ambiguo en ' + san)
    return move
  })
  assert.equal(new Set(choices).size, 4)
  for (const lang of locales.languages) {
    assert.equal(text[lang].length, 3)
    assert(text[lang].every(s => s.trim() && !/[<>]/.test(s)))
  }
  const [question, hint, why] = text.es
  const row = { level: 5, fen, moves, line, question, hint, why }
  const index = bank[1].findIndex(p => p.fen === fen)
  if (index >= 0) {
    assert.deepEqual(bank[1][index], row)
    for (const code of translations) assert.deepEqual(locales.content[code][1][index], text[code])
    continue
  }
  assert(write, 'Faltan planes avanzados. Ejecuta node scripts/extend-elo-plans.mjs --write')
  bank[1].push(row)
  for (const code of translations) locales.content[code][1].push(text[code])
  appended++
}

const positions = bank.flat().map(p => placement(p.fen))
assert.equal(new Set(positions).size, positions.length, 'Tablero duplicado')
if (appended) {
  writeFileSync(bankFile, formatBank())
  writeFileSync(languageFile, formatLanguages())
}
console.log(plans.length, 'planes avanzados comprobados en', locales.languages.length, 'idiomas.', appended, 'añadidos.')
