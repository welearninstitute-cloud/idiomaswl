import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { Chess } from '../public/kids/ingles-ajedrez/practica/vendor/chess.js/chess.js'

const root=new URL('../public/kids/ingles-ajedrez/practica/test-elo/',import.meta.url)
const read=file=>readFileSync(new URL(file,root),'utf8')
const bank=JSON.parse(read('bank.json')), control=JSON.parse(read('control.json'))
const source=['assessment','skills','repertoire','gambit-ideas','adaptive'].map(f=>read(f+'.js')).join('\n')
const {eloJourney,eloEstimate,eloGambitIdeas,eloRepertoire,eloAdvance,eloProof,eloBand}=
  runInNewContext(source+';({eloJourney,eloEstimate,eloGambitIdeas,eloRepertoire,eloAdvance,eloProof,eloBand})')

function run(hit, seed=521, avoid=[], help=()=>false) {
  const s={seed,history:[],avoid}
  for(let i=0; i<=40; i++) {
    const {rows,goal}=eloJourney(s,bank,control)
    if(s.history.length===goal) return {rows,goal,result:eloEstimate(rows),s}
    const row=rows[i], {options,key,p}=row
    const pass=hit(row)
    const answer=options?{pick:pass?key:(key+1)%options.length}:
      {moves:pass?p.line.filter((_,j)=>!(j%2)).map(m=>m.from+m.to):[]}
    s.history.push({...answer,help:help(row)})
  }
  assert.fail('The journey did not stop')
}

test('One session has four possible lengths. A later slump stops it at the next checkpoint.',()=>{
  for(const [wins,goal,n] of [[0,14,9],[14,20,13],[20,30,19],[40,40,26]]){
    const sample=run(r=>r.i<wins)
    assert.equal(sample.goal,goal)
    assert.equal(sample.result.n,n)
    assert.equal(sample.rows.filter(r=>r.unlocked).length,[14,20,30,40].indexOf(goal))
    const replay=eloJourney(sample.s,bank,control)
    assert.deepEqual(replay.rows,sample.rows)
    if(!wins)assert.equal(sample.result.reason,'chance')
    if(wins===40){
      assert.ok(sample.result.middle>=2000)
      assert.deepEqual(Array.from(sample.rows.filter(r=>r.kind==='mate'),r=>r.p.depth),[1,2,3,4,5])
      assert.deepEqual(Array.from(sample.rows.filter(r=>r.kind==='free'),r=>r.p.side),['w','b','w','b','w'])
      assert.equal(sample.rows.filter(r=>r.group==='gambits').length,8)
      assert.equal(sample.rows.filter(r=>r.group==='openings').length,4)
    }
  }
})

test('Knowing only names, or relying on hints, cannot earn a high score. Theory is isolated.',()=>{
  const theory=run(r=>r.skill===undefined)
  assert.equal(theory.goal,14)
  assert.equal(theory.result.range,null)
  const assisted=run(()=>true,1,[],r=>!!r.options)
  assert.equal(assisted.goal,14)
  assert.equal(assisted.result.reason,'few')
  assert.equal(assisted.rows.filter(r=>r.kind==='plan').every(r=>r.p.level===1),true)
  const noLines=run(r=>!eloProof(r))
  assert.equal(noLines.goal,20)
  assert.ok(!noLines.result.range||noLines.result.middle<1500)
  for(const seed of [2,33,789,142839313]){
    const all=run(()=>true,seed)
    const none=run(r=>r.skill!==undefined,seed)
    assert.deepEqual(none.result,all.result)
    const assessed=x=>x.rows.filter(r=>r.skill!==undefined).map(r=>r.fen)
    assert.deepEqual(assessed(none),assessed(all))
  }
})

test('An incomplete winning line counts as a single miss. A high result needs hard proof and plans.',()=>{
  const {rows}=run(()=>true)
  const r=rows.find(r=>r.p.depth===5)
  assert.ok(r)
  const drop=rows.map(x=>x===r?{...x,hit:false}:x)
  const after=eloEstimate(drop)
  assert.equal(after.n,26)
  assert.ok(after.middle<eloEstimate(rows).middle)
  assert.equal(eloEstimate(rows.slice(0,14)).reason,'proofNeeded')
  assert.equal(eloEstimate(rows.slice(0,20)).reason,'proofNeeded')
  assert.equal(eloEstimate(rows.slice(0,30)).reason,'proofNeeded')
  assert.equal(eloAdvance(rows),false)
})

test('Fresh assessments avoid duplicated positions, keep levels on a miss and track earned checkpoints',()=>{
  for(let seed=1;seed<=50;seed++){
    const sample=run(r=>(r.i*11+seed*7)%13>seed%7,seed*245461)
    const {rows}=sample
    assert.equal(new Set(rows.filter(r=>r.skill!==undefined).map(r=>r.fen)).size,sample.result.n)
    const gambits=rows.filter(r=>r.group==='gambits')
    assert.equal(new Set(gambits.map(r=>r.p.id)).size,gambits.length)
    for(const kind of ['tactic','plan','blind','mate','free']) {
      const rounds=rows.filter(r=>r.kind===kind)
      const level=p=>p.level??p.depth??eloBand(p.rating)
      rounds.slice(1).forEach(({p},j)=>{
        const prev=rounds[j]
        if(!prev.hit)assert.equal(level(p),level(prev.p))
      })
    }
    const retry=run(()=>true,seed+45,rows.map(r=>r.fen))
    assert.ok(retry.rows.every(r=>r.skill===undefined || !r.repeated))
  }
})

test('Every compensation diagram is reachable in SAN with a single translated prompt and four choices',()=>{
  assert.equal(eloRepertoire.gambits.length,25)
  assert.equal(eloRepertoire.openings.length,15)
  assert.equal(eloGambitIdeas.length,12)
  for (const p of eloGambitIdeas) {
    const board=new Chess()
    for(const san of p.moves.split(/\s+/).filter(token=>!/^\d+\.$/.test(token)))board.move(san,{strict:true})
    assert.equal(board.fen(),p.fen)
    assert.equal(board.turn(),p.side)
    assert.deepEqual(p.name,eloRepertoire.gambits.find(x=>x.id===p.id).name)
    for(const lang of ['en','es','it','fr','pt','de','ru','ja','ko']){
      const text=p.text[lang]
      assert.equal(text.length,6)
      assert.ok(text.every(x=>x.trim()&&!/[<>]/.test(x)))
      assert.equal(new Set(text.slice(1,5)).size,4)
    }
  }
})

test('A number requires a completed line and a plan, both new and unaided',()=>{
  // Exhaust the 512 answer patterns of the nine scored tasks in stage one.
  let withheld=0, reported=0
  for(let flags=0;flags<512;flags++){
    let cursor=0
    const {rows,result}=run(r=>r.skill!==undefined && !!(flags & (1<<cursor++)),123456789)
    const wins=rows.filter(r=>r.hit)
    if(result.range){
      assert.ok(wins.some(eloProof))
      assert.ok(wins.some(r=>r.kind==='plan'))
      reported++
    }
    if(result.reason==='boardEvidence'){
      assert.equal(result.range,null)
      assert.ok(!wins.some(eloProof) || !wins.some(r=>r.kind==='plan'))
      withheld++
    }
  }
  assert.ok(reported>0 && withheld>0)
  const full=run(()=>true)
  for(const blocked of [eloProof,r=>r.kind==='plan']){
    const assisted=full.rows.map(r=>blocked(r)?{...r,answer:{...r.answer,help:true}}:r)
    assert.equal(eloEstimate(assisted).range,null)
  }
})
