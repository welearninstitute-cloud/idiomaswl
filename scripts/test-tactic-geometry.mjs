// node scripts/test-tactic-geometry.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js'
import '../public/kids/ingles-ajedrez/practica/tactic-geometry.js'

const { explain } = globalThis.WeLearnGeometry
const kinds = ['fork','pin','discoveredAttack','clearance','interference','intermezzo',
  'attraction','sacrifice','deflection']
const records = new Map()
const dataset = kind => JSON.parse(readFileSync(new URL(
  '../public/kids/ingles-ajedrez/practica/data/'+kind+'.json', import.meta.url
)))
const context = (kind, plies, i) => ({
  kind, ...plies[i], antecedent:plies[i-2], previous:plies[i-1],
  following:plies[i+1], continuation:plies[i+2]
})
const attacks = (game, from, to) => game.attackers(to, game.get(from).color).includes(from)

// Check each highlighted attack independently with chess.js. The line behind
// a pin must appear only after lifting the pinned enemy. A broken defence
// must be restored by removing just the interposing piece.
function verify(ctx, result) {
  const game = new Chess(ctx.after)
  const {kind,lines,marks} = result
  assert.equal(kind,ctx.kind)
  const get = role => marks.find(m=>m.role===role)?.square
  for (const {square,role} of marks) {
    assert.match(square,/^[a-h][1-8]$/)
    assert.equal(!!game.get(square),role!=='vacated')
  }
  for (const {from,to,style} of lines) {
    assert.match(from,/^[a-h][1-8]$/)
    assert.match(to,/^[a-h][1-8]$/)
    if (style==='ray') {
      assert.notEqual(game.get(from).color,game.get(to).color)
      assert.ok(attacks(game,from,to))
    } else if (style==='path') {
      assert.equal(from,ctx.from)
      assert.equal(to,ctx.to)
    }
  }
  if (kind==='fork') {
    assert.equal(lines.length,2)
    assert.equal(lines[0].from,ctx.to)
    assert.equal(lines[1].from,ctx.to)
    assert.notEqual(lines[0].to,lines[1].to)
  } else if (kind==='pin') {
    const a=get('source'), mid=get('target'), b=get('anchor')
    assert.equal(game.get(mid).color,game.get(b).color)
    assert.notEqual(game.get(mid).type,'k')
    assert.equal(attacks(game,a,b),false)
    game.remove(mid)
    assert.ok(attacks(game,a,b))
  } else if (kind==='interference') {
    const a=get('source'), cut=get('cut'), b=get('target')
    assert.equal(attacks(game,a,b),false)
    game.remove(cut)
    assert.ok(attacks(game,a,b))
  } else if (kind==='discoveredAttack' && lines[0].style==='ray') {
    assert.equal(attacks(new Chess(ctx.before),lines[0].from,lines[0].to),false)
  } else if (kind==='attraction' || kind==='sacrifice') {
    assert.equal(get('offer'),ctx.following.to)
    assert.ok(ctx.following.captured)
  } else if (kind==='deflection' && get('target')) {
    assert.ok(attacks(game,get('anchor'),get('target')))
    assert.equal(attacks(new Chess(ctx.following.after),ctx.following.to,get('target')),false)
  }
}

let total=0, frames=0
for (const kind of kinds) {
  const entries=dataset(kind)
  const missing=[]
  for (const row of entries) {
    const game=new Chess(row.FEN)
    const plies=row.Moves.split(' ').map(move=>game.move(move))
    let shown=false
    for(let i=1;i<plies.length;i+=2) {
      const ctx=context(kind,plies,i)
      records.set(kind+'-'+row.PuzzleId+'-'+i,ctx)
      const result=explain(ctx)
      if (!result) continue
      verify(ctx,result)
      shown=true
      frames++
    }
    if(!shown) missing.push(row.PuzzleId)
    total++
  }
  assert.deepEqual(missing,[],kind+' missing geometry: '+missing.join(', '))
  console.log(kind,entries.length)
}

// No annotations from missing context, a blocked ray, a friendly fork
// target or a king in front. A pre-existing incidental pin is not inferred.
const fork=records.get('fork-000rO-1')
assert.deepEqual(explain(fork).lines.map(l=>l.to),['a5','d8'])
assert.equal(explain({...fork, after:fork.after.replace('3R4','3r4')}),null)
assert.equal(explain({...fork, after:fork.after.replace('2b5/8','2b5/1p6')}),null)
assert.equal(explain({...fork, from:'h9'}),null)
assert.equal(explain({...fork, before:null}),null)
const pin=records.get('pin-003S3-1')
assert.equal(explain(pin).marks.find(m=>m.role==='target').square,'f7')
assert.equal(explain({...pin,after:pin.after.replace('1r3k1r','1r3p1r').replace('pNqnppb1','pNqnpkb1')}),null)
const staticPin=records.get('pin-02jzk-1')
assert.ok(explain(staticPin))
assert.equal(explain({...staticPin,auto:true}),null)
const double=records.get('discoveredAttack-009FS-3')
assert.deepEqual(explain(double).marks.filter(m=>m.role==='vacated').map(m=>m.square),['e3','e6'])
assert.equal(explain({...double,antecedent:null}),null)
assert.equal(explain(records.get('discoveredAttack-009FS-1')),null)
assert.equal(explain({...records.get('intermezzo-009XT-1'),previous:null}),null)
assert.equal(explain({...records.get('sacrifice-001XA-1'),following:null}),null)
console.log('Verified',total,'puzzles and',frames,'annotations.')
