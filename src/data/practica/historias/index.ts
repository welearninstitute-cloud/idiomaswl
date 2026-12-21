// ─── Historias — registro ─────────────────────────────────────────────────────
//
// Punto único de entrada. Las rutas /practica/<idioma>/historias y
// /practica/<idioma>/historias/<slug> leen solo de aquí.
//
// Para añadir una historia: crea su archivo en `<idioma>/<slug>.ts`, impórtalo
// abajo y mételo en el array de su idioma. No hay que tocar ni el motor ni las
// rutas.

import type { Historia, HistoriaLang } from './types';
import { balanceHistoria, hasAudio } from './types';

import { theLockedPhone } from './ingles/the-locked-phone';
import { theGrandfathersLedger } from './ingles/the-grandfathers-ledger';
import { theTipScreen } from './ingles/the-tip-screen';
import { theCashBar } from './ingles/the-cash-bar';
import { theRentReceipt } from './ingles/the-rent-receipt';
import { theInterpreter } from './ingles/the-interpreter';
import { thePriceOfASecondDate } from './ingles/the-price-of-a-second-date';
import { justSixWeeks } from './ingles/just-six-weeks';
import { twoResignationLetters } from './ingles/two-resignation-letters';
import { thatsMyDivorce } from './ingles/thats-my-divorce';
import { dasGesperrteHandy } from './aleman/das-gesperrte-handy';
import { dasKassenbuchDesGrossvaters } from './aleman/das-kassenbuch-des-grossvaters';
import deTipScreen from './aleman/die-frage-nach-dem-trinkgeld';
import deCashBar from './aleman/getraenke-auf-eigene-rechnung';
import deInterpreter from './aleman/der-dolmetscher';
import deRentReceipt from './aleman/die-mietquittung';
import deSecondDate from './aleman/was-kostet-ein-zweites-date';
import deSixWeeks from './aleman/nur-sechs-wochen';
import deResignationLetters from './aleman/zwei-kuendigungen';
import deDivorce from './aleman/das-ist-meine-scheidung';
import { leTelephoneVerrouille } from './frances/le-telephone-verrouille';
import { leCarnetDuGrandPere } from './frances/le-carnet-du-grand-pere';
import frTipScreen from './frances/sans-pourboire';
import frCashBar from './frances/deux-verres';
import frInterpreter from './frances/deuxieme-page';
import frRentReceipt from './frances/un-centime';
import frSecondDate from './frances/deuxieme-rendez-vous';
import frSixWeeks from './frances/collier-de-bruno';
import frResignationLetters from './frances/stylo-vert';
import frDivorce from './frances/onze-secondes';
import { ilTelefonoCapovolto } from './italiano/il-telefono-capovolto';
import { ilQuadernoDelNonno } from './italiano/il-quaderno-del-nonno';
import itTipScreen from './italiano/pulsante-grigio';
import itCashBar from './italiano/due-bicchieri-di-vino';
import itInterpreter from './italiano/riga-sul-curriculum';
import itRentReceipt from './italiano/centesimo-in-piu';
import itSecondDate from './italiano/secondo-appuntamento';
import itSixWeeks from './italiano/secondo-numero';
import itResignationLetters from './italiano/penna-verde';
import itDivorce from './italiano/undici-secondi';
import { oCelularViradoParaBaixo } from './portugues/o-celular-virado-para-baixo';
import { oCadernoDoAvo } from './portugues/o-caderno-do-avo';
import ptTipScreen from './portugues/sem-gorjeta';
import ptCashBar from './portugues/duas-tacas-de-vinho';
import ptInterpreter from './portugues/italiano-avancado';
import ptRentReceipt from './portugues/um-centavo-a-mais';
import ptSecondDate from './portugues/uma-colher-ou-duas';
import ptSixWeeks from './portugues/o-sapato-do-bruno';
import ptResignationLetters from './portugues/a-caneta-verde';
import ptDivorce from './portugues/talvez';
import { jamginHyudaepon } from './coreano/jamgin-hyudaepon';
import { harabeojiuiJangbu } from './coreano/harabeoji-ui-jangbu';
import koTipScreen from './coreano/tip-eopseum';
import koCashBar from './coreano/wain-du-jan';
import koInterpreter from './coreano/iryeokseo';
import koRentReceipt from './coreano/il-senteu';
import koSecondDate from './coreano/du-beonjjae-deiteu';
import koSixWeeks from './coreano/beuruno';
import koResignationLetters from './coreano/choroksaek-pen';
import koDivorce from './coreano/sibil-cho';
import { fuseraretaSumaho } from './japones/fuserareta-sumaho';
import { sofuNoChoubo } from './japones/sofu-no-choubo';
import jaTipScreen from './japones/chiisana-botan';
import jaCashBar from './japones/nihai-no-wain';
import jaInterpreter from './japones/rirekisho-no-ichigyo';
import jaRentReceipt from './japones/ichi-sento';
import jaSecondDate from './japones/supun-wa-nihon';
import jaSixWeeks from './japones/buruno-no-ie';
import jaResignationLetters from './japones/midori-no-pen';
import jaDivorce from './japones/tabun';
import { telefonEkranomVniz } from './ruso/telefon-ekranom-vniz';
import { dedushkinaTetrad } from './ruso/dedushkina-tetrad';
import ruTipScreen from './ruso/seraya-knopka';
import ruCashBar from './ruso/dva-bokala-vina';
import ruInterpreter from './ruso/strochka-v-rezyume';
import ruRentReceipt from './ruso/lishniy-tsent';
import ruSecondDate from './ruso/vtoroe-svidanie';
import ruSixWeeks from './ruso/vtoroy-nomer';
import ruResignationLetters from './ruso/zelyonaya-ruchka';
import ruDivorce from './ruso/odinnadtsat-sekund';

export type { Historia, HistoriaLang } from './types';
export { totalQuestions, hasAudio } from './types';

export interface HistoriaLangMeta {
  /** Nombre del idioma en español, como se ve en el sitio. */
  label: string;
  flag: string;
  color: string;
  /** Cómo se llama la sección en la lengua del alumno (título del hub). */
  hubTitle: string;
}

export const HISTORIA_LANGS: Record<HistoriaLang, HistoriaLangMeta> = {
  ingles:    { label: 'Inglés',    flag: '🇬🇧', color: '#0066cc', hubTitle: 'Stories' },
  aleman:    { label: 'Alemán',    flag: '🇩🇪', color: '#dd0000', hubTitle: 'Geschichten' },
  frances:   { label: 'Francés',   flag: '🇫🇷', color: '#003189', hubTitle: 'Histoires' },
  italiano:  { label: 'Italiano',  flag: '🇮🇹', color: '#009246', hubTitle: 'Storie' },
  portugues: { label: 'Portugués', flag: '🇧🇷', color: '#009c3b', hubTitle: 'Histórias' },
  coreano:   { label: 'Coreano',   flag: '🇰🇷', color: '#534AB7', hubTitle: '이야기' },
  japones:   { label: 'Japonés',   flag: '🇯🇵', color: '#bc002d', hubTitle: '物語' },
  ruso:      { label: 'Ruso',      flag: '🇷🇺', color: '#cc0000', hubTitle: 'Истории' },
};

// Todas pasan por `balanceHistoria`: los archivos de contenido se escriben con
// la opción correcta donde caiga —es más fácil redactarlas así— y el reparto de
// posiciones se hace aquí, una sola vez. Ver la nota en types.ts sobre por qué.
const raw: Record<HistoriaLang, Historia[]> = {
  ingles:    [
    theLockedPhone, theGrandfathersLedger, theTipScreen, theCashBar, theInterpreter,
    theRentReceipt, thePriceOfASecondDate, justSixWeeks, twoResignationLetters, thatsMyDivorce,
  ],
  aleman:    [
    dasGesperrteHandy, dasKassenbuchDesGrossvaters,
    deTipScreen, deCashBar, deInterpreter, deRentReceipt,
    deSecondDate, deSixWeeks, deResignationLetters, deDivorce,
  ],
  frances:   [
    leTelephoneVerrouille, leCarnetDuGrandPere,
    frTipScreen, frCashBar, frInterpreter, frRentReceipt,
    frSecondDate, frSixWeeks, frResignationLetters, frDivorce,
  ],
  italiano:  [
    ilTelefonoCapovolto, ilQuadernoDelNonno,
    itTipScreen, itCashBar, itInterpreter, itRentReceipt,
    itSecondDate, itSixWeeks, itResignationLetters, itDivorce,
  ],
  portugues: [
    oCelularViradoParaBaixo, oCadernoDoAvo,
    ptTipScreen, ptCashBar, ptInterpreter, ptRentReceipt,
    ptSecondDate, ptSixWeeks, ptResignationLetters, ptDivorce,
  ],
  coreano:   [
    jamginHyudaepon, harabeojiuiJangbu,
    koTipScreen, koCashBar, koInterpreter, koRentReceipt,
    koSecondDate, koSixWeeks, koResignationLetters, koDivorce,
  ],
  japones:   [
    fuseraretaSumaho, sofuNoChoubo,
    jaTipScreen, jaCashBar, jaInterpreter, jaRentReceipt,
    jaSecondDate, jaSixWeeks, jaResignationLetters, jaDivorce,
  ],
  ruso:      [
    telefonEkranomVniz, dedushkinaTetrad,
    ruTipScreen, ruCashBar, ruInterpreter, ruRentReceipt,
    ruSecondDate, ruSixWeeks, ruResignationLetters, ruDivorce,
  ],
};

export const HISTORIAS_BY_LANG: Record<HistoriaLang, Historia[]> = Object.fromEntries(
  Object.entries(raw).map(([lang, list]) => [lang, list.map(balanceHistoria)]),
) as Record<HistoriaLang, Historia[]>;

export const HISTORIA_LANG_KEYS = Object.keys(HISTORIAS_BY_LANG) as HistoriaLang[];

export function getHistorias(lang: HistoriaLang): Historia[] {
  return HISTORIAS_BY_LANG[lang] ?? [];
}

export function getHistoria(lang: HistoriaLang, slug: string): Historia | undefined {
  return getHistorias(lang).find(h => h.slug === slug);
}

/** Todas las historias de todos los idiomas — lo usa el sitemap. */
export function allHistorias(): Historia[] {
  return HISTORIA_LANG_KEYS.flatMap(l => HISTORIAS_BY_LANG[l]);
}

/** Cuántas historias del idioma ya tienen todas sus grabaciones. */
export function audioReadyCount(lang: HistoriaLang): number {
  return getHistorias(lang).filter(hasAudio).length;
}
