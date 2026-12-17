// Optional speaking strategies. Each prompt supplies its own setting and time frame.
const strategies = {
  es: [
    'Responde con dos frases cortas.', 'Añade un detalle que puedas ver.', 'Une dos ideas con «y».', 'Di algo más sobre una persona o un lugar.',
    'Sitúa la escena en el tiempo.', 'Conecta dos ideas con una razón.', 'Añade un ejemplo concreto.', 'Usa tus propias palabras para ampliar una idea.',
    'Distingue lo que sabes de lo que supones.', 'Introduce un matiz que cambie la interpretación.', 'Prueba otra perspectiva y vuelve a tu idea central.', 'Adapta el tono a quien te escucha.',
  ],
  en: [
    'Answer in two short sentences.', 'Add a detail you can see.', 'Link two ideas with “and”.', 'Say more about a person or a place.',
    'Make it clear when things happen.', 'Link two ideas by giving a reason.', 'Give a specific example.', 'Expand on one idea in your own words.',
    'Separate what you know from what you assume.', 'Add a nuance that changes the interpretation.', 'Try another perspective, then return to your main point.', 'Match your tone to your listener.',
  ],
  fr: [
    'Réponds en deux phrases courtes.', 'Ajoute un détail que tu vois.', 'Relie deux idées avec « et ».', 'Dis-en un peu plus sur une personne ou un lieu.',
    'Situe la scène dans le temps.', 'Relie deux idées en donnant une raison.', 'Donne un exemple concret.', 'Développe une idée avec tes propres mots.',
    'Distingue ce que tu sais de ce que tu supposes.', 'Ajoute une nuance qui change le sens de tes propos.', 'Change de perspective avant de revenir à ton idée principale.', 'Choisis un ton adapté à ton interlocuteur.',
  ],
  de: [
    'Antworte in zwei kurzen Sätzen.', 'Nenne ein Detail, das du siehst.', 'Verbinde zwei Ideen mit „und“.', 'Erzähl mehr über eine Person oder einen Ort.',
    'Mach deutlich, wann etwas passiert.', 'Verbinde zwei Gedanken mit einer Begründung.', 'Nenne ein konkretes Beispiel.', 'Führe einen Gedanken mit eigenen Worten weiter.',
    'Trenne Wissen und Vermutung.', 'Ergänze eine Nuance, die die Deutung verändert.', 'Wechsle den Blickwinkel und komm dann zum Kerngedanken zurück.', 'Passe deinen Ton an dein Gegenüber an.',
  ],
  it: [
    'Rispondi con due frasi brevi.', 'Aggiungi un dettaglio che vedi.', 'Collega due idee con «e».', 'Di’ qualcosa in più su una persona o un luogo.',
    'Spiega quando si svolge la scena.', 'Collega due idee spiegandone il motivo.', 'Fai un esempio concreto.', 'Sviluppa un’idea con parole tue.',
    'Distingui ciò che sai da ciò che supponi.', 'Aggiungi una sfumatura che cambi il senso del discorso.', 'Cambia punto di vista e poi torna all’idea centrale.', 'Adatta il tono a chi ti ascolta.',
  ],
  pt: [
    'Responda com duas frases curtas.', 'Acrescente um detalhe que você vê.', 'Ligue duas ideias com “e”.', 'Fale um pouco mais sobre uma pessoa ou um lugar.',
    'Deixe claro quando a cena acontece.', 'Ligue duas ideias explicando o motivo.', 'Dê um exemplo concreto.', 'Desenvolva uma ideia com suas próprias palavras.',
    'Separe o que você sabe do que supõe.', 'Acrescente uma nuance que mude a interpretação.', 'Explore outro ponto de vista e retome a ideia central.', 'Adapte o tom a quem está ouvindo.',
  ],
  ru: [
    'Ответь двумя короткими фразами.', 'Добавь одну деталь, которую видишь.', 'Соедини две мысли союзом «и».', 'Расскажи ещё немного о человеке или месте.',
    'Уточни, когда всё происходит.', 'Свяжи две мысли, объяснив причину.', 'Приведи конкретный пример.', 'Развей одну мысль своими словами.',
    'Отдели факты от предположений.', 'Добавь нюанс, который меняет смысл сказанного.', 'Смени точку зрения, а затем вернись к главной мысли.', 'Подбери тон, подходящий для собеседника.',
  ],
  ja: [
    '短い文を二つ言ってみましょう。', '見えるものを一つ加えてください。', '二つの文を「そして」でつなぎましょう。', '人や場所についてもう少し話しましょう。',
    'いつのことか、はっきり伝えましょう。', '理由を述べて二つの考えをつなぎましょう。', '具体的な例を一つ挙げましょう。', '一つの考えを自分の言葉で膨らませましょう。',
    '事実と推測を区別しましょう。', '解釈が変わるような微妙な違いを表現しましょう。', '別の立場から考えた上で、本題に戻りましょう。', '聞き手に合わせて話し方を調整しましょう。',
  ],
  ko: [
    '짧은 문장 두 개로 대답해 보세요.', '눈에 보이는 것을 하나 더 말해 보세요.', '두 문장을 ‘그리고’로 이어 보세요.', '사람이나 장소에 대해 조금 더 말해 보세요.',
    '언제 일어나는 일인지 분명히 말해 보세요.', '이유를 들어 두 생각을 연결해 보세요.', '구체적인 예를 하나 들어 보세요.', '한 가지 생각을 자신의 말로 풀어 보세요.',
    '아는 사실과 추측을 구분해 보세요.', '해석을 바꿀 수 있는 미묘한 차이를 짚어 보세요.', '다른 관점에서 살펴본 뒤 핵심으로 돌아오세요.', '듣는 사람에 맞게 말투를 조절해 보세요.',
  ],
}

export function speakingFocus(locale, level, index) {
  const offset = level === 'a1' ? 0 : ['a2', 'b1'].includes(level) ? 4 : 8
  const tip = offset + index % 4
  return { es: strategies.es[tip], target: strategies[locale][tip] }
}
