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
    section.textContent = 'No pudimos cargar los retos. '
    const retry = document.createElement('button')
    retry.type = 'button'
    retry.textContent = 'Volver a intentar'
    retry.onclick = () => location.reload()
    section.append(retry)
  })
