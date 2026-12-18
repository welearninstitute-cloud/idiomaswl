// A checkpoint is a length decision, not a rating boundary. The primary test
// has one history. Practice, theory and multi-ply replies cannot pad its sample.
const eloStages = [
  ['tactic','plan','blind','pattern','openingName','tactic','plan','gambitName','blind','judge','mate','plan','idea','free'],
  ['openingLine','tactic','gambitLine','plan','mate','free'],
  ['blind','gambitName','plan','tactic','openingLine','mate','idea','free','plan','gambitLine'],
  ['openingLine','tactic','plan','gambitName','blind','free','idea','mate','free','mate'],
]
const eloSchedule = eloStages.flat()
const eloSkill = {tactic:0, plan:1, blind:2, free:0, mate:0}
const eloSolo = r => r.skill !== undefined && r.answer && !r.answer.help && !r.repeated
const eloProof = r => r.kind === 'free' || r.kind === 'mate'
const eloLineHit = (p,moves) => !!moves && moves.length === p.legal.length &&
  moves.every((move,j)=>isEloMove(p,j,move))

function eloAdvance(rows) {
  const wins = rows.filter(r=>eloSolo(r) && r.hit)
  const recent = wins.filter(r=>r.i >= (rows.length===20 ? 14 : 20))
  const plans = wins.filter(r=>r.skill===1).length
  const lines = wins.filter(eloProof)
  switch (rows.length) {
    case 14: return wins.length>=5 && wins.filter(r=>r.skill!==2).length>=3
    case 20: return wins.length>=8 && recent.length>=2 && plans>=2 && lines.length>=1
    case 30: return wins.length>=12 && recent.length>=3 && plans>=3 && lines.length>=3
    default: return false
  }
}

function eloEstimate(rows) {
  const result = measureElo(rows.filter(r=>r.skill!==undefined))
  if (!result.range) return result
  const solved = rows.filter(r=>eloSolo(r) && r.hit)
  const lines = solved.filter(eloProof)
  // Require an independent on-board variation and a positional decision.
  // Guided choices alone can produce a plausible score by chance.
  if (!lines.length || !solved.some(r=>r.kind==='plan')) {
    return {n:result.n, counts:result.counts, range:null, reason:'boardEvidence'}
  }
  const hard = lines.filter(r=>r.p.depth>=4 || (r.kind==='free' && eloBand(r.p.rating)>=5))
  const plans = solved.filter(r=>r.skill===1 && r.p.level>=4)
  // Withhold unsupported high estimates instead of clipping the score or
  // narrowing the interval. These gates still require calibration with players.
  if (eloAdvance(rows) || (result.middle>=1500 && rows.length<20) ||
      (result.middle>=1800 && (rows.length<30 || lines.length<3 || !plans.length)) ||
      (result.middle>=2000 && (rows.length<40 || hard.length<2 || plans.length<2))) {
    return {n:result.n, counts:result.counts, range:null, reason:'proofNeeded'}
  }
  return result
}

function eloJourney(s, bank, controls) {
  let seed = s.seed
  const random = n => {
    seed=(Math.imul(1664525,seed)+1013904223)>>>0
    return Math.floor(seed/4294967296*n)
  }
  function shuffle(items) {
    const a=items.slice()
    for(let i=a.length-1;i>0;i--) {
      const j=random(i+1)
      ;[a[i],a[j]]=[a[j],a[i]]
    }
    return a
  }
  const rows=[], played=new Set(), studied=new Set(), theory=new Set(), topics=new Set()
  const levels={tactic:1, plan:1, blind:1, openings:1, gambits:1, mate:1}
  let goal=14, freeCount=0, band=0
  for (let i=0; i<goal && i<=s.history.length; i++) {
    const kind=eloSchedule[i], skill=eloSkill[kind], answer=s.history[i]
    // A different vocabulary answer must not change the board assessment.
    seed=(s.seed+Math.imul(i,2654435761))>>>0
    const used=skill===undefined?studied:played
    let p, key=0, options, index, group, difficulty, names
    const pick=(items,level,rank=x=>x.level,position=x=>x.fen)=>{
      const choices=items.filter(x=>!used.has(position(x)))
      const distance=Math.min(...choices.map(x=>Math.abs(rank(x)-level)))
      const same=choices.filter(x=>Math.abs(rank(x)-level)===distance)
      const fresh=same.filter(x=>!s.avoid.includes(position(x)))
      const available=fresh.length?fresh:same
      return available[i===0&&s.first?0:random(available.length)]
    }
    if (kind==='mate') {
      p=pick(eloSkills.ladders.flat(),levels.mate,x=>x.depth)
      difficulty=[650,1000,1350,1700,2050][p.depth-1]
    } else if (kind==='free') {
      const side=freeCount++%2?'b':'w'
      const choices=controls.filter(x=>x.side===side && !used.has(x.fen))
      const fresh=choices.filter(x=>!topics.has(x.theme) && eloBand(x.rating)===band && !s.avoid.includes(x.fen))
      p=pick(fresh.length?fresh:choices,band,x=>eloBand(x.rating))
      topics.add(p.theme)
      difficulty=[550,800,1050,1300,1550,1800,2050,2300][eloBand(p.rating)]
    } else if (skill!==undefined) {
      p=pick(bank[skill],levels[kind])
      options=p.moves||p.cells
    } else if (kind==='judge'||kind==='pattern') {
      index=kind==='judge'?3+random(2):random(3)
      p=eloSkills.examples[index]
      key=p.key
      options=Array.from({length:kind==='judge'?3:10},(_,k)=>k)
    } else {
      group=kind.startsWith('opening')?'openings':'gambits'
      const items=kind==='idea'?eloGambitIdeas:eloRepertoire[group]
      const unseen=items.filter(x=>!theory.has(group+x.id))
      const byName=kind.endsWith('Name')
      const position=x=>byName?x.line.at(-1).after:x.fen
      const candidates=unseen.filter(x=>!used.has(position(x)))
      const target=kind==='openingLine' && i>=30 && levels[group]>=4 ? 5 : levels[group]
      p=pick(candidates.length?candidates:items,target,
        x=>kind==='openingName'?Math.max(1,x.level-1):x.level,position)
      theory.add(group+p.id)
      if(byName) {
        const alternatives=items.filter(x=>x.id!==p.id && !p.moves.startsWith(x.moves+' ') &&
          !(p.id==='urusov'&&x.id==='scotchgambit') && !(p.id==='scotchgambit'&&x.id==='urusov'))
        // A mix of plausible alternatives, never tied to the display language.
        names=[p,...shuffle(alternatives).slice(0,Math.min(7,3+levels[group]-1))]
        options=names.map(x=>x.name)
      } else if (kind==='idea') options=[0,1,2,3]
    }
    const fen=names?p.line.at(-1).after:p.fen
    used.add(fen)
    const repeated=s.avoid.includes(fen)
    const order=options?shuffle(options.map((_,j)=>j)):null
    const hit=!!answer && (options ? answer.pick===key : eloLineHit(p,answer.moves))
    const r={i,kind,skill,p,answer,hit,repeated,options,order,index,key,group,fen,difficulty}
    rows.push(r)
    if(!answer) break
    if (hit && !answer.help && !repeated) {
      const track=group||kind
      if(track in levels) levels[track]=Math.min(5,levels[track]+1)
      if(kind==='free') band=Math.min(7,band+2)
      if(kind==='tactic' && !freeCount) band=Math.min(2,band+1)
    }
    if (rows.length===goal && eloAdvance(rows)) {
      goal=goal===14?20:goal+10
      r.unlocked=goal
    }
  }
  return {rows,goal}
}
