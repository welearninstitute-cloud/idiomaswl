// Misión Elo · WeLearn. La posición se reconstruye desde el inicio en cada ensayo.
function startElo(bank, getControls) {
  'use strict'
  const root = document.getElementById('wl-elo')
  const el = id => root.querySelector('#elo-' + id)
  const storageKey = 'wl.misionElo.v2'
  const skills = ['Táctica', 'Posición', 'A ciegas']
  const actions = ['Mira primero los jaques y las capturas. Antes de elegir, imagina cómo podría responder el rival.',
    'Antes de mover, busca tu pieza menos activa y piensa dónde ayudaría más.',
    'Nombra las casillas de las dos torres, tapa el tablero e imagina un movimiento.']
  const total = 15
  const files = 'abcdefgh'
  const names = {
    en: { k:'King', q:'Queen', r:'Rook', b:'Bishop', n:'Knight', p:'Pawn' },
    es: { k:'Rey', q:'Dama', r:'Torre', b:'Alfil', n:'Caballo', p:'Peón' }
  }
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
  const describe = m => {
    if(typeof m==='string') return ''
    const prep = state.language==='en' ? (m.captured?' takes on ':' to ') : (m.captured?' captura en ':' a ')
    return names[state.language][m.piece]+prep+m.to
  }
  const fresh = first => ({
    version:2, free:null, avoid:[], avoidFree:[], seed:Math.floor(Math.random()*2147483646)+1, first, language:'en', sound:false,
    history:[], choice:null, hint:false, seen:false, peek:false, peeked:false, judged:false, review:null, step:0
  })
  function valid(s) {
    const ix = i => Number.isInteger(i)&&i>=0&&i<4
    const move = x => typeof x==='string' && /^[a-h][1-8][a-h][1-8]$/.test(x)
    const f=s?.free
    if(f && (s.history?.length!==15 || s.judged || !Array.isArray(f.answers) || f.answers.length>6 ||
      f.answers.some(line=>!Array.isArray(line)||!line.length||line.length>3||!line.every(move)) ||
      !Array.isArray(f.partial)||f.partial.length>2||!f.partial.every(move) ||
      (f.review!==null&&(!Number.isInteger(f.review)||f.review<0||f.review>=f.answers.length)) ||
      (f.judged&&!f.answers.length)||(f.active&&f.answers.length===6&&!f.judged&&f.review===null))) return false
    return s?.version===2 && Array.isArray(s.avoid) && s.avoid.length<=15 && Array.isArray(s.avoidFree) && s.avoidFree.length<=6 && Number.isSafeInteger(s.seed) && s.seed>0 && ['en','es'].includes(s.language)
      && Array.isArray(s.history) && s.history.length<=total
      && s.history.every(h=>h&&ix(h.pick)&&typeof h.help==='boolean')
      && (s.choice===null||ix(s.choice)) && (s.review===null||(s.history.length===total && Number.isInteger(s.review)&&s.review>=0&&s.review<total))
      && (!s.judged||s.history.length>0) && Number.isInteger(s.step)&&s.step>=-1&&s.step<=10
  }
  let saved
  try { saved = window.openai ? window.openai.widgetState?.privateContent : JSON.parse(localStorage.getItem(storageKey))
    if(!saved&&!window.openai){
      const old=JSON.parse(localStorage.getItem('wl.misionElo.v1'))
      if(old?.version===1) saved={...old,version:2,free:null,avoid:[],avoidFree:[]}
    }
  } catch {}
  let state = valid(saved)?JSON.parse(JSON.stringify(saved)):fresh(true)
  let originSquare = '', info = false, audio
  const webFrame = /^https?:$/.test(location.protocol) && window.parent!==window && !window.openai
  function message(type,props={}) {
    if(webFrame) window.parent.postMessage({type,...props},location.origin)
  }
  const sendHeight = () => message('welearn-elo-height',{height:Math.ceil(root.getBoundingClientRect().height)})
  if(webFrame) {
    new ResizeObserver(sendHeight).observe(root)
    window.addEventListener('message',e=>{
      if(e.source===window.parent && e.origin===location.origin && e.data?.type==='welearn-elo-ready') sendHeight()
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

  const motifs={
    mateIn1:'Mate en una',mateIn2:'Mate en dos',mateIn3:'Mate en tres',
    fork:'Ataque doble',discoveredAttack:'Ataque descubierto',attraction:'Atracción',
    intermezzo:'Jugada intermedia',deflection:'Desviación',interference:'Interferencia',
    endgame:'Final',pin:'Clavada',sacrifice:'Sacrificio',clearance:'Despeje'
  }
  const sideName=p=>p.side==='b'?'negras':'blancas'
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
      title=hit?'¡Línea completa!':'Mira cómo se resuelve'
      body=`<p><b>${motifs[p.theme]}</b> · Juegas con ${side}</p>
        ${hit?'':btn('mine','Tu jugada · '+wrong.san,'example',`aria-pressed="${state.step===-1}"`)}
        ${btn('solution',icon('check')+best.san+' · '+describe(best),'example correct',`aria-pressed="${state.step>=0}"`)}
        <div class="variation" aria-label="Ver la secuencia">${p.line.map((m,j)=>btn('play-'+(j+1),m.san,'notation',`aria-pressed="${state.step===j+1}"`)).join('')}</div>
        <p class="small">${!hit&&j>0?'Encontraste el inicio. Sigue la variante hasta el final. ':''}Usa las flechas del tablero para repasar cada jugada.</p>
        ${f.review!==null?`<div class="tasks">${btn('freeBack',icon('left'),'step','aria-label="Posición anterior" '+(i===0?'disabled':''))}${btn('leaveFree','Resultado','primary')}${btn('freeForward',icon('right'),'step','aria-label="Posición siguiente" '+(i===5?'disabled':''))}</div>`:
        btn('nextFree',(i===5?'Ver resultado':'Otra posición')+icon('arrow'),'primary')}`
    } else {
      const last=f.partial.length?p.line[2*f.partial.length-1]:null
      const m=options[choice]
      title=last?'¡Buen inicio! Sigue la línea':'Encuentra la mejor jugada'
      body=`<p>${last?'Tu rival respondió con <b>'+last.san+'</b>. Sigue con '+side+'.':'Juegas con <b>'+side+'</b>. Toca una pieza y luego la casilla a la que quieres moverla.'}</p>
        <div class="play-pick">${m?'<b>'+m.san+'</b> · '+describe(m):originSquare?'Elige un destino desde '+originSquare:'Elige una pieza'}</div>
        <p class="small">Puedes probar jugadas hasta pulsar <b>Jugar</b>. Para acertar, completa la secuencia sin fallar.</p>
        ${btn('commitFree','Jugar '+icon('arrow'),'primary',m?'':'disabled')}
        ${btn('leaveFree','Pausar y volver al resultado','link')}`
    }
    return `<div class="arena"><div class="badges"><span class="tag tag1">${icon('plan')}Juego libre</span><span class="difficulty">Con ${side}</span></div>
      <div class="question"><h3>${title}</h3></div><div class="response solution">${body}</div>${board(r,false)}</div>`
  }
  function checkResult(rounds) {
    const extra=controlRounds(rounds)
    const complete=extra.length===6&&extra.every(r=>r.answer)
    const base=measureElo(rounds)
    const after=complete?measureElo(rounds,extra):base
    const notes={
      few:'Necesitamos más retos nuevos y sin ayuda para estimar tu nivel. Prueba otra ronda y guarda las pistas para practicar.',
      split:'Tus resultados de táctica y posición están muy separados. Un solo número ocultaría esa diferencia.',
      chance:'Necesitamos más aciertos sin pistas para estimar tu nivel. Practica un poco y vuelve a intentarlo.'
    }
    const text=after.range?'Es una escala de práctica sin calibrar con partidas reales. El rango no equivale a un Elo oficial.':notes[after.reason]
    const under=complete?'Con las seis posiciones libres':'Tu rango de Elo orientativo'
    return `<div class="trophy">${star}</div>
      <h3>¡Misión cumplida!</h3>
      <p>${after.range?under:'Seguimos aprendiendo'}</p>
      ${after.range?'<strong>'+after.range+'</strong>':'<b class="no-number">Aún sin rango</b>'}
      <p class="small">${text}</p>
      <p class="small"><b>${after.n} de ${complete?21:15}</b> retos cuentan para estimar el nivel.</p>
      ${complete?`<p class="small">Ronda inicial · ${base.range||'Sin rango'}<br>Variantes completas · ${extra.filter(r=>r.hit).length}/6</p>`:''}`
  }
  function checkOffer(){
    if(offline) return `<div class="extra-box"><p>No se cargaron las posiciones libres. Tu ronda sigue guardada.</p>${btn('retryFree','Reintentar','secondary')}</div>`
    if(fetching) return '<p aria-live="polite">Preparando el tablero…</p>'
    const f=state.free
    if(f?.answers.length===6&&!f.active) return btn('reviewFree','Repasar las 6 posiciones libres','secondary')
    const pause=f?.answers.length||f?.partial.length
    return `<div class="extra-box"><b>${icon('plan')}Desafío opcional</b>
      <p>Juega tres posiciones con blancas y tres con negras, sin opciones ni pistas. El resultado se revisa al completar las seis.</p>
      ${btn('startFree',(pause?'Continuar el desafío':'Jugar 6 posiciones')+icon('arrow'),'primary')}</div>`
  }

  function persist() {
    const modelContent={retos:state.history.length,aciertos:state.history.filter(h=>!h.pick).length,
      ayudas:state.history.filter(h=>h.help).length,idioma:state.language}
    if(state.history.length===total){
      const rounds=route(state)
      modelContent.rango=measureElo(rounds,controlRounds(rounds)).range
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
      const label=id?names.es[id[1]]+(id[0]==='w'?' de blancas':' de negras')+' en '+s:s
      const source=p.moves?.some(m=>m.from===s) && !!id && !answer
      const candidate=hidden?p.cells.indexOf(s):p.moves?.findIndex(m=>m.from===originSquare&&m.to===s)
      const selectable=!answer&&!preparing&&(candidate>=0||source)
      const hitSquare=(move?.to===s||square===s)
      const cls='tile '+((x+y)%2?'green ':'')+(s===move?.from||s===originSquare?'from ':'')+(hitSquare?'target ':'')
      const figure=id?`<svg class="piece" aria-hidden="true" viewBox="0 0 40 40"><use href="#wle-${id}"/></svg>`:''
      const marker=!answer&&candidate>=0&&!hidden?'<i class="go"></i>':hidden&&candidate>=0?`<span class="blind-square">${s}</span>`:''
      const coords=`${!x?'<small class="rank">'+s[1]+'</small>':''}${y===7?'<small class="file">'+s[0]+'</small>':''}`
      if(selectable) return btn(candidate>=0?'choose-'+candidate:'origin-'+s,figure+marker+coords,cls,`aria-label="${candidate>=0?'Elegir '+s:label}"`)
      return `<div class="${cls}" ${id?'role="img" aria-label="'+label+'"':'aria-hidden="true"'}>${figure+coords}</div>`
    }).join('')
    let controls
    if(answer) {
      if(p.line.length&&step>=0){
        controls=btn('previous',icon('left'),'step',`aria-label="Retroceder una jugada" ${!step?'disabled':''}`)
          +`<span class="move-caption">${move?(move.color==='w'?'Blancas':'Negras')+' · '+move.san:'Posición inicial'} <small>${step}/${p.line.length}</small></span>`
          +btn('forward',icon('right'),'step',`aria-label="Avanzar una jugada" ${step===p.line.length?'disabled':''}`)
      } else controls=`<strong>${step<0?'Tu respuesta':'Casilla correcta'} · ${choiceLabel(options[selected])}</strong>`
    } else if(blind) {
      controls=preparing?icon('eye')+' Mira con calma':icon('hide')+' Piezas ocultas'
    } else {
      const turn=flipped?'Juegan negras':'Juegan blancas'
      controls=`<span class="turn"><i class="${flipped?'black':''}"></i>${originSquare?'Elige un destino':choice===null?turn:'Tu jugada'}</span>`+
        (choice!==null||originSquare?btn('undo',icon('back')+' Deshacer','link'):'')
    }
    return `<div class="play"><div class="rim"><div class="squares${flipped?' flipped':''}" role="group" aria-label="${hidden?'Tablero sin piezas':flipped?'Tablero con negras abajo':'Tablero con blancas abajo'}">${cells}</div></div><div class="board-tools">${controls}</div></div>`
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
      <span class="difficulty">Nivel ${level} <span aria-hidden="true">${range(5).map(i=>'<i class="'+(i<level?'filled':'')+'"></i>').join('')}</span></span></div>`
  }
  function task(r,preparing) {
    const {p,options,order}=r
    if(preparing) return `<div class="question"><h3>${p.prepare}</h3></div>
      <div class="response memorize"><div class="memory-art">${icon('eye')}</div>
      <p>Cuando estés listo, las piezas se esconderán. Responde de memoria o vuelve a mirar si necesitas ayuda.</p>
      ${btn('hide','Ya memoricé '+icon('arrow'),'primary')}</div>`
    const choices=order.map((j,k)=>{
      const m=options[j], selected=state.choice===j
      return btn('choose-'+j,`<span class="letter">${'ABCD'[k]}</span><span class="option-name"><b>${choiceLabel(m,true)}</b>${p.cells?'':'<span>'+describe(m)+'</span>'}</span>${selected?icon('check'):''}`,'choice',`aria-pressed="${selected}"`)
    }).join('')
    return `<div class="question"><h3>${p.question}</h3></div>
      <div class="response">
        <div class="choices${p.cells?' coordinates':''}">${choices}</div>
        ${state.hint?'<p class="tip">'+icon('bulb')+'<span>'+p.hint+'</span></p>':''}
        <div class="tasks">
          ${state.hint?'':btn('hint',icon('bulb')+' Pista','secondary')}
          ${btn('check','Comprobar '+icon('check'),'primary',state.choice===null?'disabled':'')}
        </div>
        ${p.cells?btn('peek',icon('eye')+' Volver a mirar · con ayuda','link peek'):''}
      </div>`
  }
  function coach(r) {
    const {skill,p,hit,i}=r
    const tip=[
      ['El rey pidió una salida. Sus propios peones dijeron «ocupado».', 'En el ajedrez también hay 2×1. Busca dos amenazas con una sola jugada.', 'Antes de celebrar el jaque, juega en tu cabeza la mejor defensa rival.', 'La dama también puede ser carnada. Cuenta las piezas al final de la línea.', 'El tablero tiene 64 casillas. Por suerte, los jaques reducen la lista.'],
      ['Pregunta a tu pieza más aburrida dónde le gustaría jugar.', 'Hasta las torres necesitan amigas. Busca cómo conectarlas.', 'Un peón que avanza no tiene Ctrl + Z. Mira qué casillas deja atrás.', 'Tu rival también tiene un plan. Descúbrelo antes de mover.', 'En el final, al rey se le acabaron las vacaciones.'],
      ['¡Captura de pantalla mental! Nombra primero la columna y luego la fila.', 'Guarda las piezas por parejas, como si fueran compañeros de equipo.', 'El caballo es la única pieza que se salta la fila sin pedir permiso.', 'Traza el camino en tu cabeza. ¿Cuál es la primera pieza que encuentras?', 'Reproduce la partida en cámara lenta, una jugada a la vez.']
    ][skill][skill===2?p.level-1:Math.floor(i/3)]
    if(skill===0 && i===0 && p.id!=='00all') return 'El rey busca una puerta de emergencia. Revisa todas sus salidas.'
    if(skill===0 && p.line.at(-1)?.san.endsWith('#') && i>0) return hit?'¡Mate! El rey acaba de activar el modo avión.':'El rey intenta escapar. Revisa si puede moverse, capturar o bloquear el jaque.'
    return tip
  }
  function feedback(r) {
    const {p,hit,answer,options,i}=r
    const review=state.review!==null
    const feedbackTitle=hit?['¡Bien jugado!','¡Gran plan!','¡Qué memoria!'][r.skill]:'¡Veamos la clave!'
    const next=hit&&p.level<5?'Subes al nivel '+(p.level+1):hit?'¡Nivel 5 superado!':'Sigues en el nivel '+p.level
    const progress=i<12||review?next:'Completaste los 5 retos de '+skills[r.skill].toLowerCase()
    const correct=options[0], user=options[answer.pick]
    const solution=choiceLabel(correct)+(p.cells?'':' · '+describe(correct))
    return `<div class="question"><h3 class="${hit?'good':''}">${hit?star:''}${review?'Reto '+(i+1):feedbackTitle}</h3></div>
      <div class="response solution">
        <p class="short">${p.question}</p>
        ${hit?'':btn('mine','Tu elección · '+choiceLabel(user),'example',`aria-pressed="${state.step===-1}"`)}
        ${btn('solution',icon('check')+solution,'example correct',`aria-pressed="${state.step>=0}"`)}
        <p>${p.why}</p>
        ${review?'':'<p class="coach">'+coach(r)+'</p>'}
        ${p.line.length>1?`<div class="variation" aria-label="Ver la secuencia">${p.line.map((m,j)=>btn('play-'+(j+1),m.san,'notation',`aria-pressed="${state.step===j+1}"`)).join('')}</div>`:''}
        ${review?`<div class="tasks">${btn('prevReview',icon('left'),'step','aria-label="Reto anterior" '+(i===0?'disabled':''))}${btn('result','Ver resultado','primary')}${btn('nextReview',icon('right'),'step','aria-label="Reto siguiente" '+(i===total-1?'disabled':''))}</div>`:
          `<div class="level-note">${progress}${answer.help?' · Con ayuda':r.repeated?' · Repetido':''}</div>
          ${answer.help||r.repeated?'<p class="counted">Este reto es de práctica y queda fuera de la estimación.</p>':''}
          ${btn('next',(i===total-1?'Ver mi rango':'Siguiente reto')+icon('arrow'),'primary')}`}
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
      <div class="report"><h3>Tu recorrido</h3>
      ${scores.map(({j,name,points,group})=>`<div class="skillrow"><span class="skill-name">${icon(['bolt','plan','eye'][j])}${name}</span>
        <span class="dots">${group.map(r=>`<i class="${r.hit?'won':''}">${r.hit?'✓':'·'}</i>`).join('')}</span><b>${points}/5</b></div>`).join('')}
        <p class="small">${helps?'Usaste ayuda en '+helps+(helps===1?' reto.':' retos.'):'¡Jugaste sin pistas!'}</p>
        <p><b>Próximo desafío${weakest.solo<5?' · '+weakest.name:''}</b><br>${weakest.solo===5?'Intenta resolver otra ronda explicando en voz alta cada jugada antes de mover.':actions[weakest.j]}</p>
        ${checkOffer()}
        <div class="tasks">${btn('review-'+(firstMiss?.i??0),'Repasar','secondary')}${btn('new',icon('again')+' Otra ronda','secondary')}</div>
      </div></div>`
  }
  function guide() {
    return `<div class="guide">
      <h3>Cómo jugar</h3>
      <p>Prueba las cuatro opciones o toca una pieza y su destino. Cada opción empieza en la misma posición. Pulsa <b>Comprobar</b> para guardar tu elección.</p>
      <p>Ganas una estrella por acierto. Cada habilidad empieza en el nivel 1 y puede llegar al 5. Si fallas, mantienes el nivel. No hay reloj.</p>
      <p>En los retos a ciegas memoriza el tablero, oculta las piezas y elige una casilla. Volver a mirar cuenta como pista. Con ayuda también puedes ganar estrellas y subir de nivel. Las respuestas con ayuda y las posiciones repetidas de la ronda anterior quedan fuera de la estimación.</p>
      <p>Tras 15 retos, si hay suficientes respuestas independientes, verás un rango de práctica. Táctica aporta el 50 %, posición el 40 % y visión a ciegas el 10 %. El resultado no es una puntuación oficial.</p><p>Puedes jugar otras seis posiciones sin opciones. Cada secuencia completa cuenta como una decisión táctica. Se revisa el rango al terminar las seis.</p>
      <p class="small">Tácticas de Lichess (CC0). Piezas de Cburnett y Rfc1394 adaptadas por shaack y recoloreadas para WeLearn bajo CC BY-SA 3.0.</p>
      ${btn('info','Volver al juego '+icon('arrow'),'primary')}
    </div>`
  }
  function current(rounds) {
    return rounds[state.review??(state.history.length-(state.judged?1:0))]
  }
  function render() {
    const rounds=route(state), active=controlsActive()
    const r=active&&pool?currentControl(rounds):current(rounds)
    const count=state.history.length, wins=state.history.filter(h=>h.pick===0).length
    const progress=range(total).map(i=>`<i class="${i<count?(state.history[i].pick?'tried':'won'):i===count?'here':''}"></i>`).join('')
    el('top').innerHTML=`<span>Reto ${(r?.i??14)+1}<span class="muted"> / 15</span></span>
      <div class="meter" role="progressbar" aria-label="Retos completados" aria-valuemin="0" aria-valuemax="15" aria-valuenow="${count}">${progress}</div>
      <span class="stars" aria-label="${wins} estrellas">${star}${wins}</span>`
    if(active&&r){
      const all=controlRounds(rounds), f=state.free
      el('top').innerHTML=`<span class="free-status">Posición ${r.i+1} / 6</span>
        <div class="meter" role="progressbar" aria-label="Posiciones libres" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${f.answers.length}">${range(6).map(i=>`<i class="${i<f.answers.length?(all[i].hit?'won':'tried'):i===f.answers.length?'here':''}"></i>`).join('')}</div>
        <span class="stars">${star}${all.filter(x=>x.hit).length}</span>`
    }
    const preparing=r?.p.cells&&!r.answer&&(!state.seen||state.peek)
    el('content').innerHTML=info?guide():!r?summary(rounds):active?controlScreen(r):
      `<div class="arena">${badge(r.skill,r.p.level)}${r.answer?feedback(r):task(r,preparing)}${board(r,preparing)}</div>`
    el('foot').innerHTML=btn('info',icon('info')+(info?'Volver':'Cómo jugar'),'link')+
      btn('language',icon('globe')+' Jugadas en '+(state.language==='en'?'inglés':'español'),'link')+
      btn('sound',icon(state.sound?'sound':'mute'),'link',`aria-label="${state.sound?'Silenciar':'Activar sonido'}" aria-pressed="${state.sound}"`)
    sendHeight()
  }

  root.addEventListener('click',e=>{
    const control=e.target.closest('button[data-do]')
    if(!control||control.disabled) return
    const act=control.dataset.do
    const rounds=route(state), r=controlsActive()&&pool?currentControl(rounds):current(rounds), p=r?.p
    const index=Number(act.split('-')[1])
    let text='', move=null, scroll=false, fireworks=false, nextFocus=act
    if(act==='language'){
      state.language=state.language==='en'?'es':'en'
      text=state.language==='en'?'Jugadas en inglés':'Jugadas en español'
    } else if(act==='info'){
      info=!info
      scroll=true
    } else if(act==='sound'){
      state.sound=!state.sound
      ping()
    } else if(act==='new'&&!r) {
      const lastFree=controlRounds(rounds).map(x=>x.p.id)
      state={...fresh(false),language:state.language,sound:state.sound,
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
        text=move?.san||'Posición inicial'
      }else if(act.startsWith('origin-')){
        f.choice=null
        originSquare=originSquare===act.slice(-2)?'':act.slice(-2)
        text=originSquare?'Elige el destino de la pieza en '+originSquare:'Posición inicial'
      }else if(act.startsWith('choose-')){
        move=p.moves[index]
        f.choice=move.uci
        text=describe(move)
        ping()
      }else if(act==='undo'){
        f.choice=null
        text='Posición inicial'
      }else if(act==='commitFree'&&r.choice!==null){
        const j=f.partial.length
        const hit=isEloMove(p,j,f.choice)
        f.partial.push(f.choice)
        f.choice=null
        if(hit&&f.partial.length<p.legal.length){
          move=p.line[2*j+1]
          text='Tu rival respondió con '+move.san+'. Sigue la variante.'
          ping()
        }else{
          f.answers.push(f.partial)
          f.partial=[]
          f.judged=true
          state.step=2*j+1
          text=hit?'¡Línea completa!':'Repasa la variante.'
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
      text=move?.san||(p.cells&&state.step<0?p.cells[r.answer.pick]:'Posición inicial')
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
      text=originSquare?'Elige el destino de la pieza en '+s:'Posición inicial'
    } else if(act==='undo') {
      state.choice=null
      text='Posición inicial'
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
      text=(hit?'¡Muy bien! ':'Veamos la clave. ')+p.why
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
