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
] as const;

export type ChatLabLanguage = typeof CHATLAB_LANGUAGES[number];
export const CHATLAB_STEPS = CHATLAB_LANGUAGES.map(language => language.id);

export function chatLabLanguage(url: URL) {
  const values = url.searchParams.getAll('lang');
  if (!values.length) return CHATLAB_LANGUAGES[0]; // Original English links and saves
  if (values.length !== 1) return undefined;
  return CHATLAB_LANGUAGES.find(language => language.id === values[0]);
}
