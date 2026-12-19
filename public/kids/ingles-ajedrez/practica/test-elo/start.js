Promise.all(['bank','control'].map(async file=>{
  const response=await fetch('./'+file+'.json?v=20261219c')
  if (!response.ok) throw new Error('Bank unavailable')
  return response.json()
})).then(([bank,controls])=>startElo(bank,controls))
  .catch(() => {
    const section = document.getElementById('elo-content')
    let language = 0
    try {
      const saved = JSON.parse(localStorage.getItem('wl.misionElo.v5') || localStorage.getItem('wl.misionElo.v4'))
      language = Math.max(0, eloLanguages.languages.indexOf(saved?.language))
    } catch {}
    section.textContent = eloLanguages.terms.error[language] + ' '
    const retry = document.createElement('button')
    retry.type = 'button'
    retry.textContent = eloLanguages.terms.retry[language]
    retry.onclick = () => location.reload()
    section.append(retry)
  })
