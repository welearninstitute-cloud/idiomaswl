fetch('./bank.json')
  .then(response => {
    if (!response.ok) throw new Error('Banco no disponible')
    return response.json()
  })
  .then(bank => startElo(bank, async () => {
    const response = await fetch('./control.json')
    if (!response.ok) throw new Error('Control no disponible')
    return response.json()
  }))
  .catch(() => {
    const section = document.getElementById('elo-content')
    let language = 0
    try {
      const saved = JSON.parse(localStorage.getItem('wl.misionElo.v3'))
      language = Math.max(0, eloLanguages.languages.indexOf(saved?.language))
    } catch {}
    section.textContent = eloLanguages.terms.error[language] + ' '
    const retry = document.createElement('button')
    retry.type = 'button'
    retry.textContent = eloLanguages.terms.retry[language]
    retry.onclick = () => location.reload()
    section.append(retry)
  })
