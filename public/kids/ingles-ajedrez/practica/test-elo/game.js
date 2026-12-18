// Misión Elo · WeLearn. La posición se reconstruye desde el inicio en cada ensayo.
function startElo(originalBank, getControls) {
  'use strict'
  const root = document.getElementById('wl-elo')
  const el = id => root.querySelector('#elo-' + id)
  const storageKey = 'wl.misionElo.v3'
  const {languages,terms,content} = eloLanguages
  const total = 15
  const files = 'abcdefgh'
  const t = (key,a='',b='') => terms[key][languages.indexOf(state.language)].replace('@',a).replace('#',b)
  const list = key => t(key).split('/')
  const pieceName = kind => list('pieces')['kqrbnp'.indexOf(kind)]
  function locale() {
    const rows=content[state.language]
    if (!rows) return originalBank
    return originalBank.map((group,i)=>group.map((p,j)=>{
      const [question,hint,why,prepare]=rows[i][j]
      return {...p,question,hint,why,prepare}
    }))
  }
  let bank,skills
  const paths = {
    bolt:'M13 2 4 14h7l-1 8 10-13h-8l1-7Z',
    plan:'M4 3h4v4h3V3h3v4h3V3h3v7l-3 2 1 6H6l1-6-3-2ZM5 18h14v3H5zM7 12h10',
    eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
    hide:'m3 3 18 18M10 5.4Q17 4 22 12l-2.2 2.9M6.5 7Q4 9 2 12q7 11 15 5M10 10q-2 5 4 4',
    bulb:'M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9ZM10 21h4',
    check:'m4 12 5 5L20 6',
    arrow:'M3 12h17m-7-7 7 7-7 7',
    back:'m9 5-6 6 6 6M4 11h10q6 0 6 8',
    right:'m9 5 7 7-7 7', left:'m15 5-7 7 7 7',
    again:'M4 11a8 8 0 1 1 2 7M4 4v7h7',
    info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.2',
    sound:'M4 9v6h4l5 4V5L8 9ZM16 9q3 3 0 6m3-9q6 6 0 12',
    mute:'M3 9v6h4l5 4V5L7 9Zm13 1 5 5m0-5-5 5',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  }
  const icon = n => `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[n]}"/></svg>`
  const star = '<svg class="star" aria-hidden="true" viewBox="0 0 32 32"><use href="#wl-star"/></svg>'
  const btn = (act,label,cls='',attrs='') => `<button type="button" class="cursor-interaction ${cls}" data-do="${act}" ${attrs}>${label}</button>`
  const range = n => Array.from({length:n},(_,i)=>i)
  const choiceLabel = (m, masked=false) => typeof m==='string' ? m : (masked?m.san.replace(/[+#]$/,''):m.san)
  const describe = m => typeof m==='string'?'':t(m.captured?'capture':'to',pieceName(m.piece),m.to)
  const fresh = first => ({
    version:3, mode:'test', free:null, avoid:[], avoidFree:[], seed:Math.floor(Math.random()*2147483646)+1, first, language:'en', sound:false,
    history:[], choice:null, hint:false, seen:false, peek:false, peeked:false, judged:false, review:null, step:0
  })
  function valid(s) {
    const ix = i => Number.isInteger(i)&&i>=0&&i<4
    const move = x => typeof x==='string' && /^[a-h][1-8][a-h][1-8]$/.test(x)
    const moves = xs => Array.isArray(xs) && xs.length<=5 && xs.every(move)
    const inRange=(x,n)=>Number.isInteger(x)&&x>=0&&x<n
    const l=s?.lab, o=s?.open
    if(!['test','lab','openings'].includes(s?.mode)||(s.mode==='lab'&&!l)) return false
    if(l&&(!Array.isArray(l.picks)||l.picks.length>5||!l.picks.every((x,i)=>inRange(x,i<3?10:3))||
      !Array.isArray(l.lines)||l.lines.length>3||!l.lines.every(a=>moves(a)&&a.length)||
      !moves(l.partial)||!inRange(l.start-1,3)||l.lines.length&&l.picks.length<5||
      l.judged&&!l.picks.length||!(l.choice===null||move(l.choice)||inRange(l.choice,10))))return false
    if(o&&(!inRange(o.id,4)||!moves(o.partial)||o.partial.length>2||
      (o.answer&&!moves(o.answer))||(o.choice!==null&&!move(o.choice)))) return false
    if(s.views&&(typeof s.views!=='object'||Array.isArray(s.views)))return false
    if(s.views&&Object.values(s.views).some(x=>!Number.isInteger(x)||x< -1||x>10))return false
    if(s.recentMates&&(!Array.isArray(s.recentMates)||s.recentMates.length>3))return false
    const f=s?.free
    if(f && (s.history?.length!==15 || s.judged || !Array.isArray(f.answers) || f.answers.length>6 ||
      f.answers.some(line=>!Array.isArray(line)||!line.length||line.length>3||!line.every(move)) ||
      !Array.isArray(f.partial)||f.partial.length>2||!f.partial.every(move) ||
      (f.review!==null&&(!Number.isInteger(f.review)||f.review<0||f.review>=f.answers.length)) ||
      (f.judged&&!f.answers.length)||(f.active&&f.answers.length===6&&!f.judged&&f.review===null))) return false
    return s?.version===3 && Array.isArray(s.avoid) && s.avoid.length<=15 && Array.isArray(s.avoidFree) && s.avoidFree.length<=6 && Number.isSafeInteger(s.seed) && s.seed>0 && languages.includes(s.language)
      && Array.isArray(s.history) && s.history.length<=total
      && s.history.every(h=>h&&ix(h.pick)&&typeof h.help==='boolean')
      && (s.choice===null||ix(s.choice)) && (s.review===null||(s.history.length===total && Number.isInteger(s.review)&&s.review>=0&&s.review<total))
      && (!s.judged||s.history.length>0) && Number.isInteger(s.step)&&s.step>=-1&&s.step<=10
  }
  let saved
  try { saved = window.openai ? window.openai.widgetState?.privateContent : JSON.parse(localStorage.getItem(storageKey))
    if(!saved&&!window.openai){
      const old=JSON.parse(localStorage.getItem('wl.misionElo.v2')||localStorage.getItem('wl.misionElo.v1'))
      if(old && [1,2].includes(old.version)) saved={...fresh(false),...old,mode:'test',language:'en',version:3}
    }
  } catch {}
  let state = valid(saved)?JSON.parse(JSON.stringify(saved)):fresh(true)
  let originSquare = '', info = false, audio
  const webFrame = /^https?:$/.test(location.protocol) && window.parent!==window && !window.openai
  function message(type,props={}) {
    if(webFrame) window.parent.postMessage({type,...props},location.origin)
  }
  const picker=el('language')
  languages.forEach((code,i)=>picker.add(new Option(terms.name[i],code)))
  const inform=()=>message('welearn-elo-language',{language:state.language})
  function localize(){
    bank=locale()
    skills=list('skills')
    document.documentElement.lang=root.lang=state.language
    document.title=t('title')+' · WeLearn'
    root.querySelector('.brand h2').textContent=t('title')
    root.querySelector('.brand span').textContent=t('subtitle')
    picker.value=state.language
    picker.setAttribute('aria-label',t('language'))
    el('live').textContent=''
    inform()
  }
  picker.addEventListener('change',()=>{
    if(!languages.includes(picker.value)) return
    state.language=picker.value
    localize()
    render()
    persist()
  })
  localize()
  const sendHeight = () => message('welearn-elo-height',{height:Math.ceil(root.getBoundingClientRect().height)})
  if(webFrame) {
    new ResizeObserver(sendHeight).observe(root)
    window.addEventListener('message',e=>{
      if(e.source===window.parent && e.origin===location.origin && e.data?.type==='welearn-elo-ready') {sendHeight();inform()}
    })
  }

  // Reconstruir en vez de confiar en puntuaciones guardadas. Cada área avanza por separado.
  function route(s) {
    let seed = s.seed
    const random = n => {
      seed = Math.imul(1664525,seed)+1013904223>>>0
      return Math.floor((seed/4294967296)*n)
    }
    const level=[1,1,1], used=new Set(), rounds=[]
    for(let i=0;i<Math.min(s.history.length+1,total);i++){
      const skill=i%3, difficulty=level[skill]
      const candidates=bank[skill].filter(p=>p.level===difficulty&&!used.has(p))
      const unseen=candidates.filter(p=>!s.avoid.includes(p.fen))
      const pool=unseen.length?unseen:candidates
      const p=pool[i===0&&s.first?0:random(pool.length)]
      used.add(p)
      const order=[0,1,2,3]
      for(let j=3;j>0;j--){
        const k=random(j+1)
        ;[order[j],order[k]]=[order[k],order[j]]
      }
      const answer=s.history[i], hit=answer?.pick===0
      if(hit) level[skill]=Math.min(5,difficulty+1)
      rounds.push({i,skill,p,order,answer,hit,repeated:!unseen.length,options:p.moves||p.cells})
    }
    return rounds
  }

  // La ronda opcional conserva la posición y el color al recargar.
  let pool=null, fetching=false, offline=false
  function controlRounds(rounds) {
    if(!pool||!state.free) return []
    const solo=rounds.filter(r=>r.skill===0&&r.hit&&!r.repeated&&!r.answer?.help).length
    return eloChecks(pool,state.seed,solo,state.free.answers,state.avoidFree||[])
  }
  function controlsActive(){
    return state.review===null&&state.free?.active
  }
  async function prepareChecks() {
    if(fetching||pool) return
    fetching=true; offline=false
    render()
    try {
      pool=await getControls()
      if(!Array.isArray(pool)||pool.length!==96) throw new Error()
      const saved=state.free
      if(saved) {
        const checks=controlRounds(route(state))
        // Evitar aplicar respuestas a un banco distinto.
        const inconsistent=checks.some(({p,answer})=>answer&&(!answer.length||
          answer.length>p.legal.length||answer.some((m,j)=>!p.legal[j]?.includes(m))))
        if(inconsistent||saved.partial.length>=checks.at(-1).p.legal.length) state.free=null
      }
    } catch { pool=null; offline=true }
    fetching=false
    render()
  }

  const motifName=key=>{
    const first=['fork','discoveredAttack','pin','skewer','doubleCheck','mateIn1','deflection','interference','attraction','promotion']
    const more=['intermezzo','endgame','sacrifice','clearance']
    return key.startsWith('mateIn')?t('mate',key.slice(-1)):list('motifs')[first.indexOf(key)]||list('more')[more.indexOf(key)]
  }
  const sideName=p=>t(p.side==='b'?'black':'white')
  function currentControl(rounds) {
    const f=state.free
    const i=f.review??(f.answers.length-(f.judged?1:0))
    const r=controlRounds(rounds)[i]
    const {p,answer}=r
    const j=answer?answer.length-1:f.partial.length
    const fen=j?p.line[2*j-1].after:p.fen
    const pieces=position(fen)
    const options=p.legal[j].map(uci=>{
      const from=uci.slice(0,2),to=uci.slice(2)
      const piece=pieces[from][1],captured=pieces[to]?.[1]
      return {from,to,piece,color:p.side,captured,san:from+'–'+to,uci}
    })
    const pick=answer?options.findIndex(m=>m.uci===answer.at(-1)):null
    const choice=options.findIndex(m=>m.uci===f.choice)
    return {...r,free:true,p:{...p,fen:answer?p.fen:fen,moves:options},options,pre:fen,
      answer:answer?{pick}:null,choice:choice===-1?null:choice}
  }
  function controlScreen(r){
    const {p,i,answer,hit,options,choice}=r
    const f=state.free, side=sideName(p)
    const solved=!!answer
    let title,body
    if(solved){
      const wrong=options[answer.pick]
      const j=f.answers[i].length-1
      const best=p.line[2*j]
      title=t(hit?'lineDone':'explain')
      body=`<p><b>${motifName(p.theme)}</b> · ${side}</p>
        ${hit?'':btn('mine',t('mine')+' · '+wrong.san,'example',`aria-pressed="${state.step===-1}"`)}
        ${btn('solution',icon('check')+best.san+' · '+describe(best),'example correct',`aria-pressed="${state.step>=0}"`)}
        ${variation(p)}
        <p class="small">${t('calculate')}</p>
        ${f.review!==null?`<div class="tasks">${btn('freeBack',icon('left'),'step','aria-label="'+t('back')+'" '+(i===0?'disabled':''))}${btn('leaveFree',t('result'),'primary')}${btn('freeForward',icon('right'),'step','aria-label="'+t('next')+'" '+(i===5?'disabled':''))}</div>`:
        btn('nextFree',t(i===5?'result':'next')+icon('arrow'),'primary')}`
    } else {
      const last=f.partial.length?p.line[2*f.partial.length-1]:null
      const m=options[choice]
      title=last?t('success'):t('best')
      body=`<p>${last?t('reply',last.san):t('pickHelp')}</p>
        <div class="play-pick">${m?'<b>'+m.san+'</b> · '+describe(m):originSquare?t('dest')+' · '+originSquare:t('pick')}</div>
        <p class="small">${t('calculate')}</p>
        ${btn('commitFree',t('play')+' '+icon('arrow'),'primary',m?'':'disabled')}
        ${btn('leaveFree',t('pause'),'link')}`
    }
    return `<div class="arena"><div class="badges"><span class="tag tag1">${icon('plan')}${t('free')}</span><span class="difficulty">${side}</span></div>
      <div class="question"><h3>${title}</h3></div><div class="response solution">${body}</div>${board(r,false)}</div>`
  }
  function checkResult(rounds) {
    const extra=controlRounds(rounds)
    const complete=extra.length===6&&extra.every(r=>r.answer)
    const mates=evidence()
    const base=measureElo(rounds)
    const after=measureElo(rounds,extra,mates)
    const revised=complete||mates.length===3
    return `<div class="trophy">${star}</div>
      <h3>${t('finish')}</h3>
      <p>${t('estimate')}</p>
      ${after.range?'<strong>≈ '+after.middle+'</strong><b>'+t('range')+' · '+after.range+'</b>':'<b class="no-number">'+t('none')+'</b>'}
      <p class="small">${after.range?t('limit'):t(after.reason)}</p>
      <p class="small">${t('counted')} · <b>${after.n}/${15+(complete?6:0)+(mates.length===3?3:0)}</b></p>
      ${revised?'<p class="small">'+t('base')+' · '+(base.range?'≈ '+base.middle:t('none'))+'</p>':''}
      ${complete?'<p>'+t('free')+' · '+extra.filter(r=>r.hit).length+'/6</p>':''}
      ${mates.length===3?'<p>'+t('focus')+' · '+mates.filter(r=>r.hit).length+'/3</p>':''}`
  }
  function checkOffer(){
    if(offline) return '<div class="extra-box">'+t('error')+btn('retryFree',t('retry'),'secondary')+'</div>'
    if(fetching) return '<p aria-live="polite">'+t('loading')+'</p>'
    const f=state.free
    if(f?.answers.length===6&&!f.active) return btn('reviewFree',t('review')+' · '+t('free'),'secondary')
    const pause=f?.answers.length||f?.partial.length
    return '<div class="extra-box"><b>'+icon('plan')+t('free')+'</b><p>'+t('offerInfo')+'</p>'+
      btn('startFree',(pause?t('resume'):t('offer'))+icon('arrow'),'primary')+'</div>'
  }

  // Etiquetas y repertorio sirven para practicar. Solo una variante jugada
  // completa, sin pistas ni opciones, aporta una observación táctica.
  function skillLine(p, trial) {
    const solved = !!trial.answer
    const j = solved ? 0 : trial.partial.length
    const fen = j ? p.line[2*j-1].after : p.fen
    const pieces = position(fen)
    const moves = solved ? [] : p.legal[j].map(uci => {
      const from=uci.slice(0,2), to=uci.slice(2)
      return {from,to,piece:pieces[from][1],captured:pieces[to]?.[1],uci,san:from+'–'+to}
    })
    const pick = moves.findIndex(m=>m.uci===trial.choice)
    return {free:true,p:{...p,fen,moves},options:moves,answer:solved?{pick:0}:null,choice:pick<0?null:pick}
  }
  const correctLine=(p,line)=>line?.length===p.legal.length && line.every((m,i)=>isEloMove(p,i,m))
  function proofs(){
    const lab=state.lab
    if(!lab || lab.picks.length<5) return []
    let depth=lab.start
    const used=new Set(), out=[]
    for (let i=0; i<Math.min(3,lab.lines.length+1); i++) {
      const candidates=eloSkills.ladders[depth-1].filter(p=>!used.has(p.id))
      const fresh=candidates.filter(p=>!state.recentMates?.includes(p.id))
      const pool=fresh.length?fresh:candidates
      const p=pool[((Math.imul(1664525,state.seed)+i*7919)>>>0)%pool.length]
      const answer=lab.lines[i]
      const hit=correctLine(p,answer)
      used.add(p.id)
      out.push({p,answer,hit,repeated:!fresh.length})
      if(hit) depth=Math.min(5,depth+1)
    }
    return out
  }
  const evidence=()=>proofs().filter(r=>!r.repeated && r.answer)
  const opening=()=>state.mode==='openings'
  const currentTrial=()=>opening()?state.open:state.lab
  function labCount() {return state.lab.picks.length+state.lab.lines.length}
  function labIndex() {return labCount()-Number(!!state.lab.judged)}
  function lesson() {
    if(opening()) return state.open?eloSkills.openings[state.open.id]:null
    if(labIndex()<5) return eloSkills.examples[labIndex()]
    return proofs()[labIndex()-5]?.p
  }
  function lessonTotal(){
    const results=state.lab.picks.map((v,i)=>v===eloSkills.examples[i].key)
    return results.concat(proofs().filter(r=>r.answer).map(r=>r.hit))
  }
  function enterMode(mode) {
    state.views ||= {}
    state.views[state.mode]=state.step
    state.mode=mode
    state.step=state.views[mode]??0
    if(mode==='lab') state.lab ||= {picks:[],lines:[],partial:[],choice:null,judged:false,start:1}
    originSquare=''
    info=false
  }
  function lessonAction(act) {
    const idx=Number(act.split('-')[1])
    const trial=currentTrial()
    if(act.startsWith('opening-')){
      state.open={id:idx,partial:[],choice:null}
      state.step=0
      return {scroll:true}
    }
    if(act==='listOpen'){state.open=null; return {scroll:true}}
    const p=lesson()
    if(!p||!trial) return null
    const diagram=!opening()&&labIndex()<5
    const replay=trial.judged || trial.answer
    const room=diagram&&!replay?1:p.line.length
    if(act==='previous'||act==='forward'||act.startsWith('play-')){
      state.step=Math.max(0,Math.min(room,act==='previous'?state.step-1:act==='forward'?state.step+1:idx))
      return {move:p.line[state.step-1]}
    }
    if(act==='nextLab'&&trial.judged){
      trial.judged=false
      trial.choice=null
      state.step=0
      return {scroll:true}
    }
    if(replay) return null
    if(diagram){
      if(act.startsWith('tag-')) {trial.choice=idx;return {}}
      if(act==='mark'&&trial.choice!==null){
        const hit=trial.choice===p.key
        trial.picks.push(trial.choice)
        trial.judged=true
        state.step=1
        if(trial.picks.length===5){
          const score=trial.picks.filter((v,i)=>v===eloSkills.examples[i].key).length
          trial.start=score===5?3:score>=3?2:1
        }
        ping(hit)
        return {scroll:true,fireworks:hit}
      }
      return null
    }
    if(act.startsWith('origin-')){
      trial.choice=null
      const s=act.slice(-2)
      originSquare=originSquare===s?'':s
      return {text:originSquare?t('dest')+' · '+s:t('start')}
    }
    if(act==='undo'){trial.choice=null;return {text:t('start')}}
    if(act.startsWith('choose-')){
      const move=skillLine(p,trial).options[idx]
      trial.choice=move.uci
      return {move,text:describe(move)}
    }
    if(act==='confirmLine'&&trial.choice){
      const j=trial.partial.length, hit=isEloMove(p,j,trial.choice)
      trial.partial.push(trial.choice)
      trial.choice=null
      if(hit&&j+1<p.legal.length) {
        const move=p.line[2*j+1]
        ping()
        return {move,text:t('reply',move.san),scroll:true}
      }
      if(opening()) trial.answer=trial.partial
      else {trial.lines.push(trial.partial);trial.judged=true}
      trial.partial=[]
      state.step=hit?p.line.length:2*j+1
      ping(hit)
      return {scroll:true,fireworks:hit}
    }
    return null
  }
  function variation(p) {
    return '<div class="variation">'+p.line.map((m,j)=>btn('play-'+(j+1),m.san,'notation','aria-pressed="'+(state.step===j+1)+'"')).join('')+'</div>'
  }
  function renderLesson(){
    const lab=state.lab, trial=currentTrial(), p=lesson(), isOpen=opening()
    const progress=isOpen?[]:lessonTotal()
    const points=progress.filter(Boolean).length
    el('top').innerHTML=isOpen?'<span>'+t('openings')+'</span>':
      '<span>'+t('lab')+' '+Math.min(8,labIndex()+1)+' / 8</span><div class="meter" role="progressbar" aria-label="'+t('lab')+'" aria-valuemin="0" aria-valuemax="8" aria-valuenow="'+progress.length+'">'+range(8).map(i=>'<i class="'+(i<progress.length?(progress[i]?'won':'tried'):i===progress.length?'here':'')+'"></i>').join('')+'</div><span class="stars">'+star+points+'</span>'
    const openings=list('openNames')
    if(!p&&isOpen) return '<div class="guide book"><h3>'+t('another')+'</h3><p>'+t('openText')+'</p>'+
      openings.map((name,i)=>btn('opening-'+i,'<span><b>'+name+'</b><small>'+sideName(eloSkills.openings[i])+' · '+(eloSkills.openings[i].prefix||t('start'))+'</small></span>'+icon('arrow'),'secondary')).join('')+'</div>'
    if(!p) return '<div class="results"><div class="score">'+star+'<h3>'+t('finish')+'</h3><strong>'+points+'/8</strong><p>'+t('labNote')+'</p></div><div class="report"><h3>'+t('profile')+'</h3>'+
      [[t('pattern'),0,3],[t('judge'),3,5],[t('focus'),5,8]].map(([name,start,end])=>'<p>'+name+' · <b>'+progress.slice(start,end).filter(Boolean).length+'/'+(end-start)+'</b></p>').join('')+
      '<p>'+proofs().map(x=>t('mate',x.p.depth)+(x.hit?' ✓':' ×')).join(' · ')+'</p>'+
      btn('mode-test',t('test')+' · '+state.history.length+'/15 '+icon('arrow'),'primary')+
      btn('mode-openings',t('openings'),'secondary')+'</div></div>'
    const i=isOpen?null:labIndex(), diagram=!isOpen&&i<5
    const label=isOpen?openings[trial.id]:i<3?t('pattern'):diagram?t('judge'):t('focus')
    let title, body, view
    if(diagram){
      const labels=list(i<3?'motifs':'grades')
      const move=p.line[0].san.replace(/[+#]/g,'')
      const hit=trial.choice===p.key
      const n=labels.length, order=range(n)
      let seed=state.seed+i
      for(let j=n-1;j>0;j--){
        seed=(Math.imul(1664525,seed)+1013904223)>>>0
        const k=seed%(j+1)
        ;[order[j],order[k]]=[order[k],order[j]]
      }
      title=trial.judged?(hit?t('success'):t('explain')):t(i<3?'what':'verdict',move)
      view={free:true,choice:null,p:{...p,line:trial.judged?p.line:p.line.slice(0,1)},options:[],answer:{pick:0}}
      body=trial.judged?
        (hit?'':'<p>'+t('yourAnswer')+' · '+labels[trial.choice]+'</p>')+'<b class="right-answer">✓ '+labels[p.key]+'</b><p>'+t('why'+i)+'</p>'+variation(p)+btn('nextLab',t('nextTask')+icon('arrow'),'primary'):
        '<div class="diagram-actions">'+[0,1].map(j=>btn('play-'+j,t(j?'after':'before')+(j?' '+move:''),'notation','aria-pressed="'+(state.step===j)+'"')).join('')+'</div>'+
        '<div class="choices '+(i<3?'pattern-grid':'')+'">'+order.map(j=>btn('tag-'+j,labels[j],'choice','aria-pressed="'+(trial.choice===j)+'"')).join('')+'</div>'+
        btn('mark',t('check')+icon('check'),'primary',trial.choice===null?'disabled':'')
    }else{
      const answer=isOpen?trial.answer:trial.lines[i-5]
      const hit=correctLine(p,answer)
      view=skillLine(p,{...trial,answer})
      const pick=view.options[view.choice], last=p.line[2*trial.partial.length-1]
      title=answer?(hit?t('lineDone'):isOpen?t('target'):t('explain')):isOpen?t('myMoves')+' · '+(trial.partial.length+1)+'/3':t('mate',p.depth-trial.partial.length)
      body=answer?
        '<p>'+t('myMoves')+' · '+answer.map(x=>x.slice(0,2)+'–'+x.slice(2)).join(' · ')+'</p><b>'+t('target')+'</b>'+variation(p)+
        (isOpen?'<p class="coach">'+t('book'+trial.id)+'</p>':'')+
        (isOpen?btn('opening-'+trial.id,t('retry'),'primary'):btn('nextLab',(i===7?t('result'):t('nextTask'))+icon('arrow'),'primary')):
        (isOpen&&p.prefix?'<p class="short">'+p.prefix+'</p>':'')+'<p>'+(last?t('reply',last.san):isOpen?t('openText'):t('proof'))+'</p>'+
        '<div class="play-pick">'+(pick?pick.san+' · '+describe(pick):originSquare?t('dest')+' · '+originSquare:t('pick'))+'</div><p class="small">'+t('pickHelp')+'</p>'+
        btn('confirmLine',t('play')+icon('arrow'),'primary',pick?'':'disabled')
      if(isOpen)body+=btn('listOpen',t('another'),'link')
    }
    return '<div class="arena"><div class="badges"><span class="tag tag1">'+label+'</span><span class="difficulty">'+sideName(p)+'</span></div><div class="question"><h3>'+title+'</h3></div><div class="response lesson">'+body+'</div>'+board(view,false)+'</div>'
  }

  function persist() {
    const modelContent={retos:state.history.length,aciertos:state.history.filter(h=>!h.pick).length,
      ayudas:state.history.filter(h=>h.help).length,idioma:state.language}
    if(state.history.length===total){
      const rounds=route(state)
      modelContent.rango=measureElo(rounds,controlRounds(rounds),evidence()).range
    }
    try {
      if(window.openai) {
        window.openai.setWidgetState?.({modelContent,privateContent:JSON.parse(JSON.stringify(state))}).catch(()=>{})
      } else localStorage.setItem(storageKey,JSON.stringify(state))
    } catch {}
  }
  window.addEventListener('openai:set_globals',event=>{
    const s=event.detail?.globals?.widgetState?.privateContent
    if(valid(s)&&JSON.stringify(s)!==JSON.stringify(state)){
      state=JSON.parse(JSON.stringify(s))
      localize()
      originSquare=''
      render()
    }
  })

  function ping(win=false) {
    if(!state.sound) return
    try{
      audio ||= new AudioContext()
      audio.resume().catch(()=>{})
      ;(win?[523,659,784]:[392]).forEach((note,i)=>{
        const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime+.095*i
        osc.frequency.value=note
        gain.gain.setValueAtTime(.055,t)
        gain.gain.exponentialRampToValueAtTime(.0001,t+.23)
        osc.connect(gain).connect(audio.destination)
        osc.start(t); osc.stop(t+.25)
      })
    } catch {}
  }
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches
  function celebrate() {
    if(reduced()||!Element.prototype.animate) return
    const box=el('sparks')
    for(let i=0;i<22;i++){
      const bit=document.createElement('i')
      bit.style.cssText=`left:${5+Math.random()*90}%;background:${['#ffb025','#05b890','#7875fb','#ff805c'][i%4]}`
      box.append(bit)
      const fall=bit.animate([{transform:'translate(0,0)'},{transform:`translate(${Math.random()*110-55}px,310px) rotate(400deg)`,opacity:0}],
        {duration:750+Math.random()*500,easing:'ease-out'})
      fall.onfinish=()=>bit.remove()
    }
  }

  function position(fen) {
    const pieces={}
    fen.split(' ')[0].split('/').forEach((row,r)=>{
      let col=0
      for(const c of row){
        if(+c) col+=Number(c)
        else pieces[files[col++]+(8-r)]=(c===c.toLowerCase()?'b':'w')+c.toLowerCase()
      }
    })
    return pieces
  }
  function board(r,preparing) {
    const {p,answer,options}=r, blind=!!p.cells, hidden=blind&&!preparing&&!answer
    const step=Math.min(state.step,p.line.length)
    const choice=r.free?r.choice:state.choice
    const flipped=r.free&&p.side==='b'
    const selected=answer?(step<0?answer.pick:0):choice
    const move=blind&&!answer?null:answer&&step>=0?p.line[step-1]:p.moves?.[selected]
    const pieces=hidden?{}:position(move?.after||(answer&&step===0?p.fen:r.pre)||p.fen)
    if(r.free&&move&&!move.after){
      pieces[move.to]=pieces[move.from]
      delete pieces[move.from]
    }
    const square=blind&&!preparing&&(!answer||step<0||!p.line.length)?p.cells[selected]:null
    const cells=range(64).map(i=>{
      const y=Math.floor(i/8), x=i%8, s=flipped?files[7-x]+(1+y):files[x]+(8-y), id=pieces[s]
      const label=id?t(id[0]==='w'?'white':'black')+' · '+pieceName(id[1])+' · '+s:s
      const source=p.moves?.some(m=>m.from===s) && !!id && !answer
      const candidate=hidden?p.cells.indexOf(s):p.moves?.findIndex(m=>m.from===originSquare&&m.to===s)
      const selectable=!answer&&!preparing&&(candidate>=0||source)
      const hitSquare=(move?.to===s||square===s)
      const cls='tile '+((x+y)%2?'green ':'')+(s===move?.from||s===originSquare?'from ':'')+(hitSquare?'target ':'')
      const figure=id?`<svg class="piece" aria-hidden="true" viewBox="0 0 40 40"><use href="#wle-${id}"/></svg>`:''
      const marker=!answer&&candidate>=0&&!hidden?'<i class="go"></i>':hidden&&candidate>=0?`<span class="blind-square">${s}</span>`:''
      const coords=`${!x?'<small class="rank">'+s[1]+'</small>':''}${y===7?'<small class="file">'+s[0]+'</small>':''}`
      if(selectable) return btn(candidate>=0?'choose-'+candidate:'origin-'+s,figure+marker+coords,cls,`aria-label="${candidate>=0?t('dest')+' '+s:label}"`)
      return `<div class="${cls}" ${id?'role="img" aria-label="'+label+'"':'aria-hidden="true"'}>${figure+coords}</div>`
    }).join('')
    let controls
    if(answer) {
      if(p.line.length&&step>=0){
        controls=btn('previous',icon('left'),'step',`aria-label="${t('back')}" ${!step?'disabled':''}`)
          +`<span class="move-caption">${move?t(move.color==='w'?'white':'black')+' · '+move.san:t('start')} <small>${step}/${p.line.length}</small></span>`
          +btn('forward',icon('right'),'step',`aria-label="${t('next')}" ${step===p.line.length?'disabled':''}`)
      } else controls=`<strong>${t(step<0?'yourAnswer':'square')} · ${choiceLabel(options[selected])}</strong>`
    } else if(blind) {
      controls=preparing?icon('eye')+t('look'):icon('hide')+t('hidden')
    } else {
      const turn=t(flipped?'turnB':'turnW')
      controls=`<span class="turn"><i class="${flipped?'black':''}"></i>${originSquare?t('dest'):choice===null?turn:t('mine')}</span>`+
        (choice!==null||originSquare?btn('undo',icon('back')+' '+t('undo'),'link'):'')
    }
    return `<div class="play"><div class="rim"><div class="squares${flipped?' flipped':''}" role="group" aria-label="${hidden?t('hidden'):t('board')+' · '+t(flipped?'black':'white')}">${cells}</div></div><div class="board-tools">${controls}</div></div>`
  }
  function animatePiece(move) {
    if(!move||reduced()||!move.to||!Element.prototype.animate) return
    const dx=files.indexOf(move.from[0])-files.indexOf(move.to[0])
    const dy=Number(move.to[1])-Number(move.from[1])
    const piece=root.querySelector('.target .piece')
    if(!piece) return
    const side=piece.parentElement.getBoundingClientRect().width*(piece.closest('.flipped')?-1:1)
    piece.animate([{transform:`translate(${dx*side}px,${dy*side}px)`},{transform:'translate(0,0)'}],{duration:285,easing:'cubic-bezier(.17,.72,.28,1)'})
  }
  function badge(skill,level) {
    return `<div class="badges"><span class="tag tag${skill}">${icon(['bolt','plan','eye'][skill])}${skills[skill]}</span>
      <span class="difficulty">${t('level')} ${level} <span aria-hidden="true">${range(5).map(i=>'<i class="'+(i<level?'filled':'')+'"></i>').join('')}</span></span></div>`
  }
  function task(r,preparing) {
    const {p,options,order}=r
    if(preparing) return `<div class="question"><h3>${p.prepare}</h3></div>
      <div class="response memorize"><div class="memory-art">${icon('eye')}</div>
      <p>${t('memory')}</p>
      ${btn('hide',t('hide')+' '+icon('arrow'),'primary')}</div>`
    const choices=order.map((j,k)=>{
      const m=options[j], selected=state.choice===j
      return btn('choose-'+j,`<span class="letter">${'ABCD'[k]}</span><span class="option-name"><b>${choiceLabel(m,true)}</b>${p.cells?'':'<span>'+describe(m)+'</span>'}</span>${selected?icon('check'):''}`,'choice',`aria-pressed="${selected}"`)
    }).join('')
    return `<div class="question"><h3>${p.question}</h3></div>
      <div class="response">
        <div class="choices${p.cells?' coordinates':''}">${choices}</div>
        ${state.hint?'<p class="tip">'+icon('bulb')+'<span>'+p.hint+'</span></p>':''}
        <div class="tasks">
          ${state.hint?'':btn('hint',icon('bulb')+' '+t('hint'),'secondary')}
          ${btn('check',t('check')+' '+icon('check'),'primary',state.choice===null?'disabled':'')}
        </div>
        ${p.cells?btn('peek',icon('eye')+' '+t('peek'),'link peek'):''}
      </div>`
  }
  function coach({skill,p,i,hit}) {
    if(skill===0) return hit&&p.line.at(-1)?.san.endsWith('#')?list('jokes')[0]:t('calculate')
    return list(i%2?'tips':'jokes')[skill]
  }
  function feedback(r) {
    const {p,hit,answer,options,i}=r
    const review=state.review!==null
    const feedbackTitle=t(hit?'success':'explain')
    const progress=i>=12&&!review?skills[r.skill]+' · '+t('complete'):
      (hit&&p.level<5?t('up')+' · ':'')+t('level')+' '+Math.min(5,p.level+Number(hit))
    const correct=options[0], user=options[answer.pick]
    const solution=choiceLabel(correct)+(p.cells?'':' · '+describe(correct))
    return `<div class="question"><h3 class="${hit?'good':''}">${hit?star:''}${review?t('task')+' '+(i+1):feedbackTitle}</h3></div>
      <div class="response solution">
        <p class="short">${p.question}</p>
        ${hit?'':btn('mine',t('yourAnswer')+' · '+choiceLabel(user),'example',`aria-pressed="${state.step===-1}"`)}
        ${btn('solution',icon('check')+solution,'example correct',`aria-pressed="${state.step>=0}"`)}
        <p>${p.why}</p>
        ${review?'':'<p class="coach">'+coach(r)+'</p>'}
        ${p.line.length>1?variation(p):''}
        ${review?`<div class="tasks">${btn('prevReview',icon('left'),'step','aria-label="'+t('prevTask')+'" '+(i===0?'disabled':''))}${btn('result',t('result'),'primary')}${btn('nextReview',icon('right'),'step','aria-label="'+t('nextTask')+'" '+(i===total-1?'disabled':''))}</div>`:
          `<div class="level-note">${progress}${answer.help?' · '+t('assisted'):r.repeated?' · '+t('repeat'):''}</div>
          ${answer.help||r.repeated?'<p class="counted">'+t('excluded')+'</p>':''}
          ${btn('next',t(i===total-1?'result':'nextTask')+icon('arrow'),'primary')}`}
      </div>`
  }

  function summary(rounds) {
    const scores=skills.map((name,j)=>{
      const group=rounds.filter(r=>r.skill===j)
      return {name,j,group,points:group.filter(r=>r.hit).length,
        solo:group.filter(r=>r.hit&&!r.answer.help).length}
    })
    const weakest=scores.reduce((a,b)=>a.solo<=b.solo?a:b)
    const helps=rounds.filter(r=>r.answer.help).length
    const firstMiss=rounds.find(r=>!r.hit)
    return `<div class="results">
      <div class="score">${checkResult(rounds)}</div>
      <div class="report"><h3>${t('profile')}</h3>
      ${scores.map(({j,name,points,group})=>`<div class="skillrow"><span class="skill-name">${icon(['bolt','plan','eye'][j])}${name}</span>
        <span class="dots">${group.map(r=>`<i class="${r.hit?'won':''}">${r.hit?'✓':'·'}</i>`).join('')}</span><b>${points}/5</b></div>`).join('')}
        <p class="small">${helps?t('helpCount')+' · '+helps:t('noHints')}</p>
        <p><b>${t('practice')} · ${weakest.name}</b><br>${weakest.solo===5?t('calculate'):list('tips')[weakest.j]}</p>
        ${checkOffer()}
        <div class="extra-box"><p>${t('labNote')}</p>${btn('mode-lab',t('lab')+' · 8 '+icon('arrow'),'secondary')}</div>
        <div class="tasks">${btn('review-'+(firstMiss?.i??0),t('review'),'secondary')}${btn('new',icon('again')+' '+t('again'),'secondary')}</div>
      </div></div>`
  }
  function guide() {
    return '<div class="guide"><h3>'+t('how')+'</h3><p>'+t('instructions')+'</p><p>'+t('memory')+'</p><p>'+t('offerInfo')+'</p><p>'+t('labNote')+'</p><p>'+t('openText')+'</p><p>'+
      skills.map((x,i)=>x+' '+[50,40,10][i]+'%').join(' · ')+'. '+t('limit')+'</p>'+
      '<p class="small">'+t('credits')+' · Lichess (CC0). ♞ Cburnett, Rfc1394, shaack, WeLearn (CC BY-SA 3.0).</p>'+
      btn('info',t('back')+icon('arrow'),'primary')+'</div>'
  }
  function current(rounds) {
    return rounds[state.review??(state.history.length-(state.judged?1:0))]
  }
  function render() {
    el('modes').setAttribute('aria-label',t('mode'))
    el('modes').innerHTML=['test','lab','openings'].map((key,i)=>btn('mode-'+key,
      icon(['bolt','plan','again'][i])+t(key)+(i<2?'<small>'+(i?8:15)+'</small>':''),'mode','aria-pressed="'+(state.mode===key)+'"')).join('')
    const rounds=route(state),active=controlsActive()
    if(state.mode!=='test'){
      el('content').innerHTML=renderLesson()
    }else{
      const r=active&&pool?currentControl(rounds):current(rounds)
      const progress=active?controlRounds(rounds).filter(r=>r.answer).map(r=>r.hit):state.history.map(h=>h.pick===0)
      const n=active?6:total,count=progress.length
      const label=active?t('free'):t('task')
      const dots=range(n).map(i=>'<i class="'+(i<count?(progress[i]?'won':'tried'):i===count?'here':'')+'"></i>').join('')
      const wins=progress.filter(Boolean).length
      el('top').innerHTML=`<span class="${active?'free-status':''}">${label} ${(r?.i??n-1)+1}<span class="muted"> / ${n}</span></span>
        <div class="meter" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${count}">${dots}</div>
        <span class="stars" aria-label="${wins} ${t('stars')}">${star}${wins}</span>`
      const preparing=r?.p.cells&&!r.answer&&(!state.seen||state.peek)
      el('content').innerHTML=!r?summary(rounds):active?controlScreen(r):
        `<div class="arena">${badge(r.skill,r.p.level)}${r.answer?feedback(r):task(r,preparing)}${board(r,preparing)}</div>`
    }
    if(info) el('content').innerHTML=guide()
    el('foot').innerHTML=btn('info',icon('info')+t(info?'back':'how'),'link')+
      btn('sound',icon(state.sound?'sound':'mute'),'link',`aria-label="${t(state.sound?'mute':'sound')}" aria-pressed="${state.sound}"`)
    sendHeight()
  }

  root.addEventListener('click',e=>{
    const control=e.target.closest('button[data-do]')
    if(!control||control.disabled) return
    const act=control.dataset.do
    const rounds=route(state), r=controlsActive()&&pool?currentControl(rounds):current(rounds), p=r?.p
    const index=Number(act.split('-')[1])
    let text='', move=null, scroll=false, fireworks=false, nextFocus=act
    if(act.startsWith('mode-')){
      enterMode(act.substring(5))
      scroll=true
    } else if(act==='info'){
      info=!info
      scroll=true
    } else if(act==='sound'){
      state.sound=!state.sound
      ping()
    } else if(state.mode!=='test'){
      const action=lessonAction(act)
      if(!action)return
      ;({text='',move=null,scroll=false,fireworks=false}=action)
    } else if(act==='new'&&!r) {
      const lastFree=controlRounds(rounds).map(x=>x.p.id)
      state={...fresh(false),language:state.language,sound:state.sound,recentMates:proofs().map(x=>x.p.id),
        avoid:rounds.map(x=>x.p.fen),avoidFree:lastFree.length?lastFree:state.avoidFree}
      scroll=true
    } else if(act==='startFree'||act==='retryFree'||act==='reviewFree'){
      if(state.history.length!==15||state.judged) return
      state.free ||= {answers:[],partial:[],active:true,review:null,judged:false,choice:null}
      state.free.active=true
      if(act==='reviewFree'||state.free.answers.length===6){
        state.free.review=0
        state.step=1
      }
      scroll=true
      if(!pool) prepareChecks()
    } else if(act==='leaveFree'&&state.free) {
      state.free.active=false
      state.free.review=null
      scroll=true
    } else if(controlsActive()&&pool){
      const f=state.free
      if(act==='nextFree'&&f.judged){
        f.judged=false
        if(f.answers.length===6) f.active=false
        state.step=0
        scroll=true
      }else if(act==='freeBack'||act==='freeForward'){
        f.review+=act==='freeBack'?-1:1
        state.step=1
        scroll=true
      }else if(r.answer){
        if(act==='mine') state.step=-1
        else if(act==='solution') state.step=2*f.answers[r.i].length-1
        else if(act==='previous') state.step--
        else if(act==='forward') state.step++
        else if(act.startsWith('play-')) state.step=index
        else return
        move=state.step<0?p.moves[r.answer.pick]:p.line[state.step-1]
        text=move?.san||t('start')
      }else if(act.startsWith('origin-')){
        f.choice=null
        originSquare=originSquare===act.slice(-2)?'':act.slice(-2)
        text=originSquare?t('dest')+' · '+originSquare:t('start')
      }else if(act.startsWith('choose-')){
        move=p.moves[index]
        f.choice=move.uci
        text=describe(move)
        ping()
      }else if(act==='undo'){
        f.choice=null
        text=t('start')
      }else if(act==='commitFree'&&r.choice!==null){
        const j=f.partial.length
        const hit=isEloMove(p,j,f.choice)
        f.partial.push(f.choice)
        f.choice=null
        if(hit&&f.partial.length<p.legal.length){
          move=p.line[2*j+1]
          text=t('reply',move.san)
          ping()
        }else{
          f.answers.push(f.partial)
          f.partial=[]
          f.judged=true
          state.step=2*j+1
          text=t(hit?'lineDone':'review')
          fireworks=hit
          ping(hit)
        }
        scroll=true
      }else return
    } else if(act==='result'||act.startsWith('review-')||act.endsWith('Review')){
      if(state.history.length!==total||state.judged) return
      state.review=act==='result'?null:act==='prevReview'?state.review-1:act==='nextReview'?state.review+1:index
      state.step=1
      scroll=true
    } else if(!r) return
    else if(act==='next'&&state.judged) {
      Object.assign(state,{choice:null,judged:false,hint:false,seen:false,peek:false,step:0})
      scroll=true
      fireworks=state.history.length===total
    } else if(r.answer){
      if(act==='mine') state.step=-1
      else if(act==='solution') state.step=1
      else if(act==='previous') state.step--
      else if(act==='forward') state.step++
      else if(act.startsWith('play-')) state.step=index
      else return
      move=state.step<0?p.moves?.[r.answer.pick]:p.line[state.step-1]
      text=move?.san||(p.cells&&state.step<0?p.cells[r.answer.pick]:t('start'))
    } else if(act==='hide') {
      state.seen=true
      state.peek=false
      scroll=true
    } else if(act==='peek') {
      state.peek=true
      state.peeked=true
      state.choice=null
      scroll=true
    } else if(act==='hint') {
      state.hint=true
      text=p.hint
      nextFocus=state.choice===null?'choose-'+r.order[0]:'check'
    } else if(act.startsWith('origin-')){
      state.choice=null
      const s=act.slice(-2)
      originSquare=originSquare===s?'':s
      text=originSquare?t('dest')+' · '+s:t('start')
    } else if(act==='undo') {
      state.choice=null
      text=t('start')
    } else if(act.startsWith('choose-')){
      state.choice=index
      move=p.moves?.[index]
      text=move?describe(move):p.cells[index]
      ping()
    } else if(act==='check'&&state.choice!==null){
      const hit=state.choice===0
      state.history.push({pick:state.choice,help:state.hint||!!state.peeked})
      state.judged=true
      state.step=p.line.length?1:0
      state.peeked=false
      move=p.line[0]
      fireworks=hit
      text=t(hit?'success':'explain')+' '+p.why
      ping(hit)
      scroll=true
    } else return
    if(!act.startsWith('origin-')) originSquare=''
    render()
    if(move && !scroll&&!info){
      const rim=root.querySelector('.rim')
      if(webFrame) message('welearn-elo-preview',{offset:rim.getBoundingClientRect().top})
      else if(!window.openai && rim.getBoundingClientRect().top<0) rim.scrollIntoView({block:'start'})
    }
    if(move) animatePiece(move)
    if(fireworks) celebrate()
    if(scroll){
      message('welearn-elo-step')
      if(!webFrame&&!window.openai&&root.getBoundingClientRect().top<0) root.scrollIntoView({block:'start'})
      text ||= el('content').querySelector('h3')?.textContent||''
    }
    if(text) el('live').textContent=text
    if(e.detail===0){
      const at=action=>root.querySelector('[data-do="'+action+'"]:not(:disabled)')
      const target=scroll?null:at(nextFocus)
      const fallback=el('content').querySelector('.response button:not(:disabled),.report button,.guide button')
      ;(target||fallback)?.focus({preventScroll:true})
    }
    persist()
  })
  if(state.free) prepareChecks()
  else render()
}
