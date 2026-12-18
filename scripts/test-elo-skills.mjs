import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const root = new URL('../public/kids/ingles-ajedrez/practica/test-elo/', import.meta.url)
const read = file => readFileSync(new URL(file, root), 'utf8')
const bank = JSON.parse(read('bank.json'))
const { languages, terms, content } = runInNewContext(read('languages.js')+';eloLanguages')
const { ladders, openings } = runInNewContext(read('skills.js')+';eloSkills')
const { measureElo, isEloMove } = runInNewContext(read('assessment.js')+';({measureElo,isEloMove})')

test('Nine complete locales, same positions and no markup inside exercise text', () => {
  assert.equal(languages[0], 'en')
  assert.equal(new Set(languages).size, 9)
  function validate(values, size) {
    assert.equal(values.length, size)
    assert(values.every(x=>typeof x==='string' && x.trim() && !/[<>]/.test(x)))
  }
  for (const translations of Object.values(terms)) validate(translations, 9)
  for (const key of ['skills', 'pieces', 'tips', 'jokes', 'motifs', 'grades', 'openNames', 'more']) {
    for (const text of terms[key]) assert.equal(text.split('/').length,terms[key][0].split('/').length)
  }
  for (const lang of languages) {
    bank.forEach((group,skill)=>{
      const keys = ['question','hint','why']
      if (skill === 2) keys.push('prepare')
      const entries=lang==='es'?group.map(p=>keys.map(k=>p[k])):content[lang][skill]
      assert.equal(entries.length,group.length)
      for (const row of entries) validate(row,keys.length)
    })
  }
})

function rounds(sequence) {
  const levels = [1,1,1]
  return Array.from(sequence, (value,i)=>{
    const skill=i%3, level=levels[skill], hit=value==='1'
    if(hit) levels[skill]++
    return {hit,skill,p:{level},answer:{help:false}}
  })
}

test('One tactical observation per independent complete line, only after the full block', () => {
  const items=rounds('111111111111111')
  const base=measureElo(items)
  const solved=[2,3,4].map(i=>({p:ladders[i][0],hit:true,answer:['ok']}))
  assert.equal(base.n,15)
  assert.equal(base.middle,1800)
  assert.equal(measureElo(items,[],solved.slice(0,2)).middle,base.middle)
  assert.equal(measureElo(items,[],[...solved.slice(0,2),{p:solved[2].p}]).n,15)
  const updated=measureElo(items,[],solved)
  assert.equal(updated.n,18)
  assert(updated.middle>base.middle)
  assert.equal(measureElo(items.map(x=>({...x,answer:{help:true}})),[],solved).reason,'few')
  assert.equal(measureElo(rounds('000000000000000')).reason,'chance')
  assert.equal(measureElo(rounds('010011111111011')).reason,'split')
  assert.equal(measureElo(items.map(x=>({...x,repeated:true}))).n,0)
})

test('All mating lines, alternative final mates, and the four opening move orders are playable', () => {
  assert.equal(ladders.flat().length,25)
  assert.equal(openings.length,4)
  for(const p of [...ladders.flat(), ...openings]){
    assert.equal(p.legal.length,p.depth??3)
    for (let i=0;i<p.legal.length;i++) {
      const m=p.line[2*i]
      assert(isEloMove(p,i,m.from+m.to))
      assert(!isEloMove(p,i,'a1a1'))
    }
    for (const uci of p.mates) assert(isEloMove(p,p.legal.length-1,uci))
  }
})
