// Coordinates are algebraic, independent of the orientation of either board.
// Use a known theme to explain a visible relation. A puzzle's theme alone is
// never enough to infer an attack on a particular ply of the solution.
;(() => {
  'use strict'
  const files = 'abcdefgh'
  const values = {p:1, n:3, b:3, r:5, q:9, k:100}
  const type = piece => piece?.toLowerCase()
  const value = piece => values[type(piece)] || 0
  const white = piece => piece && piece === piece.toUpperCase()
  const same = (a,b) => !!a && !!b && white(a) === white(b)
  const square = (x,y) => files[x] + String(y)
  const file = s => files.indexOf(s[0])
  const rank = s => Number(s[1])
  const validSquare = s => typeof s === 'string' && /^[a-h][1-8]$/.test(s)
  const line = (from,to,style='ray') => ({from,to,style})
  const mark = (square,role) => ({square,role})

  function position(fen) {
    if (typeof fen !== 'string') return null
    const rows = fen.split(' ')[0].split('/')
    if (rows.length !== 8) return null
    const board = Object.create(null)
    for (let i=0; i<8; i++) {
      let x=0
      for (const c of rows[i]) {
        if (/[1-8]/.test(c)) x+=Number(c)
        else if (value(c)) board[square(x++,8-i)] = c
        else return null
      }
      if (x!==8) return null
    }
    return board
  }

  // Squares strictly between aligned endpoints, or null for a non-slider
  // direction. The endpoints can be occupied by pieces of either side.
  function between(piece,a,b) {
    const dx=file(b)-file(a), dy=rank(b)-rank(a)
    const count=Math.max(Math.abs(dx),Math.abs(dy))
    if (!count) return null
    if (dx===0 || dy===0) {
      if (!/[rq]/i.test(piece)) return null
    } else if (Math.abs(dx)!==Math.abs(dy) || !/[bq]/i.test(piece)) return null
    const cells=[]
    for (let i=1; i<count; i++) cells.push(square(file(a)+i*Math.sign(dx),rank(a)+i*Math.sign(dy)))
    return cells
  }

  function attacks(board,a,b) {
    if (!board[a] || a===b) return false
    const dx=Math.abs(file(b)-file(a)), dy=rank(b)-rank(a)
    switch(type(board[a])) {
      case 'p': return dx===1 && dy===(white(board[a]) ? 1 : -1)
      case 'n': return dx*Math.abs(dy)===2
      case 'k': return Math.max(dx,Math.abs(dy))===1
      default: return !!between(board[a],a,b)?.every(s=>!board[s])
    }
  }

  // A geometrically attacked piece need not be available for capture.
  // In particular a pinned defender cannot recapture off its pin line.
  function canTake(board,a,b) {
    if (!board[b] || same(board[a],board[b]) || !attacks(board,a,b)) return false
    if (type(board[b])==='k') return true
    const next={...board, [b]:board[a]}
    delete next[a]
    const occupied=Object.keys(next)
    const king=occupied.find(s=>same(board[a],next[s]) && type(next[s])==='k')
    return king && !occupied.some(s=>!same(board[a],next[s]) && attacks(next,s,king))
  }

  function explain({kind,before,after,from,to,antecedent,previous,following,continuation,auto=false}={}) {
    const board=position(after), prior=position(before)
    if (!prior || !board || !validSquare(from) || !validSquare(to) ||
        !same(prior[from],board[to]) || board[from]) return null
    const own = s => same(board[s],board[to])
    const all=Object.keys(board)
    const friends=all.filter(own), foes=all.filter(s=>!own(s))
    const strongest=(a,b)=>value(board[b])-value(board[a])
    foes.sort(strongest)
    const targets=foes.filter(s=>attacks(board,to,s))
    const plan=(lines,marks)=>({kind,lines,marks})
    const ray=(a,b)=>line(a,b,'ray')
    const trail=line(from,to,'path')
    const source=mark(to,'source')
    const target=s=>mark(s,'target')
    const vacated=mark(from,'vacated')

    if (kind==='fork') {
      // On a genuine multiple attack, favour the target won in the line
      // over a coincidental pawn. A checking fork always includes the king.
      const hits=targets.filter(s=>canTake(board,to,s))
      if (hits.length<2) return null
      const won=continuation?.from===to && continuation?.to
      hits.sort((a,b)=>(Number(b===won)-Number(a===won))*20 + strongest(a,b))
      const pair=hits.slice(0,2)
      return plan(pair.map(s=>ray(to,s)),[source,...pair.map(target)])
    }

    if (kind==='pin') {
      // The friendly slider must see the rear target through exactly one
      // *enemy* piece. A king in front is a skewer, never a pin.
      const candidates=[]
      const king=foes.find(s=>type(board[s])==='k')
      const checkLine=king && attacks(board,to,king) && between(board[to],to,king)
      for (const a of friends) {
        for (const b of foes) {
          const path=between(board[a],a,b)
          if (!path) continue
          const blockers=path.filter(s=>board[s])
          if (blockers.length!==1) continue
          const mid=blockers[0]
          if (own(mid) || value(board[mid])>=value(board[b])) continue
          const created=a===to || path.includes(from)
          const exploited=attacks(board,to,mid) ||
            (attacks(board,mid,to) && !path.includes(to) && to!==a) ||
            (checkLine && checkLine.some(s=>!path.includes(s) && attacks(board,mid,s)))
          // A tagged puzzle may exploit a stationary absolute pin several
          // plies later. Do not infer incidental pins in unlabelled games.
          if (created || exploited || (!auto && b===king)) {
            candidates.push({a,mid,b,score:value(board[b])+(created?5:0)+(exploited?3:0)})
          }
        }
      }
      const best=candidates.sort((l,r)=>r.score-l.score)[0]
      if (best) {
        const {a,mid,b}=best
        return plan([ray(a,mid),line(mid,b,'link')],[mark(a,'source'),target(mid),mark(b,'anchor')])
      }
    }

    if (kind==='discoveredAttack' || kind==='clearance') {
      // A clearance may make room for another piece, e.g. a promotion.
      // Highlight the hole, without displaying the pending move.
      if (kind==='clearance' && continuation?.to===from &&
          own(continuation.from) && continuation.from!==to) {
        return plan([trail],[source,vacated])
      }
      // En passant can open a different diagonal or file through the
      // captured pawn's square, which need not be the square we left.
      const holes=Object.keys(prior).filter(s=>!board[s])
      for (const b of foes) {
        for (const a of friends) {
          if (a===to || !attacks(board,a,b)) continue
          const path=between(board[a],a,b)
          const hole=holes.find(s=>path?.includes(s))
          if (hole) return plan([ray(a,b)],[mark(a,'source'),mark(hole,'vacated'),target(b)])
        }
      }
      // Two blockers can leave successively: first one of ours, then
      // one of theirs. Show both vacated squares only after the slider
      // actually took the target through them, never while still blocked.
      if (kind==='discoveredAttack' && !auto && previous && antecedent &&
          prior[to] && !same(prior[to],board[to]) && attacks(prior,from,to)) {
        const path=between(prior[from],from,to)
        const start=position(antecedent.before), middle=position(previous.before)
        const a=antecedent.from, b=previous.from
        if (path?.includes(a) && path.includes(b) && a!==b && start && middle &&
            same(start[a],board[to]) && same(start[b],prior[to]) &&
            !middle[a] && middle[b]===start[b] &&
            [from,to].every(s=>start[s]===prior[s] && middle[s]===prior[s]) &&
            path.every(s=>s===a || s===b || (!start[s] && !middle[s]))) {
          return plan([trail],[source,mark(a,'vacated'),mark(b,'vacated')])
        }
      }
      if (kind==='clearance' && validSquare(continuation?.to) && own(continuation.from) &&
          attacks(board,continuation.from,continuation.to) &&
          between(board[continuation.from],continuation.from,continuation.to)?.includes(from)) {
        return plan([trail],[source,vacated,mark(continuation.from,'anchor')])
      }
    }

    if (kind==='interference') {
      // A defender lost its line because this move now blocks it. An
      // already obstructed line or a captured defender does not count.
      for (const b of foes) {
        const a=foes.find(s=>attacks(prior,s,b) && between(board[s],s,b)?.includes(to))
        if (a) return plan([line(a,b,'cut')],[mark(a,'source'),mark(to,'cut'),target(b)])
      }
      // In forced self-interference the opponent just interrupted its own
      // defence. Only show this when we have now taken the undefended piece.
      const cut=previous?.to
      const old=position(previous?.before)
      if (old && foes.includes(cut) && same(prior[to],board[cut]) && old[to]===prior[to]) {
        const a=foes.find(s=>old[s]===board[s] && attacks(old,s,to) &&
          between(board[s],s,to)?.includes(cut) && attacks({...board,[cut]:null},s,to))
        if (a) return plan([line(a,to,'cut')],[mark(a,'source'),mark(cut,'cut'),target(to)])
      }
    }

    if (kind==='intermezzo') {
      // The simple recapture was legal, but a check, a different capture
      // or a direct threat was inserted first.
      const pending=previous?.to
      const old=position(previous?.before)
      if (!validSquare(pending) || pending===to || !foes.includes(pending) ||
          !same(old?.[pending],board[to])) return null
      const recapture=Object.keys(prior).some(s=>same(prior[s],board[to]) && canTake(prior,s,pending))
      if (!recapture) return null
      const threat=targets.find(s=>s!==pending && type(board[s])==='k')
      if (!threat && !prior[to] && continuation?.to!==pending) return null
      const lines=[trail], marks=[source,mark(pending,'anchor')]
      if (threat) { lines.push(ray(to,threat)); marks.push(target(threat)) }
      return plan(lines,marks)
    }

    // Following plies establish intent but are not drawn as hints. In
    // particular never put a future capturing piece on the current board.
    const reply=following?.from, landing=following?.to
    if (!foes.includes(reply) || !validSquare(landing)) return null
    const takes=own(landing) && canTake(board,reply,landing)
    if (kind==='attraction' && takes && landing===to) {
      return plan([trail],[vacated,mark(to,'offer')])
    }

    if (kind==='sacrifice' && takes && value(board[landing])>value(prior[to])) {
      return plan([trail], [vacated,mark(landing,'offer'),...(landing===to ? [] : [source])])
    }

    if (kind==='deflection') {
      const next=position(following.after)
      if (!next || next[reply] || !same(next[landing],board[reply])) return null
      const abandoned=foes.filter(b=>attacks(board,reply,b) && !attacks(next,landing,b))
      const b=abandoned.find(s=>s===continuation?.to) ||
        abandoned.find(s=>friends.some(a=>attacks(board,a,s)))
      if (b) return plan([line(reply,b,'link')],[source,mark(reply,'anchor'),target(b)])
      // A deflection can also free a promotion square. Do not highlight
      // that future destination. The defender and the offer suffice.
      const promo=continuation?.to
      if (validSquare(promo) && /[18]$/.test(promo) && !board[promo] &&
          type(board[continuation.from])==='p' && own(continuation.from)) {
        const beforePush={...board,[continuation.from]:null}
        const afterPush={...next,[continuation.from]:null}
        if (attacks(beforePush,reply,promo) && !attacks(afterPush,landing,promo)) {
          return plan([trail],[source,mark(reply,'anchor')])
        }
      }
    }
    return null
  }

  globalThis.WeLearnGeometry=Object.freeze({explain})
})()
