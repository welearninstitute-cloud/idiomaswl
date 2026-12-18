export const chessEloPath = '/herramientas/ajedrez/test-elo'

export const chessActivities = [
  {
    mode: 'mate',
    label: 'Checkmates',
    name: 'Mates',
    description: 'Busca cómo dar jaque mate. Empieza en una jugada y calcula secuencias más largas a medida que avances.',
    detail: 'Mate en 1 a 5 jugadas',
    accent: '#2563eb',
  },
  {
    mode: 'tactic',
    label: 'Tactics',
    name: 'Tácticas',
    description: 'Encuentra ataques dobles, clavadas y otras oportunidades tácticas. Elige el patrón que quieres practicar.',
    detail: '9 patrones tácticos',
    accent: '#16845b',
  },
  {
    mode: 'principles',
    label: 'Chess principles',
    name: 'Conceptos',
    description: 'Compara jugadas en el tablero y explica tu decisión en inglés. Empieza por el centro y avanza hasta los sacrificios.',
    detail: '8 lecciones · 40 ejercicios',
    accent: '#c2415d',
  },
  {
    mode: 'opening',
    label: 'Openings',
    name: 'Aperturas',
    description: 'Practica la apertura italiana y la defensa Caro-Kann. Elige la respuesta de tu rival y ensaya un plan.',
    detail: 'Italiana · Caro-Kann',
    accent: '#b86b00',
  },
  {
    mode: 'gambit',
    label: 'Gambits',
    name: 'Gambitos',
    description: 'Juega con blancas o negras. Compara qué ocurre cuando tu rival acepta el material que ofreces o lo rechaza.',
    detail: '3 niveles · Ambos colores',
    accent: '#7c3aed',
  },
  {
    mode: 'endgame',
    label: 'Endgames',
    name: 'Finales',
    description: 'Aprende a convertir una ventaja en victoria. Activa el rey y calcula cómo avanzar o detener un peón.',
    detail: 'Finales con pistas',
    accent: '#087d91',
  },
] as const

export const chessActivityPath = (mode: typeof chessActivities[number]['mode']) =>
  `/kids/ingles-ajedrez/practica/actividad/${mode}`
