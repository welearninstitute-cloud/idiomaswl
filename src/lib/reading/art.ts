import type { ReadingExercise } from './types'

// The catalogue reuses many B2–C2 slugs for the same topic across languages.
// Keep one illustration per subject, independent of translated titles and list order.
const themes: Record<string, string[]> = {
  agua: [
    'a-agua-que-vem-de-longe', 'a-mia-madre-non-piace-il-mare', 'ashita-wa-yuki-deshou',
    'chem-kholodnee-tem-luchshe', 'esli-by-ya-nachala-ranshe', 'fuji-san-ni-nobotta-koto-ga-aru',
    'ich-kann-nicht-schwimmen', 'l-eau-est-montee-en-vingt-minutes', 'prikhodite-v-sem',
    'puuru-o-nokosu-beki-ka', 'quando-a-agua-chegar', 'the-river-map', 'the-water-meter',
  ],
  biblioteca: [
    'a-biblioteca-de-objetos', 'a-biblioteca-do-predio', 'a-library-of-things', 'biblioteka-veshchey',
    'ce-un-gatto-in-biblioteca', 'chitalnyy-zal-kotoryy-ne-zakryvaetsya', 'die-bibliothek-der-dinge',
    'doseogwan-goyangi', 'jongi-chaegman-ilgeoyo', 'la-biblioteca-degli-oggetti',
    'la-bibliotheque-des-objets', 'la-librairie-qui-resiste', 'library-book-message',
    'library-study-zones', 'mono-no-toshokan', 'mulgeon-doseogwan',
    'naze-nihongo-o-benkyou-suru-n-desu-ka', 'neko-ga-imasu', 'the-library-window',
  ],
  cafe: [
    'ame-ga-furu-to', 'faz-tempo-que-eu-nao-paro', 'il-caffe-si-beve-in-piedi', 'jal-anhaneun-kape',
    'kare-wa-konai-hazu-datta', 'keopireul-an-masyeoyo', 'kyuujuppun-narabu-hodo-ka',
    'maiasa-roku-ji-ni-okimasu', 'my-morning-at-the-cafe', 'o-melhor-cafe-nao-e-o-mais-caro',
    'o-que-voce-vende-mais', 'the-returnable-cup', 'trop-de-sel', 'was-machst-du-eigentlich',
  ],
  cartas: [
    'avrei-dovuto-chiamare', 'birthday-party-invite', 'cartao-de-belem', 'chi-scrive-sul-muro',
    'como-dar-uma-noticia-ruim', 'der-konjunktiv-der-nachbarn', 'ich-habe-den-brief-nicht-geoeffnet',
    'il-messaggio-che-non-ho-mandato', 'ireumi-du-gae', 'jega-han-silsu',
    'jibun-no-soubetsukai-ni-okureta', 'komu-dedushka-pishet', 'la-lettre-jamais-envoyee',
    'nikogda-ne-vykhodi-s-mokrymi-volosami', 'on-govoril-chto-priedet', 'sumimasen-o-kazoete-mita',
    'trois-messages-et-un-retard', 'une-lettre-de-dakar', 'ya-pozvonyu-i-budu-zvonit',
    'yomeru-you-ni-suru-tame-ni',
  ],
  ciudad: [
    'a-name-on-the-map', 'a-praca-atras-do-mercado', 'a-propos-de-la-piste-cyclable',
    'akisou-de-akanai-mise', 'atarashii-jitensha', 'community-energy-project', 'das-fahrrad-meines-vaters',
    'der-weg-zur-arbeit', 'doraon-jeolmeuni-deul', 'gireul-ireobeorimyeon',
    'il-piu-vecchio-non-e-il-piu-lento', 'kabe-ni-kakareta-e', 'kuryer-timur', 'la-ville-aura-plus-chaud',
    'le-chat-du-troisieme-etage', 'le-club-qui-ne-gagne-jamais', 'new-neighbour-welcome',
    'non-vado-mai-in-centro', 'notes-from-the-roof', 'o-jogo-da-rua-quinze', 'obwohl-sie-wieder-verloren',
    'ona-ne-doshla', 'reunion-des-voisins', 'samyy-korotkiy-put', 'se-piove-non-si-gioca',
    'sei-contro-sei', 'the-new-crossing', 'the-quiet-street', 'tres-bairros-um-aluguel',
    'trois-velos-un-budget', 'uri-dongne-e-eopneun-geot', 'v-derevnyu-i-v-derevne',
    'voditel-kotoryy-ne-sprashivaet', 'weder-laut-noch-leise',
  ],
  cultura: [
    'a-ticket-for-the-museum', 'ce-que-l-usine-a-laisse', 'chizu-no-futatsu-no-setsumei', 'duas-legendas',
    'due-didascalie', 'dve-tablichki', 'jido-yeop-du-seolmyeong', 'les-deux-etiquettes',
    'museum-audio-guide', 'nessuno-ha-applaudito', 'o-predio-que-foi-tombado',
    'stell-den-stuhl-ans-fenster', 'the-label-beside-the-object', 'the-local-stage',
    'vsyo-chto-zdes-sdelano', 'zwei-beschriftungen',
  ],
  espera: [
    'a-place-to-wait', 'a-rotina-que-eu-nao-escolhi', 'abeoji-wa-cheonjangyi-mun',
    'anleitung-fuer-den-notdienst', 'ich-freue-mich-auf-nichts', 'la-farmacia-che-apre-di-notte',
    'mi-dica-lei-cosa-devo-fare', 'pet-clinic-card', 'prishel-ushel-vernulsya', 'uisaga-han-mal',
  ],
  hogar: [
    'a-lista-da-mudanca', 'auf-dem-tisch-oder-auf-den-tisch', 'cento-e-oito-copos', 'cheoeum-insa',
    'colocataire-cherche', 'dare-mo-shirimasen', 'die-frau-die-den-schluessel-hat',
    'die-tuer-des-schrankes', 'die-waschkueche', 'dove-sono-le-mie-chiavi', 'halmeoni-achim',
    'ije-hangugeoro-malhagiro-haesseoyo', 'il-portiere-sa-tutto', 'isa-jeonhwa-hu', 'jinan-jumal',
    'la-casa-di-vent-anni', 'la-chambre-de-yasmine', 'la-nonna-lo-aveva-detto', 'les-etes-de-sete',
    'mensagens-sobre-o-sofa', 'mio-padre-non-parlava-al-telefono', 'pyat-dverey-pyat-tsvetov',
    'shinbun-o-tori-ni-iku', 'sutete-shimatta-tegami', 'unser-tisch', 'voltar-para-a-cidade-pequena',
    'vosem-chasov-utra', 'weekend-without-my-phone',
  ],
  jardin: [
    'carta-sobre-o-recreio', 'community-garden-email', 'guarda-sta-piovendo', 'ich-habe-mich-verlaufen',
    'le-village-en-2040', 'park-cleanup-poster', 'recycling-collection-plan', 'seeds-on-loan',
    'the-school-garden', 'urban-tree-plan',
  ],
  mercado: [
    'a-cozinheira-das-cinco', 'bukvy-obmanyvayut', 'cooking-class-reminder',
    'das-brot-wird-nachts-gebacken', 'der-einkaufszettel', 'entweder-jetzt-oder-nie', 'feira-da-praca',
    'ho-due-nonne-e-una-ricetta', 'il-mercato-del-sabato', 'komm-mal-her', 'la-recette-de-mamie-aicha',
    'le-marche-du-samedi', 'local-food-cooperative', 'lunch-menu', 'onigiri-bakari',
    'quatre-heures-du-matin', 'sijang-eseo', 'sijangi-namge-doen-iyu', 'skolko-lyudey-prikhodit',
    'skolko-stoit-khleb', 'the-food-label', 'yasai-o-moratta',
  ],
  radio: [
    'gateun-noraeui-du-beonjeon', 'govorya-v-mikrofon-v-tri-nochi', 'kieteitsutsuaru-kotoba',
    'la-rumeur-du-gymnase', 'le-dernier-accordeur', 'moya-sosedka-vera-ivanovna',
    'o-que-a-testemunha-disse', 'tongyeoksa-ui-hanabeon', 'voices-in-the-archive',
  ],
  taller: [
    'a-oficina-do-seu-jorge', 'a-room-for-repairs', 'chelovek-kotoryy-chinit-chasy',
    'il-negozio-che-ha-aperto-troppo-tardi', 'il-preventivo-che-non-ho-fatto', 'neighbourhood-repair-cafe',
    'net-kassy-net-problem', 'odinnadtsat-dney-ya-krasil-dver', 'was-alles-repariert-wurde',
  ],
  trabajo: [
    'a-fairer-queue', 'a-preposicao-que-mudou-o-contrato', 'bam-geunmu',
    'ce-que-nous-appelons-l-attention', 'deo-gongjeonghan-daegi', 'eine-gerechtere-warteliste',
    'ela-nao-esta-professora-ela-e', 'ero-arrivato-due-ore-prima', 'eu-nao-vendo-nada',
    'first-job-interview', 'four-day-work-week', 'hanko-o-motte-konakereba-naranai',
    'jeokhiji-anheun-gyuchik', 'le-premier-jour', 'mi-scusi-signora-nardi', 'o-erro-de-trinta-mil',
    'ochered-spravedlivee', 'remote-work-pilot', 'repartition-des-taches', 'shared-desks',
    'si-on-travaillait-moins', 'tabete-mo-ii-desu-ka', 'uma-fila-mais-justa', 'una-coda-piu-giusta',
    'une-file-plus-juste', 'workplace-mentoring', 'yorikoseina-junban',
  ],
  viaje: [
    'basu-de-ikimasu', 'beoseu-siganpyo', 'como-usar-o-onibus', 'damals-durfte-man-nicht',
    'der-zug-faehrt-ab', 'der-zug-um-sechs-uhr-zwoelf', 'die-haltestelle-die-es-nicht-gibt',
    'geseuteuhauseu-gyuchik', 'hachi-ji-juu-go-fun-no-basu', 'il-treno-che-non-ho-preso', 'le-bus-de-7h12',
    'mi-sveglio-alle-quattro-e-venti', 'morning-school-note', 'provodnitsa-nochnogo-poezda',
    'public-transport-fare-change', 'quarante-secondes', 'rainy-day-bus-change', 'saturday-bus-guide',
    'sie-hat-nie-fahren-wollen', 'the-last-bus', 'train-platform-sign', 'weekend-volunteer-shift',
    'yeohaeng-gyehoek',
  ],
}

const bySlug = new Map(Object.entries(themes).flatMap(([art, slugs]) =>
  slugs.map(slug => [slug, art] as const),
))

export function readingArt(exercise: ReadingExercise): string {
  return `/images/lectura/${bySlug.get(exercise.slug) ?? 'estudio'}.png`
}
