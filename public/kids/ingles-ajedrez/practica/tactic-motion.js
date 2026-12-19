// Annotations live above the board, not in its piece/input layer. The caller
// decides when an answer may be disclosed. Never infer a threat from a tag alone.
;(() => {
  const ns = 'http://www.w3.org/2000/svg'
  const layers = new WeakMap()
  const valid = square => /^[a-h][1-8]$/.test(square)
  const node = (parent, tag, attributes) => {
    const el = document.createElementNS(ns, tag)
    for (const [key,value] of Object.entries(attributes)) el.setAttribute(key, value)
    parent.append(el)
    return el
  }
  function clear(board) {
    layers.get(board)?.remove()
    layers.delete(board)
  }
  function geometry(context) {
    const solver = globalThis.WeLearnGeometry
    if (!solver) return null
    if (context.kind !== 'auto') return solver.explain(context)
    for (const kind of ['discoveredAttack','pin','fork']) {
      const result = solver.explain({...context,kind,auto:true})
      if (result) return result
    }
    return null
  }

  const icons = {
    pin: 'M-5 -2V-5A5 5 0 0 1 5 -5V-2 M-8 -2 H8 V8 H-8 Z M0 2v2',
    intermezzo: 'M0 -8A8 8 0 1 1 -.01 -8 M0 -4V0L4 2',
    interference: 'M-6 -6L6 6 M-6 6L6 -6',
    deflection: 'M-7 6V2Q-7 -5 0 -5H7 M3 -9L8 -5L3 0',
    sacrifice: 'M-9 -3L-5 -7H5L9 -3L0 8Z M-9 -3H9M-3 -3L0 7L3 -3',
    attraction: 'M-7 -6V1A7 7 0 0 0 7 1V-6 M-3 -6V1A3 3 0 0 0 3 1V-6 M-7 -4H-3 M3 -4H7',
    clearance: 'M-8 -6L-2 0L-8 6 M1 -6L7 0L1 6',
    discoveredAttack: 'M-10 0Q0 -13 10 0Q0 13 -10 0 M0 -2A2 2 0 1 1 -.01 -2'
  }
  const badgeAt = {pin:'target', intermezzo:'anchor', deflection:'anchor', attraction:'offer',
    sacrifice:'offer', interference:'cut', clearance:'vacated', discoveredAttack:'vacated'}

  function beam(root, first, last, style, index, kind) {
    const [x,y] = first, dx = last[0]-x, dy = last[1]-y
    const distance = Math.hypot(dx,dy)
    if (distance < 1) return
    const r = Math.min(37, distance*.275)
    const length = distance - 2*r
    const g = node(root,'g',{'data-link':style,transform:'translate('+x+' '+y+') rotate('+Math.atan2(dy,dx)*180/Math.PI+') translate('+r+' 0)'})
    const delay = kind==='fork' ? index*65 : index*180
    g.style.setProperty('--cue',delay+'ms')
    const path = style==='cut' ? 'M0 0H'+length : 'M0 0H'+(length-(style==='ray'?8:0))
    for (const cls of ['stroke','light']) {
      node(g,'path',{class:'tac-'+cls, d:path, pathLength:1})
    }
    if (style==='ray' || style==='path') {
      node(g,'path',{class:'tac-point',d:'M'+(length+4)+' 0l-17 -10 3 10 -3 10Z'})
    }
    if (style==='cut' || style==='link') {
      node(g,'path',{class:'tac-dashes',d:path})
    }
    const spark = node(g,'g',{class:'tac-spark'})
    spark.style.setProperty('--distance',length+'px')
    node(spark,'path',{d:'M-10 0L-2 -3 0 -10 2 -3 10 0 2 3 0 10 -2 3Z',fill:'white'})
  }
  function mark(root, point, role, kind, delay) {
    const [x,y] = point
    const g = node(root,'g',{'data-mark':role,transform:'translate('+x+' '+y+')'})
    g.style.setProperty('--cue',delay+'ms')
    const outline = role==='vacated' ? 'M-32 -32H32V32H-32Z' :
      'M-43 -21V-33Q-43 -43 -33 -43H-21 M21 -43H33Q43 -43 43 -33V-21 M43 21V33Q43 43 33 43H21 M-21 43H-33Q-43 43 -43 33V21'
    const bracket=node(g,'g',{class:'tac-frame'})
    for (const cls of ['edge','ink']) node(bracket,'path',{class:'tac-'+cls,d:outline})
    if (role!=='vacated') node(g,'circle',{class:'tac-echo',r:39})
    if (role===badgeAt[kind] && icons[kind]) {
      const badge=node(g,'g',{transform:role==='vacated'?'':'translate(32 -31)'})
      const face=node(badge,'g',{class:'tac-badge'})
      node(face,'circle',{r:15})
      node(face,'path',{d:icons[kind]})
    }
  }
  function show(board,context) {
    clear(board)
    if (!board || !valid(context.from) || !valid(context.to)) return null
    const model = geometry(context)
    // Multi-move puzzles often have preparatory moves or a final recapture.
    // Show only that move until there is evidence for the motif.
    if (!model && !context.trace) return null
    const {kind,lines,marks} = model || {kind:'move',
      lines:[{from:context.from,to:context.to,style:'path'}],marks:[{square:context.to,role:'source'}]}
    const point = s => {
      const x=s.charCodeAt(0)-97, y=8-Number(s[1])
      return context.flipped ? [750-100*x,750-100*y] : [50+100*x,50+100*y]
    }
    const layer=node(board,'svg',{viewBox:'0 0 800 800',class:'tac-map',
      'data-motif':kind,'aria-hidden':'true',focusable:'false'})
    layer.style.setProperty('--wait',Math.max(0,context.delay||0)+'ms')
    layers.set(board,layer)
    const cut=marks.find(m=>m.role==='cut')
    lines.forEach(({from,to,style},i)=>{
      // Leave the blocking piece unobstructed instead of drawing through it.
      if (style==='cut' && cut) {
        beam(layer,point(from),point(cut.square),style,i,kind)
        beam(layer,point(cut.square),point(to),style,i+1,kind)
      } else beam(layer,point(from),point(to),style,i,kind)
    })
    for(const {square,role} of marks) {
      const delay = role==='source'?0:role==='vacated'?75:role==='anchor'?410:280
      mark(layer,point(square),role,kind,delay)
    }
    return model
  }
  globalThis.WeLearnTactics = Object.freeze({clear,show,geometry})
})()
