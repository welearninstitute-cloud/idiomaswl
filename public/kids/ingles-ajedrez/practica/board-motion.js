// Shared by the SVG trainer, the principles board and Elo Quest. All coordinates
// come from the displayed board, including when playing Black or after a resize.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const runs = new Map()
  const enabled = () => !reduced.matches && typeof Element.prototype.animate === 'function'
  const translate = (x, y) => x+'px '+y+'px'
  const shadow = 'drop-shadow(0 5px 3px rgba(13,39,51,.42))'

  function clear(board) {
    const run = runs.get(board)
    if (!run) return
    runs.delete(board)
    for (const effect of run.effects) effect.cancel()
    for (const remove of run.cleanups) remove()
  }

  function start(board) {
    clear(board)
    if (!board?.isConnected || !enabled()) return null
    const effects = [], cleanups = []
    const run = {effects, cleanups}
    runs.set(board,run)
    const animate = (node, frames, duration, delay=0) => {
      const anim = node.animate(frames,{duration,delay,fill:'backwards'})
      effects.push(anim)
      return anim
    }
    const finish = (effect, then) => {
      effect.onfinish = () => {
        if (runs.get(board)!==run) return
        clear(board)
        if (board.isConnected && enabled()) then?.()
      }
    }
    return {animate,finish,cleanups}
  }

  function lift(board, target, alreadyRaised=false) {
    const run = start(board)
    if (!run || !target) { clear(board); return }
    const h = Math.max(3, board.clientWidth/74)
    target.setAttribute('data-lifted','')
    run.cleanups.push(()=>target.removeAttribute('data-lifted'))
    const up=run.animate(target,[
      {translate:'0 0',filter:'none',easing:'ease-out'},
      {translate:translate(0,-h*1.18),filter:shadow,offset:.72},
      {translate:translate(0,-h),filter:shadow}
    ],165)
    up.effect.updateTiming({fill:'forwards'})
    if (alreadyRaised) up.finish()
  }

  function impact({board, frame=board, target, pieces}) {
    if (!target?.isConnected || !board?.clientWidth) return
    const run = start(board)
    if (!run) return
    const {animate,finish,cleanups} = run
    const bounds=board.getBoundingClientRect(), unit=bounds.width/8
    const center=node=>{
      const r=node.getBoundingClientRect()
      return [r.left+r.width/2-bounds.left,r.top+r.height/2-bounds.top]
    }
    const [cx,cy]=center(target)
    // Measure before inserting effects. The crest arrives later at distant pieces.
    const wave=Array.from(pieces).filter(p=>p!==target && p.isConnected).map(piece=>{
      const [x,y]=center(piece), dx=x-cx, dy=y-cy
      const distance=Math.hypot(dx,dy)
      return {piece,distance,dx,dy}
    })
    const layer=document.createElement('div')
    layer.setAttribute('aria-hidden','true')
    layer.dataset.chessImpact=''
    layer.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:9;border-radius:inherit'
    board.append(layer)
    cleanups.push(()=>layer.remove())
    const mark=(size,css)=>{
      const node=document.createElement('span')
      node.style.cssText='position:absolute;opacity:0;pointer-events:none;box-sizing:border-box;left:'+cx+'px;top:'+cy+'px;width:'+size+'px;height:'+size+'px;margin:'+(-size/2)+'px;border-radius:50%;'+css
      layer.append(node)
      return node
    }
    const shake=Math.min(5,unit*.085)
    animate(frame,[[0,0],[.5,1],[-.78,-.8],[.75,.4],[-.5,.1],[.32,-.28],[-.15,.14],[0,0]].map(
      ([x,y])=>({translate:translate(x*shake,y*shake)})
    ),310)
    animate(target,[
      {translate:'0 0',filter:'drop-shadow(0 0 6px #fff7ae)'},
      {translate:translate(0,-unit*.085),offset:.34},
      {translate:'0 0',filter:'none'}
    ],240)
    // Two expanding rims and short gold fragments keep the board visible.
    const radius=Math.hypot(Math.max(cx,bounds.width-cx),Math.max(cy,bounds.height-cy))
    const travel=radius/unit*62
    const ring=mark(radius*2,'border:3px solid #fff4ae;box-shadow:0 0 14px #ffc136,inset 0 0 18px #ffca44')
    animate(ring,[{scale:'.025',opacity:1},{scale:'.48',opacity:.75,offset:.48},{scale:'1',opacity:0}],travel)
    animate(mark(radius*1.32,'border:2px solid #fffde0;box-shadow:inset 0 0 12px #fff5bd'),
      [{scale:'.025',opacity:.97},{scale:'1',opacity:0}],travel*.8,70)
    animate(mark(unit*2.7,'background:radial-gradient(circle,transparent 21%,#fff9afc7 35%,#ffb12d5e 50%,transparent 70%)'),
      [{scale:'.17',opacity:.98},{scale:'1.3',opacity:0,easing:'ease-out'}],365)
    for(let i=0;i<14;i++){
      const angle=(i+.27)*Math.PI/7
      const distance=unit*(1.12+(i%3)*.46)
      const color=i%2?'#ffba23':'#fffadd'
      const mote=mark(unit*.10,'background:'+color+';border-radius:30%;box-shadow:0 0 4px '+color)
      animate(mote,[
        {translate:'0 0',opacity:0,scale:'.5'},
        {translate:translate(Math.cos(angle)*unit*.55,Math.sin(angle)*unit*.55),opacity:1,scale:'1.3',offset:.18},
        {translate:translate(Math.cos(angle)*distance,Math.sin(angle)*distance+unit*.26),opacity:0,scale:'.4',rotate:'150deg'}
      ],360+(i%4)*35)
    }
    for (const {piece,distance,dx,dy} of wave) {
      if (!distance) continue
      const height=unit*(.27-.14*Math.min(1,distance/radius))
      const x=dx/distance*height*.32, y=dy/distance*height*.28
      animate(piece,[
        {translate:'0 0',easing:'cubic-bezier(.12,.8,.34,1)'},
        {translate:translate(x,y-height),offset:.37,easing:'cubic-bezier(.52,0,.9,.62)'},
        {translate:'0 0',offset:.78},{translate:translate(0,-height*.12),offset:.89},{translate:'0 0'}
      ],310,distance/unit*62)
    }
    finish(animate(layer,[{opacity:1},{opacity:1,offset:.75},{opacity:0}],travel+330))
  }

  function move({board,frame,target,pieces,dx,dy,mate=false,rook,rookDx,raised=false,onLand}) {
    if (!target?.isConnected) return
    const run=start(board)
    if (!run) { onLand?.(); return }
    const unit=board.clientWidth/8
    const duration=mate?510:260
    // Individual translate composes with cm-chessboard's own SVG transforms.
    const rect=target.getBoundingClientRect(), bounds=board.getBoundingClientRect()
    const height=Math.min(unit,rect.top-bounds.top+unit*.46)
    const origin={translate:translate(dx,dy-(raised?unit*.1:0)),filter:raised?shadow:'none'}
    // Hover above the destination before accelerating down, even on the back rank.
    const arc=mate?[
      {...origin,scale:'1',easing:'cubic-bezier(.27,.68,.27,1)'},
      {translate:translate(dx*.04,dy*.04-height),scale:'1.19',filter:shadow,offset:.54,easing:'ease-out'},
      {translate:translate(0,-height),scale:'1.24',filter:'drop-shadow(0 9px 5px #122d4d66)',offset:.69,easing:'cubic-bezier(.52,0,.83,.45)'},
      {translate:'0 0',scale:'1',filter:'none'}
    ]:[
      {...origin,easing:'cubic-bezier(.2,.65,.32,1)'},
      {translate:translate(dx*.32,dy*.32-unit*.14),filter:shadow,offset:.48,easing:'cubic-bezier(.5,0,.82,.52)'},
      {translate:'0 0',filter:'none'}
    ]
    if (mate && target.tagName.toLowerCase()==='g') {
      // The trainer uses translated SVG groups. Scale around the piece in viewBox space.
      const previous=target.style.transformOrigin
      target.style.transformOrigin=translate(rect.left+rect.width/2-bounds.left,rect.top+rect.height/2-bounds.top)
      run.cleanups.push(()=>{ target.style.transformOrigin=previous })
    }
    target.setAttribute('data-chess-flight',mate?'mate':'move')
    run.cleanups.push(()=>target.removeAttribute('data-chess-flight'))
    if(rook) run.animate(rook,[{translate:translate(rookDx,0),easing:'ease-in-out'},{translate:'0 0'}],duration)
    const hop=run.animate(target,arc,duration)
    run.finish(hop,()=>{
      if (mate) impact({board,frame,target,pieces})
      onLand?.()
    })
  }

  reduced.addEventListener?.('change',()=>{for(const board of runs.keys())clear(board)})
  window.WeLearnMotion={lift,move,impact,clear}
})()
