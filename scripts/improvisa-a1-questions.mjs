/** Twenty authored, concrete A1 questions per language, in the order of its published vocabulary sets. */
const rows = (value) => value.trim().split('\n').map((line) => line.trim())

export const a1Questions = {
  ingles: rows(`Here’s a photo of your family. Who is next to you? What’s their name?
The bus leaves at eight. What time do you get up on school days?
A friend wants to see your room. What’s on your desk? What’s under it?
We’re at a café for breakfast. What would you like to eat and drink?
It’s very cold today. What are you wearing? What colour is your coat?
You’re outside your front door. What can you see across the street?
It’s Sunday morning. What do you do first? And after that?
You’re home after a long day. How do you feel? What do you need?
A new person starts at your school or office today. Where do you work or study?
Your cousin is here for the day. What do you like doing together?
Tomorrow is your birthday. What time does the party start? When does it finish?
You can’t find your phone. Where do you usually put it at night?
There’s no milk in the fridge. What can you have for breakfast today?
You’re in a clothes shop. Which T-shirt do you like? How much is it?
A visitor wants some bread. Where’s the nearest shop? Is it far?
Yesterday was a holiday. What time did you get up? And today?
Your feet hurt after a walk. Where can you sit down and rest?
It’s lunchtime at work or school. Who sits with you? What do you talk about?
Someone in your family is cooking tonight. Who is it? What’s for dinner?
Your friend wants to walk to school with you. When and where can you meet?`),
  frances: rows(`Tu montres une photo de famille à un ami. Qui est à côté de toi ? Comment s’appelle cette personne ?
Tu choisis un sac pour l’école. Tu préfères le rouge ou le bleu ? Pourquoi ?
À la boulangerie, il reste des croissants et du pain. Que prends-tu pour le petit-déjeuner ?
Un ami vient chez toi. Où est ta chambre ? Qu’est-ce qu’il y a près de ton lit ?
Le bus passe à huit heures. À quelle heure est-ce que tu te lèves le matin ?
Tu sors de chez toi. Qu’est-ce que tu vois en face ? Et à droite ?
Dimanche, ta cousine vient te voir. Qu’est-ce que vous allez faire ensemble ?
Il fait froid ce matin. De quelle couleur sont ton manteau et ton écharpe ?
Tu invites un ami à dîner ce soir. Quel plat est-ce que tu prépares ?
Tes clés ne sont pas sur la table. Où est-ce que tu les ranges d’habitude ?
Demain, c’est ton anniversaire. Combien de personnes viennent à la fête ?
Une touriste cherche la pharmacie. Elle est où ? C’est loin à pied ?
C’est dimanche midi. Avec qui est-ce que tu manges ? Qui fait la cuisine ?
Tu dessines ta maison. Quelle couleur choisis-tu pour la porte et pour les fenêtres ?
Au café, il n’y a plus de jus d’orange. Qu’est-ce que tu veux boire à la place ?
Tu prépares ta chambre pour un invité. Où mets-tu ses affaires ?
Hier, tu as fini les cours tôt. À quelle heure es-tu rentré chez toi ?
Tu donnes rendez-vous à un ami en ville. Devant quel magasin l’attends-tu ?
Tu téléphones à ta grand-mère. Qu’est-ce que tu lui racontes de ta journée ?
Il y a trois vélos devant l’école. Lequel est à toi ? Décris ses couleurs.`),
  aleman: rows(`Du zeigst ein Familienfoto. Wer sitzt neben dir? Wie heißt die Person?
Dein Bus fährt um acht. Wann stehst du morgens auf?
Heute kochst du für einen Freund. Was gibt es zu essen? Was kaufst du dafür?
Im Laden gibt es zwei Jacken. Nimmst du die grüne oder die schwarze? Warum?
Eine Freundin besucht dich. Was steht in deinem Zimmer neben dem Bett?
Es ist Montagmorgen. Was machst du zuerst im Bad?
Dein Cousin kommt am Samstag. Was macht ihr gern zusammen?
Morgen hast du frei. Wann frühstückst du? Mit wem?
Du bist im Café und hast Durst. Was möchtest du trinken? Warm oder kalt?
Du malst ein Haus. Welche Farben haben die Tür und die Fenster?
Dein Handy ist weg. Wo liegt es sonst am Abend?
Die Schule fängt gleich an. Was packst du in deine Tasche?
Heute hat jemand in deiner Familie Geburtstag. Wer ist es? Was schenkst du der Person?
Ein Freund sucht dein Haus. Wie heißt die Straße? Welche Nummer hat das Haus?
Gestern gab es dein Lieblingsessen. Wer hat gekocht? Wie war es?
Es schneit. Was ziehst du an? Welche Farbe hat deine Mütze?
Ein Gast schläft heute bei dir. Wo ist Platz für den Koffer?
Am Sonntag klingelt kein Wecker. Was machst du nach dem Aufstehen?
Deine Familie plant ein Picknick. Wer bringt was mit?
Du willst morgen mit einer Freundin zur Arbeit fahren. Wann und wo trefft ihr euch?`),
  italiano: rows(`Mostri una foto di famiglia. Chi è accanto a te? Come si chiama?
Scegli una bici nuova. Ti piace di più quella rossa o quella verde? Perché?
Sei al bar con un amico. Che cosa prendi da mangiare e da bere?
Questa settimana hai un giorno libero. Che giorno è? Cosa fai?
Hai appena finito una lunga passeggiata. Come ti senti? Di cosa hai bisogno?
Domani il treno parte alle otto. A che ora ti alzi? A che ora esci di casa?
Un amico viene a casa tua. Cosa c’è vicino al letto? E sulla scrivania?
Al parco vedi un cane piccolo. Di che colore è? Che cosa fa?
Tua cugina arriva domenica. Quale gioco fate insieme di solito?
Oggi fa freddo. Di che colore sono il tuo cappotto e la tua sciarpa?
In frigo non c’è latte. Cosa mangi a colazione oggi?
Il cinema è chiuso il lunedì. Quando puoi andarci con un amico?
La giornata di lavoro è finita. Come stai? Cosa fai per riposarti?
Una persona cerca casa tua. Come si chiama la via? Qual è il numero?
Non trovi le chiavi. Dove le metti di solito la sera?
Il gatto dei vicini è nel tuo giardino. Dove dorme? Cosa gli piace mangiare?
Ieri hai cenato in famiglia. Chi ha cucinato? Com’era la cena?
Vuoi cambiare il colore della tua camera. Quale colore scegli per le pareti?
Sabato inviti un’amica a colazione. A che ora viene? Che cosa prepari?
È venerdì sera. Con chi passi il fine settimana? Dove andate?`),
  portugues: rows(`Você mostra uma foto da família. Quem está ao seu lado? Como essa pessoa se chama?
Na loja tem uma mochila azul e uma amarela. De qual você gosta mais? Por quê?
É hora do café da manhã. O que tem na mesa? O que você vai comer?
Você está na porta de casa. O que tem do outro lado da rua?
A aula começa às oito. Que horas você acorda? E que horas sai de casa?
Você chega em casa depois de um dia longo. Como está se sentindo? O que quer fazer agora?
Sua prima vem passar o domingo com você. O que vocês gostam de fazer juntos?
Hoje faz frio. Qual é a cor da sua blusa? E a do seu casaco?
Você está na padaria e o pão acabou. O que vai comprar para o café da manhã?
Um amigo procura uma farmácia perto da sua casa. Onde fica? Dá para ir a pé?
Amanhã é seu aniversário. Quantas pessoas vão à festa? Que horas começa?
Você acabou de jogar bola. Está com sede ou com fome? O que vai pedir?
Ontem teve um almoço em família. Quem fez a comida? Qual foi o seu prato favorito?
Você vai pintar o quarto. Que cor escolhe para a parede? E para a porta?
Um amigo vai tomar café na sua casa no sábado. O que você vai preparar para ele?
É sábado à tarde e você está no centro. Aonde vai primeiro? Com quem?
O ônibus passa às sete e meia. Quanto tempo você tem para se arrumar?
Você recebeu uma boa notícia. Como se sente? Para quem vai ligar primeiro?
Sua família vai fazer um piquenique. Quem vai com você? Quem leva a comida?
Há três bicicletas na entrada da escola. Qual é a sua? De que cor ela é?`),
  ruso: rows(`На столе семейная фотография. Кто стоит рядом с тобой? Как зовут этого человека?
В магазине есть красная и синяя сумки. Какую ты хочешь? Какого цвета твоя сумка дома?
Утро. В холодильнике есть молоко, яйца и сыр. Что ты хочешь на завтрак?
Сегодня пятница. Какой день будет завтра? Какие у тебя планы?
На улице холодно, а перчатки дома. Что у тебя мёрзнет? Куда можно спрятать руки?
У тебя три яблока. Одно ты даёшь другу. Сколько яблок осталось? Кому ты их дашь?
В твоей комнате новый стол. Где он стоит? Что на нём?
Идёт дождь. Ты идёшь в парк. Что ты надеваешь и что берёшь с собой?
У бабушки сегодня день рождения. Кто ей звонит? Что ты ей говоришь?
Ты рисуешь дом. Какого цвета крыша? А дверь?
Друг пришёл на обед. Какое у тебя сегодня меню? Что вы пьёте?
По средам у тебя урок музыки. Что ты делаешь во вторник и в четверг?
После долгой прогулки у тебя болят ноги. Где ты хочешь отдохнуть? Что ты делаешь там?
Вы с другом в кафе. На столе меню. Сколько стоит кофе? А чай? Что вы закажете?
Ключей от дома нет на столе. В каких двух местах ты их ищешь?
Летом на море жарко. Какая одежда у тебя в чемодане? А на тебе?
В воскресенье вся семья на кухне. Кто готовит? Кто моет посуду?
На улице жёлтый автобус. Какие ещё два цвета ты видишь вокруг?
На ужин был суп. А что ты хочешь съесть завтра утром?
У тебя два свободных дня в неделю. Какие это дни? В какой день ты встречаешься с друзьями?`),
  japones: rows(`机の上に家族の写真があります。あなたのとなりにいるのはだれですか。名前は何ですか。
店に赤いかばんと青いかばんがあります。どちらがほしいですか。家にあるかばんは何色ですか。
朝です。冷蔵庫に牛乳と卵とチーズがあります。朝ごはんに何が食べたいですか。
今日は金曜日です。あしたは何曜日ですか。何をしますか。
友達が駅にいます。あなたは近くの店にいます。どこで会いますか。そこで何をしますか。
りんごが三つあります。友達に一つあげます。いくつ残りますか。だれにあげますか。
あなたの部屋に新しい机があります。どこにありますか。上に何がありますか。
今日はテストです。今、どんな気持ちですか。テストのあと、何をしたいですか。
今日はおばあさんの誕生日です。だれが電話をしますか。おばあさんに何と言いますか。
家の絵をかいています。屋根は何色ですか。ドアは何色ですか。
友達がお昼ごはんを食べに来ました。今日のメニューは何ですか。二人で何を飲みますか。
水曜日に音楽の授業があります。火曜日と木曜日には何をしますか。
おなかがすきました。近くにパン屋とレストランがあります。どちらに行きますか。何を食べますか。
友達とカフェにいます。テーブルにメニューがあります。コーヒーはいくらですか。お茶はどうですか。二人で何を注文しますか。
家のかぎが机の上にありません。どこを探しますか。二つ言ってください。
友達からプレゼントをもらいました。何をもらいましたか。どんな気持ちですか。
日曜日、家族みんなが台所にいます。だれが料理をしますか。だれがお皿を洗いますか。
道に黄色いバスが見えます。ほかに何色が見えますか。二つ言ってください。
晩ごはんはスープでした。あしたの朝は何が食べたいですか。
一週間に二日、休みがあります。何曜日と何曜日ですか。どちらの日に友達と会いますか。`),
  coreano: rows(`책상 위에 가족사진이 있어요. 내 옆에 있는 사람은 누구예요? 이름이 뭐예요?
가게에 빨간 가방과 파란 가방이 있어요. 어떤 가방을 사고 싶어요? 집에 있는 가방은 무슨 색이에요?
아침이에요. 냉장고에 우유와 달걀과 치즈가 있어요. 아침으로 뭘 먹고 싶어요?
오늘은 금요일이에요. 내일은 무슨 요일이에요? 뭘 할 거예요?
친구는 역에 있고 나는 근처 가게에 있어요. 어디에서 만나요? 거기에서 뭘 해요?
사과가 세 개 있어요. 친구에게 하나를 줘요. 몇 개가 남아요? 누구에게 줄 거예요?
내 방에 새 책상이 있어요. 어디에 있어요? 책상 위에 뭐가 있어요?
오늘은 시험이 있어요. 지금 기분이 어때요? 시험이 끝나면 뭘 하고 싶어요?
오늘은 할머니 생신이에요. 누가 전화를 해요? 할머니께 뭐라고 말해요?
집을 그려요. 지붕은 무슨 색이에요? 문은요?
친구가 점심을 먹으러 왔어요. 오늘 메뉴는 뭐예요? 둘이 뭘 마셔요?
수요일에는 음악 수업이 있어요. 화요일과 목요일에는 뭘 해요?
배가 고파요. 근처에 빵집과 식당이 있어요. 어디에 가요? 뭘 먹어요?
친구와 카페에 있어요. 탁자 위에 메뉴가 있어요. 커피는 얼마예요? 차는요? 둘이 뭘 주문할 거예요?
책상 위에 집 열쇠가 없어요. 어디를 찾아봐요? 두 곳을 말해 보세요.
친구에게 선물을 받았어요. 뭘 받았어요? 기분이 어때요?
일요일에 온 가족이 부엌에 있어요. 누가 요리해요? 누가 설거지해요?
길에 노란 버스가 보여요. 또 어떤 색이 보여요? 두 가지를 말해 보세요.
저녁에는 수프를 먹었어요. 내일 아침에는 뭘 먹고 싶어요?
일주일에 이틀 쉬어요. 무슨 요일에 쉬어요? 그중에 언제 친구를 만나요?`),
}

/** Spanish support is shown for Russian, Japanese and Korean only. */
const a1QuestionsEsEastern = rows(`Hay una foto familiar sobre el escritorio. ¿Quién está a tu lado? ¿Cómo se llama?
En la tienda hay un bolso rojo y uno azul. ¿Cuál quieres? ¿De qué color es el que tienes en casa?
Es de mañana. En la nevera hay leche, huevos y queso. ¿Qué quieres desayunar?
Hoy es viernes. ¿Qué día es mañana? ¿Qué vas a hacer?
Tu amigo está en la estación y tú en una tienda cercana. ¿Dónde se van a encontrar? ¿Qué van a hacer allí?
Tienes tres manzanas. Le das una a un amigo. ¿Cuántas te quedan? ¿A quién se las vas a dar?
Hay un escritorio nuevo en tu cuarto. ¿Dónde está? ¿Qué hay encima?
Hoy tienes un examen. ¿Cómo te sientes ahora? ¿Qué quieres hacer después del examen?
Hoy es el cumpleaños de tu abuela. ¿Quién la llama? ¿Qué le dices?
Dibujas una casa. ¿De qué color es el techo? ¿Y la puerta?
Un amigo vino a almorzar. ¿Cuál es el menú de hoy? ¿Qué beben los dos?
Los miércoles tienes clase de música. ¿Qué haces los martes y los jueves?
Tienes hambre. Cerca hay una panadería y un restaurante. ¿A cuál vas? ¿Qué comes?
Estás con un amigo en un café. El menú está en la mesa. ¿Cuánto cuesta el café? ¿Y el té? ¿Qué van a pedir?
La llave de la casa no está en el escritorio. ¿Dónde la buscas? Nombra dos lugares.
Un amigo te dio un regalo. ¿Qué recibiste? ¿Cómo te sientes?
El domingo toda la familia está en la cocina. ¿Quién cocina? ¿Quién lava los platos?
Ves un bus amarillo en la calle. ¿Qué otros colores ves? Nombra dos.
Cenaste sopa. ¿Qué quieres comer mañana por la mañana?
Tienes dos días libres a la semana. ¿Qué días son? ¿En cuál de los dos te ves con tus amigos?`)

export const a1QuestionsEs = {
  ruso: rows(`Hay una foto familiar sobre la mesa. ¿Quién está de pie a tu lado? ¿Cómo se llama?
En la tienda hay un bolso rojo y uno azul. ¿Cuál quieres? ¿De qué color es el que tienes en casa?
Es de mañana. En la nevera hay leche, huevos y queso. ¿Qué quieres desayunar?
Hoy es viernes. ¿Qué día es mañana? ¿Qué planes tienes?
Hace frío y tus guantes están en casa. ¿Qué parte del cuerpo se te enfría? ¿Dónde puedes meter las manos?
Tienes tres manzanas. Le das una a un amigo. ¿Cuántas te quedan? ¿A quién se las vas a dar?
Hay un escritorio nuevo en tu cuarto. ¿Dónde está? ¿Qué hay encima?
Llueve y vas al parque. ¿Qué te pones y qué llevas contigo?
Hoy es el cumpleaños de tu abuela. ¿Quién la llama? ¿Qué le dices?
Dibujas una casa. ¿De qué color es el techo? ¿Y la puerta?
Un amigo vino a almorzar. ¿Cuál es el menú de hoy? ¿Qué beben los dos?
Los miércoles tienes clase de música. ¿Qué haces los martes y los jueves?
Te duelen las piernas después de caminar mucho. ¿Dónde quieres descansar? ¿Qué haces allí?
Estás con un amigo en un café. El menú está en la mesa. ¿Cuánto cuesta el café? ¿Y el té? ¿Qué van a pedir?
Las llaves de la casa no están en la mesa. ¿En qué dos lugares las buscas?
En verano hace calor en la playa. ¿Qué ropa tienes en la maleta? ¿Y puesta?
El domingo toda la familia está en la cocina. ¿Quién cocina? ¿Quién lava los platos?
En la calle hay un bus amarillo. ¿Qué otros dos colores ves a tu alrededor?
Cenaste sopa. ¿Qué quieres comer mañana por la mañana?
Tienes dos días libres a la semana. ¿Qué días son? ¿Qué día te ves con tus amigos?`),
  japones: a1QuestionsEsEastern,
  coreano: a1QuestionsEsEastern,
}
