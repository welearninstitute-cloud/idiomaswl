// Student pages, save slots and teacher viewers must agree on the same revision.
// Only these fixed destinations may be used by the report viewer.
export const CHATLAB_LANGUAGES = [
  {
    id: 'en-US', pack: 'en-US-04', label: 'Inglés',
    practice: '/practica/ingles/historias/chatlab', viewer: '/chatlab/v4/profe.html',
    finish: 'Finish here & save', report: 'Report for your teacher', copy: 'Copy code',
  },
  {
    id: 'pt-BR', pack: 'pt-BR-01', label: 'Portugués',
    practice: '/practica/portugues/historias/chatlab', viewer: '/chatlab/v4/profe-pt.html',
    finish: 'Encerrar e salvar', report: 'Relatório para o professor', copy: 'Copiar código',
  },
  {
    id: 'fr-FR', pack: 'fr-FR-02', label: 'Francés',
    practice: '/practica/frances/historias/chatlab', viewer: '/chatlab/v4/profe-fr.html',
    finish: 'Terminer et enregistrer', report: 'Bilan pour le professeur', copy: 'Copier le code',
  },
  {
    id: 'de-DE', pack: 'de-DE-01', label: 'Alemán',
    practice: '/practica/aleman/historias/chatlab', viewer: '/chatlab/v4/profe-de.html',
    finish: 'Beenden & speichern', report: 'Bericht für die Lehrkraft', copy: 'Code kopieren',
  },
  {
    id: 'it-IT', pack: 'it-IT-01', label: 'Italiano',
    practice: '/practica/italiano/historias/chatlab', viewer: '/chatlab/v4/profe-it.html',
    finish: 'Termina e salva', report: 'Resoconto per il docente', copy: 'Copia codice',
  },
  {
    id: 'ja-JP', pack: 'ja-JP-01', label: 'Japonés',
    practice: '/practica/japones/historias/chatlab', viewer: '/chatlab/v4/profe-ja.html',
    finish: 'ここで終了・保存', report: '先生へのレポート', copy: 'コードをコピー',
  },
  {
    id: 'ko-KR', pack: 'ko-KR-01', label: 'Coreano',
    practice: '/practica/coreano/historias/chatlab', viewer: '/chatlab/v4/profe-ko.html',
    finish: '여기서 종료 및 저장', report: '선생님께 보낼 리포트', copy: '코드 복사',
  },
  {
    id: 'ru-RU', pack: 'ru-RU-01', label: 'Ruso',
    practice: '/practica/ruso/historias/chatlab', viewer: '/chatlab/v4/profe-ru.html',
    finish: 'Завершить и сохранить', report: 'Отчёт для преподавателя', copy: 'Скопировать код',
  },
] as const;

export type ChatLabLanguage = typeof CHATLAB_LANGUAGES[number];
export const CHATLAB_STEPS = CHATLAB_LANGUAGES.map(language => language.id);

export function chatLabLanguage(url: URL) {
  const values = url.searchParams.getAll('lang');
  if (!values.length) return CHATLAB_LANGUAGES[0]; // Original English links and saves
  if (values.length !== 1) return undefined;
  return CHATLAB_LANGUAGES.find(language => language.id === values[0]);
}
