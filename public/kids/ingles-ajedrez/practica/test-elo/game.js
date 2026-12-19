// Misión Elo · WeLearn. La posición se reconstruye desde el inicio en cada ensayo.
function startElo(originalBank, controls) {
  'use strict'
  const root = document.getElementById('wl-elo')
  const motion = window.WeLearnMotion
  let boardMove = null
  const el = id => root.querySelector('#elo-' + id)
  const storageKey = 'wl.misionElo.v5'
  const {languages,terms,content} = eloLanguages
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
    plan:'M4 3h4v4h3V3h3v4h3V3h3v7l-3 2 1 6H6l1-6-3-2ZM5 18h14v4H5zM7 12h10',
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
    version:5, mode:'test', avoid:[], seed:Math.floor(Math.random()*2147483646)+1, first, language:'en', sound:false,
    history:[], choice:null, partial:[], hint:false, seen:false, peek:false, peeked:false, judged:false, review:null, step:0
  })
  const book = mode => mode==='gambits'||mode==='openings'
  const books = {
    openings:['italian','caro','french','dragon'].map(id=>eloRepertoire.openings.find(x=>x.id===id))
      .concat(eloRepertoire.openings.filter(x=>!['italian','caro','french','dragon'].includes(x.id))),
    gambits:eloRepertoire.gambits,
  }
  function valid(s) {
    const move=x=>typeof x==='string' && /^[a-h][1-8][a-h][1-8]$/.test(x)
    const moves=xs=>Array.isArray(xs) && xs.length<=5 && xs.every(move)
    const inRange=(x,n)=>Number.isInteger(x)&&x>=0&&x<n
    if(!s || s.version!==5 || !languages.includes(s.language) || !Number.isSafeInteger(s.seed) || s.seed<1 ||
       !Array.isArray(s.avoid) || s.avoid.length>40 || !Array.isArray(s.history) || s.history.length>40 ||
       !['test','lab','openings','gambits'].includes(s.mode) || !moves(s.partial) ||
       ![s.step,...Object.values(s.views||{})].every(x=>Number.isInteger(x)&&x>=-1&&x<=12))return false
    if(s.idea && (!inRange(s.idea.id,eloGambitIdeas.length) ||
      (s.idea.choice!==null&&!inRange(s.idea.choice,4))))return false
    const l=s.lab
    if(s.mode==='lab'&&!l)return false
    if(l&&(!Array.isArray(l.picks)||l.picks.length>5||!l.picks.every((x,i)=>inRange(x,i<3?10:3))||
      !Array.isArray(l.lines)||l.lines.length>3||!l.lines.every(a=>moves(a)&&a.length)||
      !moves(l.partial)||!inRange(l.start-1,3)||l.lines.length&&l.picks.length<5||
      l.judged&&!l.picks.length||!(l.choice===null||move(l.choice)||inRange(l.choice,10))))return false
    for(const mode of Object.keys(books)){
      const o=s[mode]
      if(o&&(!inRange(o.id,books[mode].length)||!moves(o.partial)||o.partial.length>=books[mode][o.id].legal.length||
        (o.answer&&!moves(o.answer))||(o.choice!==null&&!move(o.choice))))return false
    }
    if(s.recentMates&&(!Array.isArray(s.recentMates)||s.recentMates.length>3))return false
    if(!s.history.every(a=>a && typeof a.help==='boolean' && (a.moves?moves(a.moves):inRange(a.pick,10)||a.pick===-1)))return false
    const {rows,goal}=eloJourney(s,originalBank,controls)
    if(s.history.length>goal || (s.judged&&!s.history.length) ||
      (s.review!==null && (s.history.length!==goal || s.judged || !inRange(s.review,goal))))return false
    const legal=(p,line)=>line.every((m,i)=>p.legal[i]?.includes(m) && (i===line.length-1 || isEloMove(p,i,m)))
    if(!rows.every(({p,options,answer})=>!answer || (options?!answer.moves && answer.pick<options.length:
      moves(answer.moves) && legal(p,answer.moves))))return false
    const active=rows[s.history.length]
    if(!active||s.judged)return true
    if(active.options) return !s.partial.length && (s.choice===null || inRange(s.choice,active.options.length))
    return s.partial.length<active.p.legal.length && s.partial.every((m,j)=>isEloMove(active.p,j,m)) &&
      (s.choice===null || active.p.legal[s.partial.length].includes(s.choice))
  }
  let state=fresh(true)
  try {
    // v4 used the same bank and route. Recover decisions, never import a
    // precomputed score, and leave the old snapshot untouched.
    let saved=window.openai?window.openai.widgetState?.privateContent:
      JSON.parse(localStorage.getItem(storageKey) || localStorage.getItem('wl.misionElo.v4'))
    if(saved?.version===4) saved={...saved,version:5}
    if(valid(saved)) state=JSON.parse(JSON.stringify(saved))
    else if(!window.openai){
      // An old fifteen-question attempt has a different scoring protocol.
      // Keep its snapshot intact and carry across only display preferences.
      const old=JSON.parse(localStorage.getItem('wl.misionElo.v3'))
      if(languages.includes(old?.language)) state.language=old.language
      state.sound=old?.sound===true
    }
  } catch {}
  const route=()=>eloJourney(state,bank,controls)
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

  const motifName=key=>{
    const first=['fork','discoveredAttack','pin','skewer','doubleCheck','mateIn1','deflection','interference','attraction','promotion']
    const more=['intermezzo','endgame','sacrifice','clearance']
    return key.startsWith('mateIn')?t('mate',key.slice(-1)):list('motifs')[first.indexOf(key)]||list('more')[more.indexOf(key)]
  }
  const sideName=p=>t(p.side==='b'?'black':'white')
  // A verified alternative mate can have a different landing square or piece.
  // Keep the player's actual finish when rendering the board and move list.
  function playedLine(p, moves) {
    const uci=moves?.at(-1), expected=p.line.at(-1)
    if (!uci || !p.mates?.includes(uci) || !eloLineHit(p,moves) || uci===expected.from+expected.to) return p
    const before=p.line.at(-2)?.after || p.fen, pieces=position(before)
    const from=uci.slice(0,2), to=uci.slice(2), id=pieces[from]
    const last={from,to,before,color:id[0],piece:id[1],captured:pieces[to]?.[1],san:from+'–'+to+'#'}
    return {...p,line:[...p.line.slice(0,-1),last]}
  }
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
  const correctLine=eloLineHit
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
  const opening=()=>book(state.mode)
  const currentTrial=()=>opening()?state[state.mode]:state.lab
  function labCount() {return state.lab.picks.length+state.lab.lines.length}
  function labIndex() {return labCount()-Number(!!state.lab.judged)}
  function lesson() {
    if(opening()) return books[state.mode][currentTrial()?.id]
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
    if(state.mode==='gambits'){
      if(act==='studyIdeas'||act==='studyLines'){
        state.studyIdeas=act==='studyIdeas'
        return {}
      }
      if(act.startsWith('idea-')){
        state.idea={id:idx,choice:null,judged:false}
        state.step=0
        return {scroll:true}
      }
      if(state.idea){
        if(act==='listOpen'){state.idea=null;return {scroll:true}}
        if(act.startsWith('tag-')){state.idea.choice=idx;return {}}
        if(act==='check' && state.idea.choice!==null){
          state.idea.judged=true
          const hit=state.idea.choice===0
          ping(hit)
          return {scroll:true,fireworks:hit}
        }
        return null
      }
    }
    if(act.startsWith('opening-')){
      state[state.mode]={id:idx,partial:[],choice:null}
      state.step=0
      return {scroll:true}
    }
    if(act==='listOpen'){state[state.mode]=null; return {scroll:true}}
    if(act==='resetLab'){
      state.recentMates=proofs().map(x=>x.p.id)
      state.lab=null; enterMode('lab'); state.step=0; return {scroll:true}
    }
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
  function bookList(){
    const gambits=state.mode==='gambits'
    const ideas=gambits && state.studyIdeas
    const catalog=ideas?eloGambitIdeas:books[state.mode]
    const tabs=gambits?'<div class="study-switch">'+
      btn('studyLines',t('myMoves')+' · '+books.gambits.length,'mode','aria-pressed="'+!ideas+'"')+
      btn('studyIdeas',t('idea')+' · '+eloGambitIdeas.length,'mode','aria-pressed="'+!!ideas+'"')+'</div>':''
    return '<div class="guide book"><h3>'+t(state.mode)+'</h3><p>'+t('bookGuide')+'</p>'+tabs+
      catalog.map((x,i)=>btn((ideas?'idea-':'opening-')+i,'<span><b>'+x.name[state.language]+'</b><small>'+sideName(x)+' · '+t('level')+' '+x.level+'</small></span>'+icon('arrow'),'secondary')).join('')+'</div>'
  }
  function studyIdea(){
    const {id,choice,judged}=state.idea, p=eloGambitIdeas[id]
    const order=[0,1,2,3]
    let seed=state.seed+id
    for(let i=3;i>0;i--){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0
      const j=Math.floor(seed/4294967296*(i+1))
      ;[order[i],order[j]]=[order[j],order[i]]
    }
    const r={kind:'idea',group:'gambits',p,order,fen:p.fen,options:order,key:0,hit:choice===0,answer:judged?{pick:choice}:null}
    const label='<div class="badges"><span class="tag tag2">'+p.name[state.language]+'</span><span class="difficulty">'+t('idea')+'</span></div>'
    const task=judged?feedback(r,null,null,true):tagTask(r,choice,true)
    return '<div class="arena">'+label+task+board(diagram(r),false)+'</div>'
  }
  function renderLesson(){
    const lab=state.lab, trial=currentTrial(), p=lesson(), isOpen=opening()
    const progress=isOpen?[]:lessonTotal()
    const points=progress.filter(Boolean).length
    el('top').innerHTML=isOpen?'<span>'+t(state.mode)+'</span>':
      '<span>'+t('lab')+' '+Math.min(8,labIndex()+1)+' / 8</span><div class="meter" role="progressbar" aria-label="'+t('lab')+'" aria-valuemin="0" aria-valuemax="8" aria-valuenow="'+progress.length+'">'+range(8).map(i=>'<i class="'+(i<progress.length?(progress[i]?'won':'tried'):i===progress.length?'here':'')+'"></i>').join('')+'</div><span class="stars">'+star+points+'</span>'
    if(state.mode==='gambits'&&state.idea) return studyIdea()
    if(!p&&isOpen) return bookList()
    if(!p) return '<div class="results"><div class="score">'+star+'<h3>'+t('finish')+'</h3><strong>'+points+'/8</strong><p>'+t('labNote')+'</p></div><div class="report"><h3>'+t('profile')+'</h3>'+
      [[t('pattern'),0,3],[t('judge'),3,5],[t('focus'),5,8]].map(([name,start,end])=>'<p>'+name+' · <b>'+progress.slice(start,end).filter(Boolean).length+'/'+(end-start)+'</b></p>').join('')+
      '<p>'+proofs().map(x=>t('mate',x.p.depth)+(x.hit?' ✓':' ×')).join(' · ')+'</p>'+
      btn('mode-test',t('test')+' · '+state.history.length+'/'+route().goal+' '+icon('arrow'),'primary')+
      btn('resetLab',t('again'),'secondary')+'</div></div>'
    const i=isOpen?null:labIndex(), diagram=!isOpen&&i<5
    const label=isOpen?p.name[state.language]:i<3?t('pattern'):diagram?t('judge'):t('focus')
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
      view={free:true,masked:!trial.judged,choice:null,p:{...p,line:trial.judged?p.line:p.line.slice(0,1)},options:[],answer:{pick:0}}
      body=trial.judged?
        (hit?'':'<p>'+t('yourAnswer')+' · '+labels[trial.choice]+'</p>')+'<b class="right-answer">✓ '+labels[p.key]+'</b><p>'+t('why'+i)+'</p>'+variation(p)+btn('nextLab',t('nextTask')+icon('arrow'),'primary'):
        '<div class="diagram-actions">'+[0,1].map(j=>btn('play-'+j,t(j?'after':'before')+(j?' '+move:''),'notation','aria-pressed="'+(state.step===j)+'"')).join('')+'</div>'+
        '<div class="choices '+(i<3?'pattern-grid':'')+'">'+order.map(j=>btn('tag-'+j,labels[j],'choice','aria-pressed="'+(trial.choice===j)+'"')).join('')+'</div>'+
        btn('mark',t('check')+icon('check'),'primary',trial.choice===null?'disabled':'')
    }else{
      const answer=isOpen?trial.answer:trial.lines[i-5]
      const hit=correctLine(p,answer)
      view=skillLine(playedLine(p,answer),{...trial,answer})
      const pick=view.options[view.choice], last=p.line[2*trial.partial.length-1]
      title=answer?(hit?t('lineDone'):isOpen?t('target'):t('explain')):isOpen?t('myMoves')+' · '+(trial.partial.length+1)+'/'+p.legal.length:t('mate',p.depth-trial.partial.length)
      body=answer?
        '<p>'+t('myMoves')+' · '+answer.map(x=>x.slice(0,2)+'–'+x.slice(2)).join(' · ')+'</p><b>'+t('target')+'</b>'+variation(view.p)+
        (state.mode==='openings'&&trial.id<4?'<p class="coach">'+t('book'+trial.id)+'</p>':'')+
        (isOpen?btn('opening-'+trial.id,t('retry'),'primary'):btn('nextLab',(i===7?t('result'):t('nextTask'))+icon('arrow'),'primary')):
        (isOpen&&p.prefix?'<p class="short">'+p.prefix+'</p>':'')+'<p>'+(last?t('reply',last.san):isOpen?t('bookLine'):t('proof'))+'</p>'+
        '<div class="play-pick">'+(pick?choiceLabel(pick,true)+' · '+describe(pick):originSquare?t('dest')+' · '+originSquare:t('pick'))+'</div><p class="small">'+t('pickHelp')+'</p>'+
        btn('confirmLine',t('play')+icon('arrow'),'primary',pick?'':'disabled')
      if(isOpen)body+=btn('listOpen',t(state.mode),'link')
    }
    return '<div class="arena"><div class="badges"><span class="tag tag1">'+label+'</span><span class="difficulty">'+sideName(p)+'</span></div><div class="question"><h3>'+title+'</h3></div><div class="response lesson">'+body+'</div>'+board(view,false)+'</div>'
  }

  function persist() {
    try {
      if(window.openai) {
        const {rows,goal}=route()
        const modelContent={retos:state.history.length,aciertos:rows.filter(r=>r.hit).length,
          ayudas:state.history.filter(h=>h.help).length,idioma:state.language}
        if(state.history.length===goal) modelContent.rango=eloEstimate(rows).range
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

  // These annotations describe the specific ply in the four-option bank.
  // They never affect the answer key, move preview or rating calculation.
  const tacticSteps = {
    '00itj':['fork'], '01GXf':['fork'], '01GQI':['fork'], '002IE':['fork'],
    '04PCA':['deflection'], '01Qwv':['deflection'], '012QY':['discoveredAttack'],
    '03by5':['attraction'], '00ZeT':['pin'], '01e5j':['sacrifice'],
    '00pER':['sacrifice'], '03Pon':['pin','fork'], '01dGR':['clearance'],
    '006wz':['attraction','fork'], '04Z1o':['attraction'], '02vPz':['deflection','sacrifice'],
    '02I6H':['sacrifice'], '00v6q':['fork','fork'], '04QBi':['sacrifice'], '01dcK':['interference']
  }
  const exampleTactics = ['fork','discoveredAttack','pin',null,'sacrifice']
  // control.json starts just after the opponent's capture. Retain the
  // preceding board from data/intermezzo.json to verify the delayed recapture.
  const priorCaptures = {
    '06Qtv':{from:'d1',to:'d5',before:'r1bqk1nr/ppp2p1p/6p1/3pb3/8/2N1PP2/PPP3PP/R2QKBNR'},
    '04H0e':{from:'c5',to:'d4',before:'4r1k1/pp2qppp/2p5/2bN3P/3Q2n1/1P2P3/1P1K2P1/R3R3'},
    '052st':{from:'g5',to:'h7',before:'5rk1/2r1q2p/b5pQ/3pPpN1/2p2n2/P6R/P4KP1/1B5R'},
    '009XT':{from:'h4',to:'g6',before:'rn1qk2r/pp3ppp/3bp1b1/3p4/3Pn2N/3BB3/PPP2PPP/RN1Q1RK1'},
    '04hRG':{from:'c4',to:'b2',before:'2r3k1/2r2p2/p3pp1p/1p1p4/2n5/P1R4P/1P3KP1/1B1NR3'},
    '00Pgk':{from:'d3',to:'f5',before:'r2q1rk1/pbp1bp2/1p2pn1Q/5nN1/8/P1NB4/1PP3PP/R4RK1'}
  }
  function tacticContext(p,i,kind) {
    const ply=j=>p.line[j] && {...p.line[j],before:p.line[j-1]?.after||p.fen}
    return {kind,...ply(i),previous:ply(i-1) || priorCaptures[p.id],
      following:ply(i+1),continuation:ply(i+2)}
  }
  // In a long variation the last capture can be several moves after the
  // tactic. Let the player jump straight to the annotated ply from its name.
  function motifControl(p) {
    const label=motifName(p.theme)
    const at=p.line.findIndex((m,i)=>i%2===0 && !m.san.endsWith('#') &&
      window.WeLearnTactics?.geometry?.(tacticContext(p,i,p.theme)))
    return at<0?'<p class="coach">'+label+'</p>':
      btn('motif-'+(at+1),icon('again')+label+' · '+p.line[at].san,'coach')
  }
  function explainTactic(row,delay) {
    const board=root.querySelector('.squares')
    const i=state.step-1
    // Only show a relation on the player's solution ply, never on the
    // opponent's reply, the user's wrong move, or a hidden memory board.
    if(!board || !window.WeLearnTactics || i<0 || i%2 || opening()) return
    const lab=state.mode==='lab'
    const p=lab?lesson():row?.p
    if(!p || p.cells || !p.line?.[i]?.after || p.line[i].san.endsWith('#')) return
    const kind=lab?exampleTactics[labIndex()]:
      row.kind==='tactic'?tacticSteps[p.id]?.[i/2]:
      row.kind==='free'?p.theme:exampleTactics[row.index]
    if(!kind || kind.startsWith('mate') || kind==='endgame') return
    window.WeLearnTactics.show(board,{...tacticContext(p,i,kind),flipped:board.classList.contains('flipped'),delay})
  }
  function victoryDance() {
    const question=root.querySelector('.arena .question')
    if(!question || !window.WeLearnDance) return
    const host=document.createElement('div')
    host.className='elo-dancer'
    host.setAttribute('aria-hidden','true')
    question.append(host)
    const count=state.mode==='lab'?labCount():state.history.length
    const piece=boardMove?.piece
    window.WeLearnDance.play(host,['n','b','q'].includes(piece)?piece:'nbq'[(count+2)%3])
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
    boardMove=hidden?null:move
    const pieces=hidden?{}:position(move?.after||move?.before||(answer&&step===0?p.fen:r.pre)||p.fen)
    if(r.free&&move&&!move.after){
      // Empty diagonal pawn destinations in the legal bank are en passant.
      if(move.piece==='p'&&move.from[0]!==move.to[0]&&!pieces[move.to]) delete pieces[move.to[0]+move.from[1]]
      pieces[move.to]=pieces[move.from]
      delete pieces[move.from]
      if(move.piece==='k'&&Math.abs(files.indexOf(move.to[0])-files.indexOf(move.from[0]))===2){
        const short=move.to[0]==='g', rook=(short?'h':'a')+move.to[1]
        pieces[(short?'f':'d')+move.to[1]]=pieces[rook]
        delete pieces[rook]
      }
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
      if(selectable) return btn(candidate>=0?'choose-'+candidate:'origin-'+s,figure+marker+coords,cls,`data-square="${s}" aria-label="${candidate>=0?t('dest')+' '+s:label}"`)
      return `<div class="${cls}" data-square="${s}" ${id?'role="img" aria-label="'+label+'"':'aria-hidden="true"'}>${figure+coords}</div>`
    }).join('')
    let controls
    if(r.diagram) controls='<strong>'+sideName(p)+'</strong>'
    else if(answer) {
      if(p.line.length&&step>=0){
        controls=btn('previous',icon('left'),'step',`aria-label="${t('back')}" ${!step?'disabled':''}`)
          +`<span class="move-caption">${move?t(move.color==='w'?'white':'black')+' · '+choiceLabel(move,r.masked):t('start')} <small>${step}/${p.line.length}</small></span>`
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
  function animatePiece(move, mate, reverse, landed, raised) {
    const board=root.querySelector('.squares')
    if (!board || !move?.to || !motion) return
    const at=s=>board.querySelector('[data-square="'+s+'"] .piece')
    const target=at(reverse?move.from:move.to)
    if (!target) return
    const side=board.clientWidth/8*(board.classList.contains('flipped')?-1:1)*(reverse?-1:1)
    const dx=files.indexOf(move.from[0])-files.indexOf(move.to[0])
    const dy=Number(move.to[1])-Number(move.from[1])
    const short=move.to[0]==='g'
    const rook=move.piece==='k'&&Math.abs(dx)===2&&at((reverse?(short?'h':'a'):(short?'f':'d'))+move.to[1])
    motion.move({board,frame:board.parentElement,target,pieces:board.querySelectorAll('.piece'),
      dx:landed?0:dx*side,dy:landed?0:dy*side,mate,raised,rook:!landed&&rook,rookDx:(short?2:-3)*side})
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
  const trialView=r=> {
    const {p,answer}=r
    const j=answer?Math.max(0,answer.moves.length-1):state.partial.length
    const pre=j?p.line[j*2-1].after:p.fen
    const view=skillLine(p,{partial:Array(j),choice:state.choice})
    if(answer) {
      view.pre=pre
      view.p=playedLine({...view.p,fen:p.fen},answer.moves)
      view.answer={pick:view.options.findIndex(m=>m.uci===answer.moves.at(-1))}
    }
    return view
  }
  const groupTitle=r=>r.group?t(r.group):eloProof(r)?t('focus'):r.skill!==undefined?skills[r.skill]:t(r.kind)
  const labelType=r=>r.kind==='idea'?t('idea'):r.kind.endsWith('Name')?t('recognition'):t('myMoves')
  const question=r=>{
    const {kind,p}=r
    if(r.skill!==undefined && !eloProof(r))return p.question
    if(kind==='idea') return p.text[state.language][0]
    if(kind==='pattern'||kind==='judge')return t(kind==='pattern'?'what':'verdict',p.line[0].san.replace(/[+#]/g,''))
    if(kind.endsWith('Name'))return t(kind==='openingName'?'whichOpening':'whichGambit')
    if(kind==='mate')return t('mate',p.depth-(r.answer?0:state.partial.length))
    if(kind==='free')return t('best')
    return p.name[state.language]
  }
  const tagLabels=r=>r.kind==='idea'?r.p.text[state.language].slice(1,5):
    r.group?r.options.map(x=>x[state.language]):list(r.kind==='judge'?'grades':'motifs')
  const diagram=r=>{
    const {p,answer}=r
    const fixed=!!r.group
    const line=fixed?[]:answer?p.line:p.line.slice(0,1)
    return {free:true,diagram:fixed,masked:!answer,choice:null,p:{...p,moves:undefined,fen:r.fen,line},options:[],answer:{pick:0}}
  }
  function tagTask(r,choice=state.choice,study=false){
    const labels=tagLabels(r)
    const move=r.p.line?.[0]?.san.replace(/[+#]/g,'')
    const preview=r.group?'<p class="san-line">'+r.p.moves+'</p>':
      '<div class="diagram-actions">'+[0,1].map(j=>btn('play-'+j,t(j?'after':'before')+(j?' '+move:''),'notation','aria-pressed="'+(state.step===j)+'"')).join('')+'</div>'
    return '<div class="question"><h3>'+question(r)+'</h3></div><div class="response lesson">'+preview+
      '<div class="choices '+(labels.length>4?'pattern-grid':'')+'">'+r.order.map(j=>btn('tag-'+j,labels[j],'choice','aria-pressed="'+(choice===j)+'"')).join('')+'</div>'+
      btn('check',t('check')+icon('check'),'primary',choice===null?'disabled':'')+(study?btn('listOpen',t('gambits'),'link'):btn('skip',t('skip'),'link'))+'</div>'
  }
  function lineTask(r,view){
    const {p,group,kind}=r, pick=view.options[view.choice], j=state.partial.length
    const last=p.line[2*j-1]
    return '<div class="question"><h3>'+question(r)+'</h3></div><div class="response lesson">'+
      (group&&p.prefix?'<p class="san-line">'+p.prefix+'</p>':'')+
      '<p>'+(last?t('reply',last.san):kind==='gambitLine'?t('offerPawn'):group?t('bookLine'):t('calculate'))+'</p>'+
      (p.legal.length>1?'<b>'+t('myMoves')+' · '+(j+1)+' / '+p.legal.length+'</b>':'')+
      '<div class="play-pick">'+(pick?choiceLabel(pick,true)+' · '+describe(pick):originSquare?t('dest')+' · '+originSquare:t('pick'))+'</div>'+
      '<p class="small">'+t('pickHelp')+'</p>'+btn('confirmLine',t('play')+icon('arrow'),'primary',pick?'':'disabled')+btn('skip',t('skip'),'link')+'</div>'
  }
  function feedback(r,goal,view,study=false) {
    const {p,hit,answer,options,i}=r
    const review=!study && state.review!==null
    const title=review?t('task')+' '+(i+1):hit?t(options?'success':'lineDone'):t('explain')
    let body='<p class="short">'+question(r)+'</p>'
    if(!options){
      if(answer.moves.length){
        body+='<p>'+t('myMoves')+' · '+answer.moves.map(x=>x.slice(0,2)+'–'+x.slice(2)).join(' · ')+'</p>'
        if(!hit && !answer.skip) body+=btn('mine',t('yourAnswer')+' · '+view.options[view.answer.pick].san,'example','aria-pressed="'+(state.step===-1)+'"')
      }
      const j=answer.skip?answer.moves.length:answer.moves.length-1
      const best=view.p.line[2*j]
      body+=btn('solution',icon('check')+best.san+' · '+describe(best),'example correct','aria-pressed="'+(state.step>=0)+'"')+variation(view.p)
      if(r.group) body+='<p class="small">'+p.moves+'</p>'
      else if(p.theme) body+=motifControl(p)
    }else if(r.skill===undefined){
      const labels=tagLabels(r)
      if(!hit&&answer.pick>=0) body+='<p>'+t('yourAnswer')+' · '+labels[answer.pick]+'</p>'
      body+='<b class="right-answer">✓ '+labels[r.key]+'</b>'
      if(r.group)body+='<p class="san-line">'+p.moves+'</p>'
      if(r.kind==='idea')body+='<p>'+p.name[state.language]+' · '+p.text[state.language][5]+'</p>'
      if(!r.group)body+='<p>'+t('why'+r.index)+'</p>'+variation(p)
    }else{
      const correct=options[0], user=options[answer.pick]
      if(!hit)body+=btn('mine',t('yourAnswer')+' · '+choiceLabel(user),'example','aria-pressed="'+(state.step===-1)+'"')
      body+=btn('solution',icon('check')+choiceLabel(correct)+(p.cells?'':' · '+describe(correct)),'example correct','aria-pressed="'+(state.step>=0)+'"')+
        '<p>'+p.why+'</p>'+(review?'':'<p class="coach">'+coach(r)+'</p>')+(p.line.length>1?variation(p):'')
    }
    if(study) {
      body+=btn('listOpen',t('gambits'),'primary')
    }else if(review){
      body+='<div class="tasks">'+btn('prevReview',icon('left'),'step','aria-label="'+t('prevTask')+'" '+(i===0?'disabled':''))+
        btn('result',t('result'),'primary')+btn('nextReview',icon('right'),'step','aria-label="'+t('nextTask')+'" '+(i===goal-1?'disabled':''))+'</div>'
    }else{
      if(answer.help || r.repeated) body+='<div class="level-note">'+t(answer.help?'assisted':'repeat')+' · '+t('excluded')+'</div>'
      else if(hit && r.skill!==undefined && options && p.level<5) body+='<div class="level-note">'+t('up')+' · '+t('level')+' '+(p.level+1)+'</div>'
      if(r.unlocked)body+='<p class="unlocked">'+star+t('advance',r.unlocked)+'</p>'
      body+=btn('next',t(i===goal-1?'result':'nextTask')+icon('arrow'),'primary')
    }
    return '<div class="question"><h3 class="'+(hit?'good':'')+'">'+(hit?star:'')+title+'</h3></div><div class="response solution">'+body+'</div>'
  }

  function summary(rows) {
    const result=eloEstimate(rows)
    const firstMiss=rows.find(r=>!r.hit)
    const helps=rows.filter(r=>r.answer.help).length
    const profile=[
      ...skills.map((name,i)=>[name,rows.filter(r=>r.skill===i&&!eloProof(r))]),
      [t('focus'),rows.filter(eloProof)],
      [t('pattern'),rows.filter(r=>r.kind==='pattern')],
      [t('judge'),rows.filter(r=>r.kind==='judge')],
      ...['openings','gambits'].map(key=>[t(key),rows.filter(r=>r.group===key)])
    ]
    const weakest=profile.slice(0,4).map(([name,group],i)=>({name,i,rate:group.filter(r=>eloSolo(r)&&r.hit).length/group.length})).reduce((a,b)=>a.rate<=b.rate?a:b)
    const score='<div class="trophy">'+star+'</div><h3>'+t('finish')+'</h3><p>'+t('estimate')+'</p>'+
      (result.range?'<strong>≈ '+result.middle+'</strong><b>'+t('range')+' · '+result.range+'</b>':'<b class="no-number">'+t('none')+'</b>')+
      '<p class="small">'+t(result.reason||'limit')+'</p><p class="small">'+t('counted')+' · <b>'+result.n+'/'+rows.filter(r=>r.skill!==undefined).length+'</b></p>'+
      '<p class="small">'+(helps?t('helpCount')+' · '+helps:t('noHints'))+'</p>'+
      '<p class="next-plan"><b>'+t('practice')+' · '+weakest.name+'</b><br>'+(weakest.i===3?t('calculate'):list('tips')[weakest.i])+'</p>'
    const scores=profile.map(([name,group])=>'<div class="skillrow"><span class="skill-name">'+name+'</span>'+
      '<span class="dots">'+group.map(r=>'<i class="'+(r.hit?'won':'')+'">'+(r.hit?'✓':'·')+'</i>').join('')+'</span><b>'+group.filter(r=>r.hit).length+'/'+group.length+'</b></div>').join('')
    const report=['gambits','openings','focus'].map(key=>'<details class="book-report" '+(key==='gambits'?'open':'')+'><summary>'+t(key)+'</summary>'+
      rows.filter(r=>key==='focus'?eloProof(r):r.group===key).map(r=>btn('review-'+r.i,'<span>'+(r.hit?'✓ ':'× ')+
        (r.group?r.p.name[state.language]:r.p.depth?t('mate',r.p.depth):motifName(r.p.theme))+'<small>'+(r.group?labelType(r):t('task')+' '+(r.i+1))+'</small></span>'+icon('arrow'),'link')).join('')+'</details>').join('')
    return '<div class="results"><div class="score">'+score+'</div><div class="report"><h3>'+t('profile')+'</h3>'+scores+
      '<p class="small">'+t('theory')+'</p><div class="tasks">'+btn('review-'+(firstMiss?.i??0),t('review'),'secondary')+btn('new',icon('again')+t('again'),'primary')+'</div>'+report+'</div></div>'
  }
  function guide() {
    return '<div class="guide"><h3>'+t('how')+'</h3><p>'+t('journey')+'</p><p>'+t('instructions')+'</p><p>'+t('memory')+'</p><p>'+t('pickHelp')+'</p><p>'+t('theory')+'</p><p>'+t('boardEvidence')+'</p><p>'+
      skills.map((x,i)=>x+' '+[50,40,10][i]+'%').join(' · ')+'. '+t('limit')+'</p>'+
      '<p class="small">'+t('credits')+' · Lichess (CC0). ♞ Cburnett, Rfc1394, shaack, WeLearn (CC BY-SA 3.0).</p>'+
      btn('info',t('back')+icon('arrow'),'primary')+'</div>'
  }
  function current(rows) {
    return rows[state.review??(state.history.length-(state.judged?1:0))]
  }
  function renderTask(r,goal){
    const standard=r.skill!==undefined&&!eloProof(r)
    const preparing=r.p.cells&&!r.answer&&(!state.seen||state.peek)
    const view=standard?r:r.options?diagram(r):trialView(r)
    const badges=standard?badge(r.skill,r.p.level):
      '<div class="badges"><span class="tag tag'+(r.group?2:1)+'">'+groupTitle(r)+'</span><span class="difficulty">'+
      (r.options&&r.group?labelType(r):sideName(r.p))+'</span></div>'
    const body=r.answer?feedback(r,goal,view):standard?task(r,preparing):r.options?tagTask(r):lineTask(r,view)
    return '<div class="arena" data-kind="'+r.kind+'">'+badges+body+board(view,preparing)+'</div>'
  }
  function render(won=false) {
    const board=root.querySelector('.squares')
    motion?.clear(board)
    if(board) window.WeLearnTactics?.clear(board)
    boardMove=null
    const {rows,goal}=route()
    el('modes').setAttribute('aria-label',t('mode'))
    el('modes').innerHTML=['test','lab','openings','gambits'].map((key,i)=>btn('mode-'+key,
      icon(['bolt','plan','again','globe'][i])+t(key)+'<small>'+['14–40',8,books.openings.length,books.gambits.length][i]+'</small>','mode','aria-pressed="'+(state.mode===key)+'"')).join('')
    if(state.mode!=='test') el('content').innerHTML=renderLesson()
    else{
      const r=current(rows), count=state.history.length, label=t('task'), wins=rows.filter(x=>x.hit).length
      const dots=range(goal).map(i=>'<i class="'+(i<count?(rows[i].hit?'won':'tried'):i===count?'here':'')+'"></i>').join('')
      el('top').innerHTML='<span>'+label+' '+((r?.i??goal-1)+1)+'<span class="muted"> / '+goal+'</span></span>'+
        '<div class="meter" role="progressbar" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="'+goal+'" aria-valuenow="'+count+'">'+dots+'</div>'+
        '<span class="stars" aria-label="'+wins+' '+t('stars')+'">'+star+wins+'</span>'
      el('content').innerHTML=r?renderTask(r,goal):summary(rows)
    }
    if(info) el('content').innerHTML=guide()
    if(won) victoryDance()
    if(originSquare) {
      const squares=root.querySelector('.squares')
      const piece=squares?.querySelector('[data-square="'+originSquare+'"] .piece')
      if(piece) motion?.lift(squares,piece)
    }
    el('foot').innerHTML=btn('info',icon('info')+t(info?'back':'how'),'link')+
      btn('sound',icon(state.sound?'sound':'mute'),'link',`aria-label="${t(state.sound?'mute':'sound')}" aria-pressed="${state.sound}"`)
    sendHeight()
  }

  root.addEventListener('click',e=>{
    const control=e.target.closest('button[data-do]')
    if(!control||control.disabled) return
    const act=control.dataset.do
    const previousMove=boardMove, previousStep=state.step, raised=!!originSquare
    const {rows,goal}=route(), r=current(rows), p=r?.p
    const index=Number(act.split('-')[1])
    let text='', move=null, scroll=false, fireworks=false, nextFocus=act
    function record(data) {
      const trained=r.kind==='mate' && proofs().some(x=>x.p.id===p.id && x.answer)
      const hit=r.options?data.pick===r.key:eloLineHit(p,data.moves)
      state.history.push({...data,help:state.hint||state.peeked||trained})
      state.judged=true
      state.step=r.options?(r.group?0:1):hit?p.line.length:Math.min(p.line.length,2*(data.moves.length+Number(!!data.skip))-1)
      state.partial=[]
      move=p.line?.[state.step-1]
      fireworks=hit
      text=t(hit?'success':'explain')+' '+(p.why||'')
      ping(hit)
      scroll=true
    }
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
      state={...fresh(false),language:state.language,sound:state.sound,recentMates:proofs().map(x=>x.p.id),
        avoid:rows.map(x=>x.fen)}
      scroll=true
    } else if(act==='result'||act.startsWith('review-')||act.endsWith('Review')){
      if(state.history.length!==goal||state.judged) return
      state.review=act==='result'?null:act==='prevReview'?state.review-1:act==='nextReview'?state.review+1:index
      state.step=1
      scroll=true
    } else if(!r) return
    else if(act==='next'&&state.judged) {
      Object.assign(state,{choice:null,judged:false,hint:false,seen:false,peek:false,peeked:false,step:0})
      scroll=true
      fireworks=state.history.length===goal||!!r.unlocked
    } else if(r.answer||act==='previous'||act==='forward'||act.startsWith('play-')){
      if(act==='mine') state.step=-1
      else if(act==='solution') state.step=r.options?1:2*(r.answer.moves.length+Number(!!r.answer.skip))-1
      else if(act==='previous') state.step--
      else if(act==='forward') state.step++
      else if(act.startsWith('play-') || act.startsWith('motif-')) state.step=index
      else return
      state.step=Math.min(state.step,r.answer?p.line.length:1)
      move=state.step<0?(r.options?p.moves?.[r.answer.pick]:trialView(r).options.find(m=>m.uci===r.answer.moves.at(-1))):p.line[state.step-1]
      text=move?choiceLabel(move,!r.answer):(p.cells&&state.step<0?p.cells[r.answer.pick]:t('start'))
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
    } else if(act.startsWith('tag-')){
      state.choice=index
      text=tagLabels(r)[index]
    } else if(act.startsWith('choose-')){
      move=r.options?p.moves?.[index]:trialView(r).options[index]
      state.choice=r.options?index:move.uci
      text=move?describe(move):p.cells[index]
      ping()
    } else if(act==='check'&&state.choice!==null){
      record({pick:state.choice})
    } else if(act==='skip'){
      record(r.options?{pick:-1}:{moves:state.partial,skip:true})
    } else if(act==='confirmLine'&&state.choice){
      const j=state.partial.length, hit=isEloMove(p,j,state.choice)
      state.partial.push(state.choice)
      state.choice=null
      if(hit&&state.partial.length<p.legal.length){
        move=p.line[2*j+1]
        text=t('reply',move.san)
        ping()
        scroll=true
      }else record({moves:state.partial})
    } else return
    if(!act.startsWith('origin-')) originSquare=''
    const won=fireworks && ['check','mark','confirmLine'].includes(act)
    render(won)
    if(move && !scroll&&!info){
      const rim=root.querySelector('.rim')
      if(webFrame) message('welearn-elo-preview',{offset:rim.getBoundingClientRect().top})
      else if(!window.openai && rim.getBoundingClientRect().top<0) rim.scrollIntoView({block:'start'})
    }
    // A preview, an incorrect answer or skipping must not give away a mate.
    const replay=(act==='forward'||act.startsWith('play-')||act.startsWith('motif-')||act==='solution') &&
      (state.mode==='test'?!!r?.answer:!!(currentTrial()?.answer||currentTrial()?.judged))
    const mate=(fireworks||replay) && boardMove?.san?.endsWith('#')
    const reverse=act==='undo'||act==='previous'||(act.startsWith('play-')&&state.step===previousStep-1)
    const landed=boardMove?.from && boardMove.from===previousMove?.from && boardMove.to===previousMove.to
    if(reverse) animatePiece(previousMove,false,true,false,false)
    else if(mate || (move && !landed)) animatePiece(boardMove,mate,false,landed,raised)
    const review=act.startsWith('review-') || act.endsWith('Review')
    const back=act==='previous' && (state.mode==='test'?r?.answer:currentTrial()?.judged)
    if(!mate && (won || replay || review || back)) explainTactic(current(rows),reverse || (move&&!landed)?270:0)
    if(fireworks && !won) celebrate()
    if (mate) {
      const rim=root.querySelector('.rim')
      if (webFrame) message('welearn-elo-preview',{offset:rim.getBoundingClientRect().top,size:rim.offsetHeight})
      else if (!window.openai) rim.scrollIntoView({block:'nearest',behavior:'instant'})
    }
    if(scroll){
      if (!mate) message('welearn-elo-step')
      if(!mate&&!webFrame&&!window.openai&&root.getBoundingClientRect().top<0) root.scrollIntoView({block:'start'})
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
  render()
}
