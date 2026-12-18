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
  links: Three
}

// The default copy is also used in the server-rendered metadata and FAQ.
export const guides = {
  en: {
    app: 'Elo Quest',
    title: 'Chess Elo test',
    intro: 'Estimate your chess level in 15 challenges. Play for free, with no clock or sign-up.',
    trail: 'Breadcrumbs',
    crumbs: ['Tools', 'Chess', 'Elo test'],
    rating: 'How do I find my chess Elo rating?',
    lookup: 'For rated tournaments, look up your name on the FIDE list. Online, check your profile for the time control you play. If you don’t have a rating yet, try the test above.',
    references: ['FIDE ratings', 'How ratings work on Lichess', 'Lichess puzzles'],
    method: 'How the estimate works',
    scoring: 'You get 15 of 100 challenges, five per skill. Each has four choices. We consider difficulty and your answers to new positions without help. The weights are provisional.',
    skills: [
      ['Tactics', 'Win material or find checkmate.'],
      ['Strategy', 'Improve a piece or control the center.'],
      ['Blindfold', 'Picture moves with the pieces hidden.'],
    ],
    result: 'The rounded estimate and margin help you choose what to practice. They haven’t been calibrated against real game results. Your actual rating may fall outside that margin.',
    faq: 'Frequently asked questions',
    questions: [
      ['Is this my FIDE, Chess.com or Lichess rating?', 'No. This is a practice estimate based on puzzles. Ratings on those platforms come from games against other players, and the scales differ.'],
      ['What happens if I miss or ask for a hint?', 'A correct answer raises that skill by one level, up to level 5. A miss keeps the level. Hints and peeks let you earn stars, but those answers don’t count toward your estimate.'],
      ['Why didn’t I get a number?', 'You need at least nine new, unassisted answers, including three in tactics, three in strategy and two in blindfold play. If guessing could explain the score or your skills differ too much, you’ll see a skill profile instead.'],
      ['What is free play?', 'Play three positions as White and three as Black without choices or hints. Finish all six to update your tactical estimate. Each full line counts once.'],
      ['What are the eight challenges in Skills?', 'Spot three patterns, judge two moves and solve three mates in one to five moves. Only the new mate problems count toward tactics once you finish the set.'],
      ['Do openings affect my score?', 'Openings are separate practice. Play three moves as White in the Italian Game or as Black in the Caro-Kann, French Defense or Sicilian Dragon.'],
      ['Can I change languages?', 'Yes. Choose a language on the board. Your progress stays in this browser, so you can switch back and keep playing.'],
    ],
    more: 'Keep practicing chess',
    links: ['Study chess principles', 'Solve checkmates', 'Practice tactics'],
  },
  es: {
    app: 'Misión Elo',
    title: 'Test de Elo de ajedrez',
    intro: 'Estima tu nivel de ajedrez en 15 retos. Gratis, sin reloj ni registro.',
    trail: 'Ruta de navegación',
    crumbs: ['Herramientas', 'Ajedrez', 'Test de Elo'],
    rating: '¿Cómo saber cuánto Elo tengo en ajedrez?',
    lookup: 'Si juegas torneos puntuables, busca tu nombre en la lista de la FIDE. En línea, consulta tu perfil según el ritmo de juego. Si aún no tienes puntuación, prueba el test de arriba.',
    references: ['Lista oficial de la FIDE', 'Cómo puntúa Lichess', 'Problemas de Lichess'],
    method: 'Cómo se estima tu nivel',
    scoring: 'Juegas 15 retos de un banco de 100, cinco por habilidad. Cada uno ofrece cuatro opciones. Se tienen en cuenta la dificultad y tus respuestas a posiciones nuevas sin ayuda. Los pesos son provisionales.',
    skills: [
      ['Táctica', 'Gana material o encuentra un mate.'],
      ['Posición', 'Mejora una pieza o controla el centro.'],
      ['A ciegas', 'Imagina jugadas con las piezas ocultas.'],
    ],
    result: 'La estimación redondeada y el margen orientativo te ayudan a decidir qué practicar. La escala aún no se ha calibrado con partidas reales y no predice tu Elo oficial. Tu puntuación puede cambiar entre plataformas.',
    faq: 'Preguntas frecuentes',
    questions: [
      ['¿Es mi Elo de la FIDE, Chess.com o Lichess?', 'No. El test estima tu nivel a partir de ejercicios. Cada sistema de puntuación usa tus partidas contra otros jugadores y tiene su propia escala.'],
      ['¿Qué pasa si fallo o pido una pista?', 'Cada acierto sube un nivel en esa habilidad hasta el quinto. Si fallas, mantienes el nivel. Con pistas o al volver a mirar puedes ganar estrellas, pero esa respuesta queda fuera del cálculo.'],
      ['¿Por qué no veo una cifra?', 'Necesitas al menos nueve respuestas nuevas sin ayuda, con tres de táctica, tres de posición y dos de visión. Si el azar puede explicar el resultado o tus habilidades difieren mucho, verás solo tu perfil.'],
      ['¿Cómo funciona el juego libre?', 'Juega tres posiciones con blancas y tres con negras, sin opciones ni pistas. Al terminar las seis se revisa la estimación táctica. Cada variante completa cuenta una vez.'],
      ['¿Qué incluyen los ocho retos extra?', 'Reconoce tres patrones, evalúa dos jugadas y resuelve tres mates de una a cinco jugadas. Solo los mates nuevos cuentan para la táctica al terminar el bloque.'],
      ['¿Las aperturas afectan mi puntuación?', 'Se practican aparte. Juega tres movimientos con blancas en la italiana o con negras en la Caro-Kann, la francesa o el Dragón de la siciliana.'],
      ['¿Puedo cambiar el idioma?', 'Sí. Elige un idioma en el tablero. Tu progreso queda guardado en este navegador y puedes seguir jugando.'],
    ],
    more: 'Seguir practicando ajedrez',
    links: ['Estudiar conceptos', 'Resolver mates', 'Practicar tácticas'],
  },
  it: {
    app: 'Missione Elo',
    title: 'Test Elo di scacchi',
    intro: 'Stima il tuo livello con 15 sfide gratuite, senza limiti di tempo né registrazione.',
    trail: 'Percorso di navigazione',
    crumbs: ['Strumenti', 'Scacchi', 'Test Elo'],
    rating: 'Come faccio a sapere qual è il mio Elo?',
    lookup: 'Per i tornei validi per il rating, cerca il tuo nome nella lista FIDE. Se giochi online, controlla il profilo per la cadenza che usi. Se non hai ancora un punteggio, prova il test qui sopra.',
    references: ['Classifica FIDE', 'Come funziona il punteggio su Lichess', 'Problemi di Lichess'],
    method: 'Come stimiamo il tuo livello',
    scoring: 'Affronti 15 sfide su 100, cinque per abilità. Ogni sfida ha quattro opzioni. Contano la difficoltà e le risposte date senza aiuto in posizioni nuove. I pesi sono provvisori.',
    skills: [
      ['Tattica', 'Guadagna materiale o trova il matto.'],
      ['Strategia', 'Migliora un pezzo o controlla il centro.'],
      ['Alla cieca', 'Immagina le mosse con i pezzi nascosti.'],
    ],
    result: 'La stima arrotondata e il margine indicativo ti aiutano a scegliere cosa allenare. La scala non è ancora calibrata sui risultati di partite reali. Il tuo Elo ufficiale e i punteggi online possono essere diversi.',
    faq: 'Domande frequenti',
    questions: [
      ['È il mio punteggio FIDE, Chess.com o Lichess?', 'No. Questa stima si basa su esercizi. I punteggi ufficiali e online dipendono dalle partite contro altri giocatori e seguono scale diverse.'],
      ['Cosa succede se sbaglio o chiedo un aiuto?', 'Ogni risposta corretta ti fa salire di un livello in quell’abilità fino al quinto. Se sbagli, mantieni il livello. Con un aiuto o una seconda occhiata guadagni stelle, ma la risposta è esclusa dalla stima.'],
      ['Perché non vedo un punteggio?', 'Servono almeno nove risposte nuove senza aiuto, di cui tre di tattica, tre di strategia e due di gioco alla cieca. Se il caso può spiegare il risultato o le abilità sono troppo diverse, vedi solo il profilo.'],
      ['Come funziona il gioco libero?', 'Gioca tre posizioni con il Bianco e tre con il Nero, senza opzioni né aiuti. Completa tutte e sei per aggiornare la stima tattica. Ogni variante completa conta una volta.'],
      ['Quali sono le otto sfide di abilità?', 'Riconosci tre schemi, valuta due mosse e risolvi tre matti da una a cinque mosse. Alla fine contano per la tattica solo i nuovi problemi di matto.'],
      ['Le aperture influiscono sul punteggio?', 'Le aperture sono un allenamento a parte. Gioca tre mosse con il Bianco nella partita italiana o con il Nero nella Caro-Kann, nella francese o nella variante del Dragone della siciliana.'],
      ['Posso cambiare lingua?', 'Sì. Scegli la lingua sulla scacchiera e continua a giocare. I progressi restano in questo browser.'],
    ],
    more: 'Continua ad allenarti',
    links: ['Studia i principi', 'Trova il matto', 'Allenati con la tattica'],
  },
  fr: {
    app: 'Mission Elo',
    title: 'Test Elo aux échecs',
    intro: 'Estime ton niveau en 15 défis gratuits, sans chronomètre ni inscription.',
    trail: 'Fil d’Ariane',
    crumbs: ['Outils', 'Échecs', 'Test Elo'],
    rating: 'Comment connaître mon classement Elo ?',
    lookup: 'Si tu joues en tournoi officiel, cherche ton nom dans la liste de la FIDE. En ligne, consulte ton profil selon la cadence de jeu. Si tu n’as pas encore de classement, essaie le test ci-dessus.',
    references: ['Classement FIDE', 'Le classement sur Lichess', 'Problèmes de Lichess'],
    method: 'Comment estime-t-on ton niveau ?',
    scoring: 'Tu relèves 15 défis parmi 100, cinq par compétence. Chaque défi propose quatre choix. La difficulté et tes réponses sans aide sur des positions inédites comptent. Les pondérations sont provisoires.',
    skills: [
      ['Tactique', 'Gagne du matériel ou trouve un mat.'],
      ['Stratégie', 'Améliore une pièce ou contrôle le centre.'],
      ['À l’aveugle', 'Imagine les coups quand les pièces sont cachées.'],
    ],
    result: 'L’estimation arrondie et la marge indicative t’aident à choisir les compétences à travailler. Cette échelle n’a pas encore été étalonnée sur des parties réelles. Ton Elo officiel et tes classements en ligne peuvent différer.',
    faq: 'Questions fréquentes',
    questions: [
      ['Est-ce mon classement FIDE, Chess.com ou Lichess ?', 'Non. Cette estimation repose sur des exercices. Les classements dépendent des parties jouées contre des adversaires et utilisent des échelles différentes.'],
      ['Et si je me trompe ou demande un indice ?', 'Chaque bonne réponse fait gagner un niveau dans cette compétence jusqu’au niveau 5. Une erreur ne change pas ton niveau. Avec un indice ou un second regard, tu peux gagner des étoiles, mais la réponse est exclue du calcul.'],
      ['Pourquoi mon score ne s’affiche-t-il pas ?', 'Il faut au moins neuf réponses sans aide sur de nouvelles positions, dont trois en tactique, trois en stratégie et deux à l’aveugle. Si le hasard peut expliquer le résultat ou si les écarts sont trop grands, seul ton profil apparaît.'],
      ['Comment fonctionne le jeu libre ?', 'Joue trois positions avec les blancs et trois avec les noirs, sans choix proposés ni indices. Termine les six pour actualiser ton estimation tactique. Chaque variante complète compte une fois.'],
      ['En quoi consistent les huit défis complémentaires ?', 'Reconnais trois motifs, évalue deux coups et résous trois mats en un à cinq coups. À la fin, seuls les nouveaux problèmes de mat comptent pour la tactique.'],
      ['Les ouvertures comptent-elles dans mon score ?', 'C’est un entraînement à part. Joue trois coups avec les blancs dans la partie italienne ou avec les noirs dans la Caro-Kann, la française ou la variante du Dragon de la sicilienne.'],
      ['Puis-je changer de langue ?', 'Oui. Choisis ta langue sur l’échiquier et poursuis ta partie. Ta progression reste dans ce navigateur.'],
    ],
    more: 'Poursuivre l’entraînement',
    links: ['Étudier les principes', 'Trouver des mats', 'Travailler la tactique'],
  },
  pt: {
    app: 'Missão Elo',
    title: 'Teste de Elo no xadrez',
    intro: 'Estime seu nível em 15 desafios gratuitos, sem relógio nem cadastro.',
    trail: 'Caminho de navegação',
    crumbs: ['Ferramentas', 'Xadrez', 'Teste de Elo'],
    rating: 'Como descubro meu Elo no xadrez?',
    lookup: 'Se você joga torneios válidos para o rating, procure seu nome na lista da FIDE. Para partidas online, confira seu perfil no ritmo de jogo escolhido. Se ainda não tem pontuação, faça o teste acima.',
    references: ['Ranking da FIDE', 'Como o Lichess calcula o rating', 'Problemas do Lichess'],
    method: 'Como estimamos seu nível',
    scoring: 'Você recebe 15 desafios de um banco de 100, cinco por habilidade. Cada um tem quatro opções. Consideramos a dificuldade e suas respostas sem ajuda em posições novas. Os pesos são provisórios.',
    skills: [
      ['Tática', 'Ganhe material ou encontre um mate.'],
      ['Estratégia', 'Melhore uma peça ou controle o centro.'],
      ['Às cegas', 'Imagine os lances com as peças escondidas.'],
    ],
    result: 'A estimativa arredondada e a margem aproximada ajudam a escolher o que treinar. A escala ainda não foi calibrada com partidas reais. Seu Elo oficial e suas pontuações online podem ser diferentes.',
    faq: 'Perguntas frequentes',
    questions: [
      ['Esse é meu rating da FIDE, do Chess.com ou do Lichess?', 'Não. O teste usa exercícios para estimar seu nível. Os ratings dependem de partidas contra outros jogadores e usam escalas diferentes.'],
      ['O que acontece se eu errar ou pedir uma dica?', 'Cada acerto aumenta um nível nessa habilidade até o nível 5. Se errar, você mantém o nível. Com dicas ou ao olhar de novo, você pode ganhar estrelas, mas a resposta fica fora do cálculo.'],
      ['Por que não apareceu uma pontuação?', 'São necessárias pelo menos nove respostas sem ajuda em posições novas, com três de tática, três de estratégia e duas às cegas. Se o acaso puder explicar o resultado ou as habilidades forem muito diferentes, você verá só o perfil.'],
      ['Como funciona o jogo livre?', 'Jogue três posições com as brancas e três com as pretas, sem opções nem dicas. Termine as seis para atualizar a estimativa tática. Cada sequência completa conta uma vez.'],
      ['Quais são os oito desafios de habilidade?', 'Identifique três padrões, avalie dois lances e resolva três mates de um a cinco lances. Ao final, só os novos problemas de mate contam para a tática.'],
      ['As aberturas afetam minha pontuação?', 'As aberturas são um treino à parte. Jogue três lances com as brancas na Italiana ou com as pretas na Caro-Kann, na Francesa ou na variante do Dragão da Siciliana.'],
      ['Posso mudar o idioma?', 'Sim. Escolha o idioma no tabuleiro e continue jogando. Seu progresso fica salvo neste navegador.'],
    ],
    more: 'Continue praticando xadrez',
    links: ['Estudar princípios', 'Resolver mates', 'Treinar tática'],
  },
  de: {
    app: 'Elo-Mission',
    title: 'Elo-Test für Schach',
    intro: 'Schätze deine Spielstärke mit 15 kostenlosen Aufgaben ein. Ohne Zeitdruck und Anmeldung.',
    trail: 'Seitenpfad',
    crumbs: ['Werkzeuge', 'Schach', 'Elo-Test'],
    rating: 'Wie finde ich meine Elo-Zahl heraus?',
    lookup: 'Wenn du gewertete Turniere spielst, suche deinen Namen in der FIDE-Liste. Online findest du deine Zahl im Profil unter der jeweiligen Bedenkzeit. Hast du noch keine Wertung, probiere den Test oben aus.',
    references: ['FIDE-Rangliste', 'Wertungen auf Lichess', 'Lichess-Aufgaben'],
    method: 'So entsteht die Schätzung',
    scoring: 'Du löst 15 von 100 Aufgaben, fünf pro Bereich. Jede hat vier Antwortmöglichkeiten. Es zählen die Schwierigkeit und deine Antworten auf neue Aufgaben ohne Hilfe. Die Gewichtung ist vorläufig.',
    skills: [
      ['Taktik', 'Gewinne Material oder setze matt.'],
      ['Strategie', 'Verbessere eine Figur oder kontrolliere das Zentrum.'],
      ['Blindspiel', 'Stell dir Züge vor, wenn die Figuren ausgeblendet sind.'],
    ],
    result: 'Der gerundete Schätzwert und seine ungefähre Spanne helfen dir bei der Trainingswahl. Die Skala wurde noch nicht mit echten Partieergebnissen abgeglichen. Deine offizielle Elo-Zahl und deine Online-Wertungen können voneinander abweichen.',
    faq: 'Häufige Fragen',
    questions: [
      ['Ist das meine Wertung bei der FIDE, auf Chess.com oder auf Lichess?', 'Nein. Die Schätzung beruht auf Aufgaben. Für deine Wertung zählen Partien gegen andere Spieler. Die Skalen unterscheiden sich.'],
      ['Was passiert bei einem Fehler oder einem Tipp?', 'Mit jeder richtigen Antwort steigst du in diesem Bereich eine Stufe auf, bis Stufe 5. Bei einem Fehler bleibst du auf derselben Stufe. Mit Tipps oder einem zweiten Blick kannst du Sterne sammeln, aber die Antwort zählt nicht für die Schätzung.'],
      ['Warum sehe ich keine Zahl?', 'Du brauchst mindestens neun neue Aufgaben ohne Hilfe, davon drei in Taktik, drei in Strategie und zwei im Blindspiel. Wenn Zufall das Ergebnis erklären kann oder deine Leistungen stark auseinanderliegen, siehst du nur dein Profil.'],
      ['Wie funktioniert das freie Spiel?', 'Spiele drei Stellungen mit Weiß und drei mit Schwarz, ohne Antwortvorgaben oder Tipps. Nach allen sechs wird die Taktik neu eingeschätzt. Jede vollständige Variante zählt einmal.'],
      ['Was übe ich in den acht Zusatzaufgaben?', 'Erkenne drei Muster, beurteile zwei Züge und löse drei Mattaufgaben in einem bis fünf Zügen. Am Ende zählen nur die neuen Mattaufgaben für die Taktik.'],
      ['Zählen Eröffnungen für die Wertung?', 'Eröffnungen übst du separat. Spiele drei Züge mit Weiß in der Italienischen Partie oder mit Schwarz in der Caro-Kann-Verteidigung, der Französischen Verteidigung oder der Drachenvariante der Sizilianischen Verteidigung.'],
      ['Kann ich die Sprache wechseln?', 'Ja. Wähle die Sprache am Brett und spiele weiter. Dein Fortschritt bleibt in diesem Browser gespeichert.'],
    ],
    more: 'Weiter Schach üben',
    links: ['Grundlagen lernen', 'Mattaufgaben lösen', 'Taktik üben'],
  },
  ru: {
    app: 'Миссия Эло',
    title: 'Тест на рейтинг Эло в шахматах',
    intro: 'Оцени свой уровень за 15 заданий. Бесплатно, без регистрации и ограничения по времени.',
    trail: 'Путь к странице',
    crumbs: ['Инструменты', 'Шахматы', 'Тест Эло'],
    rating: 'Как узнать свой рейтинг Эло в шахматах?',
    lookup: 'Если играешь в турнирах с обсчётом рейтинга, найди своё имя в списке ФИДЕ. Если играешь онлайн, выбери нужный контроль времени в профиле. Если рейтинга пока нет, пройди тест выше.',
    references: ['Рейтинг ФИДЕ', 'Как устроен рейтинг на Lichess', 'Задачи Lichess'],
    method: 'Как мы оцениваем твой уровень',
    scoring: 'Из 100 заданий ты получишь 15, по пять на каждый навык. В каждом четыре варианта ответа. Мы учитываем сложность и твои ответы без подсказок в новых позициях. Вес каждого навыка пока предварительный.',
    skills: [
      ['Тактика', 'Выиграй материал или поставь мат.'],
      ['Стратегия', 'Улучши положение фигуры или возьми центр под контроль.'],
      ['Вслепую', 'Представь ходы, когда фигуры скрыты.'],
    ],
    result: 'Округлённая оценка и примерный разброс помогут выбрать тему для тренировки. Шкалу ещё не сверяли с результатами реальных партий. Официальный рейтинг Эло и рейтинги на разных сайтах могут отличаться.',
    faq: 'Частые вопросы',
    questions: [
      ['Это мой рейтинг ФИДЕ, Chess.com или Lichess?', 'Нет. Тест оценивает уровень по решению задач. Рейтинги зависят от результатов партий с другими игроками, и в каждой системе своя шкала.'],
      ['Что будет, если ошибиться или взять подсказку?', 'Верный ответ повышает уровень навыка на одну ступень, вплоть до пятой. При ошибке уровень сохраняется. С подсказкой или повторным просмотром можно получить звёзды, но ответ не войдёт в оценку.'],
      ['Почему я не вижу числовой оценки?', 'Ответь без помощи хотя бы на девять новых заданий, из них три по тактике, три по стратегии и два на игру вслепую. Если результат можно объяснить угадыванием или навыки сильно различаются, ты увидишь только профиль.'],
      ['Как проходит свободная игра?', 'Сыграй три позиции белыми и три чёрными без вариантов ответа и подсказок. После всех шести оценка тактики обновится. Каждый законченный вариант считается одной задачей.'],
      ['Что входит в восемь дополнительных заданий?', 'Распознай три приёма, оцени два хода и реши три задачи на мат в один–пять ходов. После завершения блока в оценку тактики войдут только новые задачи на мат.'],
      ['Влияют ли дебюты на оценку?', 'Дебюты можно тренировать отдельно. Сделай три хода белыми в итальянской партии или чёрными в защите Каро — Канн, во французской защите или в варианте дракона сицилианской защиты.'],
      ['Можно ли сменить язык?', 'Да. Выбери язык на доске и продолжай игру. Прогресс сохраняется в этом браузере.'],
    ],
    more: 'Продолжить тренировку',
    links: ['Изучить принципы', 'Найти мат', 'Тренировать тактику'],
  },
  ja: {
    app: 'Eloクエスト',
    title: 'チェスのEloレベルテスト',
    intro: '15問でチェスの実力を確かめよう。無料で、時間制限も登録もありません。',
    trail: 'パンくずリスト',
    crumbs: ['ツール', 'チェス', 'Eloテスト'],
    rating: '自分のチェスのEloレーティングを知るには？',
    lookup: '公式大会に出たことがあれば、FIDEのリストで名前を検索しよう。オンラインではプロフィールで持ち時間ごとのレーティングを確認できます。まだレーティングがない人は上のテストを試してね。',
    references: ['FIDEのランキング', 'Lichessのレーティングの仕組み', 'Lichessのパズル'],
    method: 'レベルの推定方法',
    scoring: '全100問から各分野5問ずつ、合計15問を出題します。選択肢は各問4つ。初めて見る局面で、ヒントなしで答えた結果と難しさを使います。各分野の比重は暫定的なものです。',
    skills: [
      ['戦術', '駒得やチェックメイトを狙おう。'],
      ['戦略', '駒の位置を改善したり、中央を支配したりしよう。'],
      ['目隠し', '駒を隠した状態で動きを思い浮かべよう。'],
    ],
    result: '丸めた推定値とおおよその幅は、練習内容を選ぶための目安です。実戦の結果を使った調整はまだ行っていません。公式Eloと各サイトのレーティングは異なることがあります。',
    faq: 'よくある質問',
    questions: [
      ['FIDE、Chess.com、Lichessのレーティングと同じですか？', 'いいえ。このテストでは問題の解き方から実力を推定します。各レーティングは実際の対局結果に基づいており、基準もそれぞれ異なります。'],
      ['間違えたりヒントを使ったりしたら？', '正解するとその分野のレベルが1つ上がり、最高で5になります。間違えてもレベルはそのまま。ヒントを使った問題や盤を見直した問題でも星はもらえますが、推定には使いません。'],
      ['推定値が表示されないのはなぜ？', '初めての問題にヒントなしで9問以上答えてね。戦術3問、戦略3問、目隠し2問以上が必要です。偶然の正解でも説明できる場合や分野ごとの差が大きい場合は、分野別の結果だけを表示します。'],
      ['自由対局では何をするの？', '選択肢もヒントもなしで白と黒を3局面ずつ指します。6問を終えると戦術の推定が更新されます。一連の手順で1問と数えます。'],
      ['追加の8問はどんな問題？', 'パターンを見つける3問、手を評価する2問、自分の手番1〜5回でメイトを決める3問です。最後まで終えると、新しいメイト問題だけが戦術の推定に入ります。'],
      ['定跡は点数に影響する？', '定跡は別の練習です。白ではイタリアン・ゲーム、黒ではカロ・カン、フレンチ、シシリアンのドラゴン変化で自分の手を3回指してみよう。'],
      ['言語を変えられる？', 'はい。盤面の言語を選び直して、そのまま続けられます。進み具合はこのブラウザに保存されます。'],
    ],
    more: 'チェスの練習を続ける',
    links: ['基本を学ぶ', 'メイトを探す', '戦術を練習する'],
  },
  ko: {
    app: 'Elo 미션',
    title: '체스 Elo 레벨 테스트',
    intro: '15문제로 체스 실력을 알아보세요. 회원 가입 없이 무료로 풀 수 있고 시간제한도 없어요.',
    trail: '현재 위치',
    crumbs: ['도구', '체스', 'Elo 테스트'],
    rating: '내 체스 Elo 레이팅은 어떻게 확인하나요?',
    lookup: '공식 레이팅이 반영되는 대회에 참가했다면 FIDE 명단에서 이름을 찾아보세요. 온라인에서는 프로필에서 시간 설정별 레이팅을 확인하세요. 아직 레이팅이 없다면 위 테스트를 해 보세요.',
    references: ['FIDE 레이팅', 'Lichess 레이팅 안내', 'Lichess 퍼즐'],
    method: '실력을 추정하는 방법',
    scoring: '총 100문제 중 영역별로 5문제씩 15문제가 나와요. 각 문제에는 선택지가 4개 있어요. 처음 보는 포지션에서 도움 없이 고른 답과 문제의 난이도를 반영해요. 영역별 비중은 잠정적으로 정한 값이에요.',
    skills: [
      ['전술', '기물 이득을 얻거나 체크메이트를 찾아보세요.'],
      ['전략', '기물의 위치를 개선하거나 중앙을 장악해 보세요.'],
      ['눈가림', '기물을 가리고 수를 머릿속으로 그려 보세요.'],
    ],
    result: '반올림한 추정치와 대략적인 범위는 연습할 내용을 고르는 데 도움이 돼요. 아직 실제 경기 결과에 맞춰 보정한 값은 아니에요. 공식 Elo와 사이트별 레이팅은 서로 다를 수 있어요.',
    faq: '자주 묻는 질문',
    questions: [
      ['FIDE, Chess.com, Lichess 레이팅과 같은가요?', '아니요. 이 테스트는 문제 풀이를 바탕으로 실력을 추정해요. 실제 레이팅은 다른 사람과의 경기 결과에 따라 정해지고 평가 기준도 서로 달라요.'],
      ['틀리거나 힌트를 쓰면 어떻게 되나요?', '정답을 맞히면 해당 영역의 레벨이 한 단계씩 최대 5까지 올라가요. 틀리면 그대로예요. 힌트를 쓰거나 보드를 다시 봐도 별을 받을 수 있지만 그 답은 추정에서 제외해요.'],
      ['추정치가 왜 안 보이나요?', '전술 3문제, 전략 3문제, 눈가림 2문제 이상을 포함해 새 문제에 도움 없이 총 9번 이상 답해야 해요. 우연히 맞혔을 가능성이 크거나 영역별 차이가 크면 영역별 결과만 보여 드려요.'],
      ['자유 플레이는 어떻게 하나요?', '선택지와 힌트 없이 백과 흑으로 각각 세 포지션을 플레이해요. 여섯 문제를 다 풀면 전술 추정치를 다시 계산해요. 이어지는 수를 모두 두면 한 문제로 계산해요.'],
      ['추가 8문제는 어떤 내용인가요?', '패턴 찾기 3문제, 수 평가 2문제, 1~5수 안에 체크메이트를 하는 3문제예요. 모두 마치면 처음 푼 체크메이트 문제만 전술 평가에 반영해요.'],
      ['오프닝 연습도 점수에 반영되나요?', '오프닝은 별도 연습이에요. 백으로 이탈리안 게임을, 흑으로 카로칸 디펜스, 프렌치 디펜스, 시실리안 드래곤을 각각 세 수씩 연습해 보세요.'],
      ['언어를 바꿀 수 있나요?', '네. 보드에서 언어를 선택하고 계속 플레이하세요. 진행 상황은 이 브라우저에 저장돼요.'],
    ],
    more: '체스 연습 계속하기',
    links: ['기본 원칙 배우기', '체크메이트 찾기', '전술 연습하기'],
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
