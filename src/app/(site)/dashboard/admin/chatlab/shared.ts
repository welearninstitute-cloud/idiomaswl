import { CHATLAB_LANGUAGES, type ChatLabLanguage } from '@/lib/student-dashboard/chatlab-languages';

export type Locale = ChatLabLanguage['id'];
export const languageName = (id: Locale) => CHATLAB_LANGUAGES.find(l => l.id === id)!.label;
export const languages = CHATLAB_LANGUAGES;
export const contacts = ['Mia', 'Zoe', 'Eli', 'Ivy', 'Jay', 'Ben', 'Sam', 'Dan', 'Leo', 'Gus', 'Ray'];
export const sections = [
  ...['Trabajo', 'Amigas'].flatMap((name, index) => [1, 2, 3].map(n => ({
    id: (index ? 'girls-' : 'office-') + n, name: name + ' · Misión ' + n, group: true,
  }))),
  ...contacts.map(name => ({ id: name.toLowerCase(), name, group: false })),
];
export const findSection = (id: string) => sections.find(s => s.id === id);
export type GuideSelection = { language: Locale; section: string; turn: number };

export function guideHandouts(guide: { locale: Locale; section: string } | null, present: boolean) {
  if (present || !guide || !findSection(guide.section)?.group) return [];
  return ['estudiante', 'docente'].map(edition => ({
    edition,
    href: '/dashboard/admin/chatlab/handout?' + new URLSearchParams({ lang: guide.locale, section: guide.section, edition }),
  }));
}

export const reportLink = (id: string, lang: Locale) => '/dashboard/admin/estudiantes/' + id + '/chatlab?lang=' + lang;
export const normalize = (s: string) => s.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’‘]/g, "'");
