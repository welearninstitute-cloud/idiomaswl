import { languages, sections, type Locale } from './shared';
import s from './classroom.module.css';

export function Selectors({ language, section, specific, onLanguage, onSection }: {
  language: Locale | ''; section: string; specific?: boolean;
  onLanguage: (lang: Locale | '') => void; onSection: (id: string) => void;
}) {
  return <div className={s.filters}>
    <label>Idioma
      <select aria-label="Idioma" value={language} onChange={e => onLanguage(e.target.value as Locale | '')}>
        {!specific && <option value="">Todos los idiomas</option>}
        {languages.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}
      </select>
    </label>
    <label>Misión o chat
      <select aria-label="Misión o chat" value={section} onChange={e => onSection(e.target.value)}>
        {!specific && <option value="">Todo ChatLab</option>}
        {[true, false].map(group => <optgroup key={String(group)} label={group ? 'Misiones de grupo' : 'Chats individuales'}>
          {sections.filter(o => o.group === group).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
        </optgroup>)}
      </select>
    </label>
  </div>;
}
