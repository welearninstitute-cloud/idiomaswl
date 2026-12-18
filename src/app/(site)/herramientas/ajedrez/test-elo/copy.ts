type Three = [string, string, string]
type Pair = [string, string]
type Guide = {
  app: string
  title: string
  intro: string
  trail: string
  crumbs: Three
  rating: string
  lookup: string
  references: Three
  method: string
  scoring: string
  skills: [Pair, Pair, Pair]
  result: string
  faq: string
  questions: Pair[]
  more: string
  links: [...Three, ...Three]
}

// The default copy is also used in the server-rendered metadata and FAQ.
export const guides = {
  en: {
    app: 'Elo Quest',
    title: 'Chess Elo test',
    intro: 'Find your level with 14 to 40 adaptive chess challenges. Play for free, with no clock or sign-up.',
    trail: 'Breadcrumbs',
    crumbs: ['Tools', 'Chess', 'Elo test'],
    rating: 'How do I find my chess Elo rating?',
    lookup: 'For rated tournaments, look up your name on the FIDE list. Online, check your profile for the time control you play. If you don’t have a rating yet, try the test above.',
    references: ['FIDE ratings', 'How ratings work on Lichess', 'Lichess puzzles'],
    method: 'How the estimate works',
    scoring: 'We consider the difficulty of new positions and how you solve them without help. A full sequence counts as one answer. The weights below are provisional.',
    skills: [
      ['Tactics', 'Win material or find checkmate.'],
      ['Strategy', 'Improve a piece or control the center.'],
      ['Blindfold', 'Picture moves with the pieces hidden.'],
    ],
    result: 'The rounded estimate and margin help you choose what to practice. They haven’t been calibrated against real game results. Your actual rating may fall outside that margin.',
    faq: 'Frequently asked questions',
    questions: [
      ['Is this my FIDE, Chess.com or Lichess rating?', 'No. This is a practice estimate based on puzzles. Ratings on those platforms come from games against other players, and the scales differ.'],
      ['How many challenges are in the chess Elo test?', 'Start with 14 challenges. Solve enough positions without help and the same test grows to 20, then 30 and up to 40. You’ll need to play moves on the board to reach the later stages.'],
      ['Why do higher estimates take more challenges?', 'Harder positions test whether you can find strong plans and calculate whole lines on the board. We wait for you to show both skills before giving a high estimate.'],
      ['Why didn’t I get a number?', 'If you use a hint or peek at hidden pieces, that answer won’t count toward your estimate. If there’s too little evidence across skills or guessing could explain your score, you’ll see a skill profile instead.'],
      ['What will I do on the board?', 'Spot a tactical pattern, judge a move or choose a plan for a poorly placed piece. In calculation challenges, play a move and find the continuation after your opponent replies.'],
      ['Do I need to know opening names?', 'No. You may be asked to identify an opening or play its moves. Your repertoire has its own profile. Remembering a name earns no Elo points.'],
      ['How do you test gambits?', 'You might identify a gambit, offer a pawn or decide what the sacrifice gives you in return. Look for faster development, open lines or pressure on a target.'],
      ['Can I change languages?', 'Yes. Choose a language on the board. Your progress stays in this browser, so you can switch back and keep playing.'],
    ],
    more: 'Keep practicing chess',
    links: ['Study chess principles', 'Solve checkmates', 'Practice tactics', 'Play openings', 'Explore gambits', 'Practice endgames'],
  },
  es: {
    app: 'Misión Elo',
    title: 'Test de Elo de ajedrez',
    intro: 'Estima tu nivel con 14 a 40 retos de ajedrez que se adaptan a tu juego. Gratis, sin reloj ni registro.',
    trail: 'Ruta de navegación',
    crumbs: ['Herramientas', 'Ajedrez', 'Test de Elo'],
    rating: '¿Cómo saber cuánto Elo tengo en ajedrez?',
    lookup: 'Si juegas torneos puntuables, busca tu nombre en la lista de la FIDE. En línea, consulta tu perfil según el ritmo de juego. Si aún no tienes puntuación, prueba el test de arriba.',
    references: ['Lista oficial de la FIDE', 'Cómo puntúa Lichess', 'Problemas de Lichess'],
    method: 'Cómo se estima tu nivel',
    scoring: 'La estimación tiene en cuenta la dificultad de cada posición nueva y cómo la resuelves sin ayuda. Una variante completa cuenta como una respuesta. Los pesos son provisionales.',
    skills: [
      ['Táctica', 'Gana material o encuentra un mate.'],
      ['Posición', 'Mejora una pieza o controla el centro.'],
      ['A ciegas', 'Imagina jugadas con las piezas ocultas.'],
    ],
    result: 'La estimación redondeada y el margen orientativo te ayudan a decidir qué practicar. La escala aún no se ha calibrado con partidas reales y no predice tu Elo oficial. Tu puntuación puede cambiar entre plataformas.',
    faq: 'Preguntas frecuentes',
    questions: [
      ['¿Es mi Elo de la FIDE, Chess.com o Lichess?', 'No. El test estima tu nivel a partir de ejercicios. Cada sistema de puntuación usa tus partidas contra otros jugadores y tiene su propia escala.'],
      ['¿Cuántos retos tiene el test de Elo?', 'Empiezas con 14 retos. Si resuelves suficientes posiciones sin ayuda, el mismo test se amplía a 20, luego a 30 y hasta 40. Para avanzar a las últimas etapas tendrás que jugar en el tablero.'],
      ['¿Por qué hacen falta más retos para una estimación alta?', 'Para darte una estimación alta, necesitamos ver cómo resuelves posiciones difíciles. Por eso te pedimos que elijas buenos planes y calcules variantes completas en el tablero.'],
      ['¿Por qué no veo una cifra?', 'Las respuestas con pistas o tras volver a mirar las piezas ocultas quedan fuera del cálculo. Si faltan datos sobre tus habilidades o el azar podría explicar los aciertos, verás tu perfil por habilidad.'],
      ['¿Qué haré en el tablero?', 'Puedes reconocer un patrón táctico, evaluar una jugada o elegir un plan para mejorar una pieza mal ubicada. En los retos de cálculo juegas una variante y buscas cómo seguir después de la respuesta rival.'],
      ['¿Tengo que saber los nombres de las aperturas?', 'No. Podrás identificar una apertura o jugar sus primeros movimientos. Tu repertorio tiene un perfil aparte. Recordar el nombre no suma puntos de Elo.'],
      ['¿Cómo se evalúan los gambitos?', 'Puedes reconocer el gambito, ofrecer un peón o decidir qué obtienes a cambio. Fíjate si ganas tiempo para desarrollar piezas, abres líneas o presionas un punto débil.'],
      ['¿Puedo cambiar el idioma?', 'Sí. Elige un idioma en el tablero. Tu progreso queda guardado en este navegador y puedes seguir jugando.'],
    ],
    more: 'Seguir practicando ajedrez',
    links: ['Estudiar conceptos', 'Resolver mates', 'Practicar tácticas', 'Jugar aperturas', 'Explorar gambitos', 'Practicar finales'],
  },
  it: {
    app: 'Missione Elo',
    title: 'Test Elo di scacchi',
    intro: 'Scopri il tuo livello con 14–40 sfide che si adattano al tuo gioco. Gratis, senza limiti di tempo né registrazione.',
    trail: 'Percorso di navigazione',
    crumbs: ['Strumenti', 'Scacchi', 'Test Elo'],
    rating: 'Come faccio a sapere qual è il mio Elo?',
    lookup: 'Per i tornei validi per il rating, cerca il tuo nome nella lista FIDE. Se giochi online, controlla il profilo per la cadenza che usi. Se non hai ancora un punteggio, prova il test qui sopra.',
    references: ['Classifica FIDE', 'Come funziona il punteggio su Lichess', 'Problemi di Lichess'],
    method: 'Come stimiamo il tuo livello',
    scoring: 'La stima tiene conto della difficoltà delle posizioni nuove e di come le risolvi senza aiuto. Una variante completa conta come una risposta. I pesi sono provvisori.',
    skills: [
      ['Tattica', 'Guadagna materiale o trova il matto.'],
      ['Strategia', 'Migliora un pezzo o controlla il centro.'],
      ['Alla cieca', 'Immagina le mosse con i pezzi nascosti.'],
    ],
    result: 'La stima arrotondata e il margine indicativo ti aiutano a scegliere cosa allenare. La scala non è ancora calibrata sui risultati di partite reali. Il tuo Elo ufficiale e i punteggi online possono essere diversi.',
    faq: 'Domande frequenti',
    questions: [
      ['È il mio punteggio FIDE, Chess.com o Lichess?', 'No. Questa stima si basa su esercizi. I punteggi ufficiali e online dipendono dalle partite contro altri giocatori e seguono scale diverse.'],
      ['Quante sfide ci sono nel test Elo?', 'Inizi con 14 sfide. Se risolvi abbastanza posizioni senza aiuto, lo stesso test si estende a 20, poi a 30 e fino a 40 sfide. Per raggiungere le ultime fasi devi giocare sulla scacchiera.'],
      ['Perché una stima alta richiede più sfide?', 'Nelle posizioni difficili devi trovare un buon piano e calcolare varianti complete sulla scacchiera. Prima di mostrare una stima alta aspettiamo che tu dimostri entrambe le abilità.'],
      ['Perché non vedo un punteggio?', 'Se usi un aiuto o riguardi i pezzi nascosti, quella risposta non entra nella stima. Se mancano dati sulle tue abilità o il risultato può dipendere dal caso, vedrai il profilo per abilità.'],
      ['Cosa farò sulla scacchiera?', 'Riconosci un motivo tattico, valuta una mossa o scegli un piano per migliorare un pezzo mal piazzato. Nelle prove di calcolo giochi una variante e cerchi come proseguire dopo la risposta dell’avversario.'],
      ['Devo conoscere i nomi delle aperture?', 'No. Puoi riconoscere un’apertura o giocarne le mosse iniziali. Il repertorio ha un profilo a parte. Ricordare un nome non dà punti Elo.'],
      ['Come vengono valutati i gambetti?', 'Puoi riconoscere un gambetto, offrire un pedone o capire cosa ottieni in cambio. Cerca un vantaggio di sviluppo, linee aperte o pressione su un punto debole.'],
      ['Posso cambiare lingua?', 'Sì. Scegli la lingua sulla scacchiera e continua a giocare. I progressi restano in questo browser.'],
    ],
    more: 'Continua ad allenarti',
    links: ['Studia i principi', 'Trova il matto', 'Allenati con la tattica', 'Gioca le aperture', 'Esplora i gambetti', 'Allenati nei finali'],
  },
  fr: {
    app: 'Mission Elo',
    title: 'Test Elo aux échecs',
    intro: 'Découvre ton niveau avec 14 à 40 défis qui s’adaptent à ton jeu. Gratuit, sans chronomètre ni inscription.',
    trail: 'Fil d’Ariane',
    crumbs: ['Outils', 'Échecs', 'Test Elo'],
    rating: 'Comment connaître mon classement Elo ?',
    lookup: 'Si tu joues en tournoi officiel, cherche ton nom dans la liste de la FIDE. En ligne, consulte ton profil selon la cadence de jeu. Si tu n’as pas encore de classement, essaie le test ci-dessus.',
    references: ['Classement FIDE', 'Le classement sur Lichess', 'Problèmes de Lichess'],
    method: 'Comment estime-t-on ton niveau ?',
    scoring: 'L’estimation tient compte de la difficulté des positions inédites et de tes réponses sans aide. Une variante complète compte pour une seule réponse. Les pondérations sont provisoires.',
    skills: [
      ['Tactique', 'Gagne du matériel ou trouve un mat.'],
      ['Stratégie', 'Améliore une pièce ou contrôle le centre.'],
      ['À l’aveugle', 'Imagine les coups quand les pièces sont cachées.'],
    ],
    result: 'L’estimation arrondie et la marge indicative t’aident à choisir les compétences à travailler. Cette échelle n’a pas encore été étalonnée sur des parties réelles. Ton Elo officiel et tes classements en ligne peuvent différer.',
    faq: 'Questions fréquentes',
    questions: [
      ['Est-ce mon classement FIDE, Chess.com ou Lichess ?', 'Non. Cette estimation repose sur des exercices. Les classements dépendent des parties jouées contre des adversaires et utilisent des échelles différentes.'],
      ['Combien de défis comporte le test Elo ?', 'Tu commences par 14 défis. Si tu résous assez de positions sans aide, le même test passe à 20, puis à 30 et jusqu’à 40 défis. Pour atteindre les dernières étapes, tu dois jouer sur l’échiquier.'],
      ['Pourquoi une estimation élevée demande-t-elle plus de défis ?', 'Dans les positions difficiles, il faut trouver un bon plan et calculer des variantes entières sur l’échiquier. On attend que tu montres ces deux compétences avant de proposer une estimation élevée.'],
      ['Pourquoi mon score ne s’affiche-t-il pas ?', 'Si tu utilises un indice ou regardes de nouveau les pièces cachées, ta réponse est exclue du calcul. Si les données manquent ou si le hasard peut expliquer tes réussites, tu verras ton profil par compétence.'],
      ['Que vais-je faire sur l’échiquier ?', 'Repère un motif tactique, évalue un coup ou choisis un plan pour améliorer la position d’une pièce. Dans les exercices de calcul, tu joues une variante et tu cherches comment continuer après la réponse adverse.'],
      ['Dois-je connaître les noms des ouvertures ?', 'Non. Tu peux avoir à reconnaître une ouverture ou à jouer ses premiers coups. Ton répertoire a son propre profil. Retenir un nom ne rapporte aucun point Elo.'],
      ['Comment évaluez-vous les gambits ?', 'Tu peux reconnaître un gambit, offrir un pion ou évaluer ce que tu obtiens en échange. Cherche une avance de développement, des lignes ouvertes ou une pression sur un point faible.'],
      ['Puis-je changer de langue ?', 'Oui. Choisis ta langue sur l’échiquier et poursuis ta partie. Ta progression reste dans ce navigateur.'],
    ],
    more: 'Poursuivre l’entraînement',
    links: ['Étudier les principes', 'Trouver des mats', 'Travailler la tactique', 'Jouer les ouvertures', 'Explorer les gambits', 'Travailler les finales'],
  },
  pt: {
    app: 'Missão Elo',
    title: 'Teste de Elo no xadrez',
    intro: 'Descubra seu nível com 14 a 40 desafios que se adaptam ao seu jogo. Grátis, sem relógio nem cadastro.',
    trail: 'Caminho de navegação',
    crumbs: ['Ferramentas', 'Xadrez', 'Teste de Elo'],
    rating: 'Como descubro meu Elo no xadrez?',
    lookup: 'Se você joga torneios válidos para o rating, procure seu nome na lista da FIDE. Para partidas online, confira seu perfil no ritmo de jogo escolhido. Se ainda não tem pontuação, faça o teste acima.',
    references: ['Ranking da FIDE', 'Como o Lichess calcula o rating', 'Problemas do Lichess'],
    method: 'Como estimamos seu nível',
    scoring: 'A estimativa leva em conta a dificuldade das posições novas e como você as resolve sem ajuda. Uma variante completa conta como uma resposta. Os pesos são provisórios.',
    skills: [
      ['Tática', 'Ganhe material ou encontre um mate.'],
      ['Estratégia', 'Melhore uma peça ou controle o centro.'],
      ['Às cegas', 'Imagine os lances com as peças escondidas.'],
    ],
    result: 'A estimativa arredondada e a margem aproximada ajudam a escolher o que treinar. A escala ainda não foi calibrada com partidas reais. Seu Elo oficial e suas pontuações online podem ser diferentes.',
    faq: 'Perguntas frequentes',
    questions: [
      ['Esse é meu rating da FIDE, do Chess.com ou do Lichess?', 'Não. O teste usa exercícios para estimar seu nível. Os ratings dependem de partidas contra outros jogadores e usam escalas diferentes.'],
      ['Quantos desafios tem o teste de Elo?', 'Você começa com 14 desafios. Se resolver posições suficientes sem ajuda, o mesmo teste passa para 20, depois 30 e até 40 desafios. Para chegar às últimas etapas, você precisa jogar no tabuleiro.'],
      ['Por que uma estimativa alta exige mais desafios?', 'Nas posições difíceis, você precisa encontrar bons planos e calcular variantes completas no tabuleiro. Só mostramos uma estimativa alta quando você demonstra as duas habilidades.'],
      ['Por que não apareceu uma pontuação?', 'Se usar uma dica ou olhar as peças escondidas de novo, essa resposta fica fora do cálculo. Se faltarem dados sobre suas habilidades ou o acaso puder explicar seus acertos, você verá seu perfil por habilidade.'],
      ['O que vou fazer no tabuleiro?', 'Identifique um padrão tático, avalie um lance ou escolha um plano para melhorar uma peça mal colocada. Nos desafios de cálculo, jogue uma variante e descubra como continuar após a resposta do adversário.'],
      ['Preciso saber os nomes das aberturas?', 'Não. Você pode reconhecer uma abertura ou jogar seus primeiros lances. Seu repertório tem um perfil à parte. Lembrar um nome não rende pontos de Elo.'],
      ['Como os gambitos são avaliados?', 'Você pode reconhecer um gambito, oferecer um peão ou avaliar o que ganha em troca. Procure uma vantagem de desenvolvimento, linhas abertas ou pressão sobre um ponto fraco.'],
      ['Posso mudar o idioma?', 'Sim. Escolha o idioma no tabuleiro e continue jogando. Seu progresso fica salvo neste navegador.'],
    ],
    more: 'Continue praticando xadrez',
    links: ['Estudar princípios', 'Resolver mates', 'Treinar tática', 'Jogar aberturas', 'Explorar gambitos', 'Treinar finais'],
  },
  de: {
    app: 'Elo-Mission',
    title: 'Elo-Test für Schach',
    intro: 'Schätze deine Spielstärke mit 14 bis 40 Aufgaben ein, die sich an dein Spiel anpassen. Kostenlos, ohne Zeitdruck und Anmeldung.',
    trail: 'Seitenpfad',
    crumbs: ['Werkzeuge', 'Schach', 'Elo-Test'],
    rating: 'Wie finde ich meine Elo-Zahl heraus?',
    lookup: 'Wenn du gewertete Turniere spielst, suche deinen Namen in der FIDE-Liste. Online findest du deine Zahl im Profil unter der jeweiligen Bedenkzeit. Hast du noch keine Wertung, probiere den Test oben aus.',
    references: ['FIDE-Rangliste', 'Wertungen auf Lichess', 'Lichess-Aufgaben'],
    method: 'So entsteht die Schätzung',
    scoring: 'Für die Schätzung zählen die Schwierigkeit neuer Stellungen und deine Antworten ohne Hilfe. Eine vollständige Variante zählt als eine Antwort. Die Gewichtung ist vorläufig.',
    skills: [
      ['Taktik', 'Gewinne Material oder setze matt.'],
      ['Strategie', 'Verbessere eine Figur oder kontrolliere das Zentrum.'],
      ['Blindspiel', 'Stell dir Züge vor, wenn die Figuren ausgeblendet sind.'],
    ],
    result: 'Der gerundete Schätzwert und seine ungefähre Spanne helfen dir bei der Trainingswahl. Die Skala wurde noch nicht mit echten Partieergebnissen abgeglichen. Deine offizielle Elo-Zahl und deine Online-Wertungen können voneinander abweichen.',
    faq: 'Häufige Fragen',
    questions: [
      ['Ist das meine Wertung bei der FIDE, auf Chess.com oder auf Lichess?', 'Nein. Die Schätzung beruht auf Aufgaben. Für deine Wertung zählen Partien gegen andere Spieler. Die Skalen unterscheiden sich.'],
      ['Wie viele Aufgaben hat der Elo-Test?', 'Du startest mit 14 Aufgaben. Löst du genug Stellungen ohne Hilfe, verlängert sich derselbe Test auf 20, dann auf 30 und bis zu 40 Aufgaben. Für die letzten Stufen musst du Züge auf dem Brett spielen.'],
      ['Warum brauche ich für eine hohe Schätzung mehr Aufgaben?', 'In schwierigen Stellungen musst du gute Pläne finden und ganze Varianten am Brett berechnen. Erst wenn du beides gezeigt hast, geben wir eine hohe Schätzung ab.'],
      ['Warum sehe ich keine Zahl?', 'Aufgaben mit Tipps oder einem zweiten Blick auf verdeckte Figuren zählen nicht für die Schätzung. Bei zu wenigen Daten oder wenn Raten das Ergebnis erklären könnte, siehst du dein Profil nach Bereichen.'],
      ['Was mache ich auf dem Brett?', 'Erkenne ein taktisches Motiv, beurteile einen Zug oder finde einen Plan für eine schlecht stehende Figur. Bei Rechenaufgaben spielst du eine Variante und suchst nach der gegnerischen Antwort die Fortsetzung.'],
      ['Muss ich die Namen der Eröffnungen kennen?', 'Nein. Du kannst eine Eröffnung erkennen oder ihre ersten Züge spielen. Dein Repertoire hat ein eigenes Profil. Für einen Namen gibt es keine Elo-Punkte.'],
      ['Wie werden Gambits geprüft?', 'Erkenne ein Gambit, biete einen Bauern an oder beurteile, was du für das Opfer bekommst. Achte auf Entwicklungsvorsprung, offene Linien oder Druck auf eine Schwäche.'],
      ['Kann ich die Sprache wechseln?', 'Ja. Wähle die Sprache am Brett und spiele weiter. Dein Fortschritt bleibt in diesem Browser gespeichert.'],
    ],
    more: 'Weiter Schach üben',
    links: ['Grundlagen lernen', 'Mattaufgaben lösen', 'Taktik üben', 'Eröffnungen spielen', 'Gambits entdecken', 'Endspiele üben'],
  },
  ru: {
    app: 'Миссия Эло',
    title: 'Тест на рейтинг Эло в шахматах',
    intro: 'Оцени свою силу игры за 14–40 заданий. Тест подстраивается под тебя. Бесплатно, без таймера и регистрации.',
    trail: 'Путь к странице',
    crumbs: ['Инструменты', 'Шахматы', 'Тест Эло'],
    rating: 'Как узнать свой рейтинг Эло в шахматах?',
    lookup: 'Если играешь в турнирах с обсчётом рейтинга, найди своё имя в списке ФИДЕ. Если играешь онлайн, выбери нужный контроль времени в профиле. Если рейтинга пока нет, пройди тест выше.',
    references: ['Рейтинг ФИДЕ', 'Как устроен рейтинг на Lichess', 'Задачи Lichess'],
    method: 'Как мы оцениваем твой уровень',
    scoring: 'Мы учитываем сложность новых позиций и то, как ты решаешь их без подсказок. Целый вариант считается одним ответом. Вес каждого навыка пока предварительный.',
    skills: [
      ['Тактика', 'Выиграй материал или поставь мат.'],
      ['Стратегия', 'Улучши положение фигуры или возьми центр под контроль.'],
      ['Вслепую', 'Представь ходы, когда фигуры скрыты.'],
    ],
    result: 'Округлённая оценка и примерный разброс помогут выбрать тему для тренировки. Шкалу ещё не сверяли с результатами реальных партий. Официальный рейтинг Эло и рейтинги на разных сайтах могут отличаться.',
    faq: 'Частые вопросы',
    questions: [
      ['Это мой рейтинг ФИДЕ, Chess.com или Lichess?', 'Нет. Тест оценивает уровень по решению задач. Рейтинги зависят от результатов партий с другими игроками, и в каждой системе своя шкала.'],
      ['Сколько заданий в тесте на рейтинг Эло?', 'Вначале их 14. Если решишь достаточно задач без помощи, в том же тесте станет 20 заданий, затем 30 и до 40. Чтобы пройти на последние этапы, нужно делать ходы на доске.'],
      ['Почему для высокой оценки нужно больше задач?', 'В сложных позициях нужно находить хорошие планы и рассчитывать варианты на доске до конца. Высокая оценка появится, когда ты покажешь оба навыка.'],
      ['Почему я не вижу числовой оценки?', 'Если взять подсказку или снова посмотреть на скрытые фигуры, ответ не войдёт в расчёт. Если данных по навыкам мало или результат можно объяснить угадыванием, ты увидишь свой профиль по навыкам.'],
      ['Что нужно делать на доске?', 'Распознай тактический приём, оцени ход или выбери план, чтобы улучшить положение фигуры. В задачах на расчёт вариантов делай ходы и ищи продолжение после ответа соперника.'],
      ['Обязательно знать названия дебютов?', 'Нет. В заданиях нужно узнать дебют или сыграть его первые ходы. Для репертуара есть отдельный профиль. Знание названия не даёт очков Эло.'],
      ['Как проверяется знание гамбитов?', 'Узнай гамбит, предложи пешку в жертву или оцени компенсацию. Обрати внимание на опережение в развитии, открытые линии и давление на слабый пункт.'],
      ['Можно ли сменить язык?', 'Да. Выбери язык на доске и продолжай игру. Прогресс сохраняется в этом браузере.'],
    ],
    more: 'Продолжить тренировку',
    links: ['Изучить принципы', 'Найти мат', 'Тренировать тактику', 'Разыграть дебюты', 'Изучить гамбиты', 'Тренировать эндшпили'],
  },
  ja: {
    app: 'Eloクエスト',
    title: 'チェスのEloレベルテスト',
    intro: '実力に合わせて14〜40問に変わるチェスのレベルテスト。無料で、時間制限も登録もありません。',
    trail: 'パンくずリスト',
    crumbs: ['ツール', 'チェス', 'Eloテスト'],
    rating: '自分のチェスのEloレーティングを知るには？',
    lookup: '公式大会に出たことがあれば、FIDEのリストで名前を検索しよう。オンラインではプロフィールで持ち時間ごとのレーティングを確認できます。まだレーティングがない人は上のテストを試してね。',
    references: ['FIDEのランキング', 'Lichessのレーティングの仕組み', 'Lichessのパズル'],
    method: 'レベルの推定方法',
    scoring: '初めて見る局面の難しさと、ヒントなしで答えた結果からレベルを推定します。連続した手順はまとめて1問と数えます。各分野の比重は暫定的なものです。',
    skills: [
      ['戦術', '駒得やチェックメイトを狙おう。'],
      ['戦略', '駒の位置を改善したり、中央を支配したりしよう。'],
      ['目隠し', '駒を隠した状態で動きを思い浮かべよう。'],
    ],
    result: '丸めた推定値とおおよその幅は、練習内容を選ぶための目安です。実戦の結果を使った調整はまだ行っていません。公式Eloと各サイトのレーティングは異なることがあります。',
    faq: 'よくある質問',
    questions: [
      ['FIDE、Chess.com、Lichessのレーティングと同じですか？', 'いいえ。このテストでは問題の解き方から実力を推定します。各レーティングは実際の対局結果に基づいており、基準もそれぞれ異なります。'],
      ['Eloテストは何問あるの？', 'まずは14問。自力で正解を重ねると、同じテストが20問、30問、最大40問まで延びます。最後のステージに進むには盤上で実際に駒を動かす必要があります。'],
      ['高い推定値を出すのに多くの問題が必要なのはなぜ？', '難しい局面でよい作戦を立てられるか、盤上で一連の手順を最後まで読めるかを確かめます。両方の力を発揮できたときに高い推定値を表示します。'],
      ['推定値が表示されないのはなぜ？', 'ヒントを使ったり隠れた駒をもう一度見たりした問題は推定に含めません。分野ごとのデータが足りない場合や偶然の正解でも説明できる場合は、分野別の結果を表示します。'],
      ['盤上で何をするの？', '戦術のパターンを見抜く、指し手を評価する、働きの悪い駒を活用する計画を選ぶなどの問題が出ます。先を読む問題では、実際に指して相手の応手を見たら、次の手を探そう。'],
      ['オープニングの名前を覚える必要はある？', 'いいえ。オープニングを見分けたり、序盤の手順を指したりします。レパートリーの結果は別に表示され、名前を覚えてもEloの加点にはなりません。'],
      ['ギャンビットでは何を問われるの？', 'ギャンビットを見分けたり、ポーンを差し出したり、その代わりに何を得られるかを考えます。駒の展開で先行できるか、ラインが開くか、弱点を攻められるかに注目しよう。'],
      ['言語を変えられる？', 'はい。盤面の言語を選び直して、そのまま続けられます。進み具合はこのブラウザに保存されます。'],
    ],
    more: 'チェスの練習を続ける',
    links: ['基本を学ぶ', 'メイトを探す', '戦術を練習する', 'オープニングを指す', 'ギャンビットを学ぶ', '終盤を練習する'],
  },
  ko: {
    app: 'Elo 미션',
    title: '체스 Elo 레벨 테스트',
    intro: '실력에 맞춰 14~40문제로 달라지는 체스 테스트예요. 회원 가입 없이 무료로 풀 수 있고 시간제한도 없어요.',
    trail: '현재 위치',
    crumbs: ['도구', '체스', 'Elo 테스트'],
    rating: '내 체스 Elo 레이팅은 어떻게 확인하나요?',
    lookup: '공식 레이팅이 반영되는 대회에 참가했다면 FIDE 명단에서 이름을 찾아보세요. 온라인에서는 프로필에서 시간 설정별 레이팅을 확인하세요. 아직 레이팅이 없다면 위 테스트를 해 보세요.',
    references: ['FIDE 레이팅', 'Lichess 레이팅 안내', 'Lichess 퍼즐'],
    method: '실력을 추정하는 방법',
    scoring: '처음 보는 포지션에서 도움 없이 푼 결과와 문제의 난이도를 반영해요. 여러 수가 이어지는 진행도 한 문제로 계산해요. 영역별 비중은 잠정적으로 정한 값이에요.',
    skills: [
      ['전술', '기물 이득을 얻거나 체크메이트를 찾아보세요.'],
      ['전략', '기물의 위치를 개선하거나 중앙을 장악해 보세요.'],
      ['눈가림', '기물을 가리고 수를 머릿속으로 그려 보세요.'],
    ],
    result: '반올림한 추정치와 대략적인 범위는 연습할 내용을 고르는 데 도움이 돼요. 아직 실제 경기 결과에 맞춰 보정한 값은 아니에요. 공식 Elo와 사이트별 레이팅은 서로 다를 수 있어요.',
    faq: '자주 묻는 질문',
    questions: [
      ['FIDE, Chess.com, Lichess 레이팅과 같은가요?', '아니요. 이 테스트는 문제 풀이를 바탕으로 실력을 추정해요. 실제 레이팅은 다른 사람과의 경기 결과에 따라 정해지고 평가 기준도 서로 달라요.'],
      ['Elo 테스트는 몇 문제인가요?', '14문제로 시작해요. 도움 없이 충분히 많은 문제를 맞히면 같은 테스트가 20문제, 30문제, 최대 40문제까지 이어져요. 마지막 단계에 도달하려면 보드에서 직접 수를 둬야 해요.'],
      ['높은 추정치를 내려면 왜 더 많은 문제가 필요한가요?', '어려운 포지션에서 좋은 계획을 세우고 보드에서 수순을 끝까지 읽을 수 있는지 확인해요. 두 능력을 모두 보여 주면 높은 추정치를 제시할 수 있어요.'],
      ['추정치가 왜 안 보이나요?', '힌트를 쓰거나 가려진 기물을 다시 본 문제는 계산에서 제외해요. 영역별 자료가 부족하거나 우연히 맞혔을 가능성이 크면 영역별 결과를 보여 드려요.'],
      ['보드에서 무엇을 하나요?', '전술 패턴을 찾고, 수를 평가하고, 위치가 좋지 않은 기물을 활용할 계획을 골라 보세요. 수읽기 문제에서는 직접 수를 두고 상대의 응수에 이어 둘 수를 찾아요.'],
      ['오프닝 이름을 알아야 하나요?', '아니요. 오프닝을 알아보거나 첫 몇 수를 직접 두는 문제가 나와요. 레퍼토리 결과는 따로 보여 드려요. 이름을 기억해도 Elo 점수가 오르지는 않아요.'],
      ['갬빗은 어떻게 평가하나요?', '갬빗을 알아보거나 폰을 내주고 무엇을 얻을 수 있는지 판단해요. 기물 전개에서 앞설 수 있는지, 공격로가 열리는지, 약점을 압박할 수 있는지 살펴보세요.'],
      ['언어를 바꿀 수 있나요?', '네. 보드에서 언어를 선택하고 계속 플레이하세요. 진행 상황은 이 브라우저에 저장돼요.'],
    ],
    more: '체스 연습 계속하기',
    links: ['기본 원칙 배우기', '체크메이트 찾기', '전술 연습하기', '오프닝 두기', '갬빗 살펴보기', '엔드게임 연습하기'],
  },
} satisfies Record<string, Guide>

export type EloLanguage = keyof typeof guides

export function isEloLanguage(language: unknown): language is EloLanguage {
  return typeof language === 'string' && Object.hasOwn(guides, language)
}

export function eloTitle(language: EloLanguage) {
  const { title, app } = guides[language]
  return `${title} | ${app} · WeLearn`
}
