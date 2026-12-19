import SkillHub from '@/components/practica/SkillHub'
import type { Metadata } from 'next';
import { chatLabCards } from '@/data/practica/chatlab';
import { CourseSchema } from '@/components/practica/EducationSchema';
import { PracticaWABanner } from '@/components/PracticaWABanner';
import { listeningCard } from '@/data/practica/series/page-copy';

export const metadata: Metadata = {
  title: 'Alemán B1 — Elige una habilidad',
  description: 'Alemán B1: Konjunktiv II, Relativsätze, Passiv, temporale Konjunktionen e Indirekte Rede. 6 habilidades y conversaciones en ChatLab.',
  alternates: { canonical: 'https://www.idiomaswl.com/practica/aleman/b1' },
};

const HABILIDADES = [
  { id: 'lectura', emoji: '📖', name: 'Lectura', eng: 'Lesen', desc: '5 Texte B1 (120-150 Wörter): Alltag, Kultur, Umwelt. Konjunktiv II y Passiv en contexto.', count: '5 Texte · 30 Fragen', href: '/practica/aleman/b1/lectura' },
  { id: 'gramatica', emoji: '📐', name: 'Gramática', eng: 'Grammatik', desc: '20 temas de Konjunktiv II, Relativsätze, Passiv, tiempos narrativos, conectores, Indirekte Rede y formación de palabras. Con mapas, tablas, práctica y tres PDFs.', count: '20 Themen · 1.000 Entscheidungen', href: '/practica/aleman/b1/gramatica' },
  { id: 'escritura', emoji: '✍️', name: 'Escritura', eng: 'Schreiben', desc: '5 Aufgaben B1: formelle Briefe, Meinungsaufsätze, Vergleiche.', count: '5 geleitete Aufgaben', href: '/practica/aleman/b1/escritura' },
  { id: 'habla', emoji: '🗣️', name: 'Expresión oral', eng: 'Sprechen', desc: '20 Ausdrücke B1 für Diskussionen, Meinungen y formelle Gespräche.', count: '20 wesentliche Ausdrücke', href: '/practica/aleman/b1/habla' },
  { id: 'vocabulario', emoji: '📚', name: 'Vocabulario', eng: 'Vokabular', desc: '8 Themenbereiche × 10 Wörter. Lernkarten, MCQ y Schreiben.', count: '8 Sets · 80+ Wörter', href: '/practica/aleman/b1/vocabulario' },
  { id: 'escucha', emoji: '🎧', name: 'Escucha', eng: 'Hören', ...listeningCard('aleman', 'b1', '«Der Brief ohne Absender»: ein Brief ohne Absender, ein altes Foto und zwei Partner, die seit dreißig Jahren nicht miteinander sprechen.'), href: '/practica/aleman/b1/escucha' },
  chatLabCards.aleman,
];

export default function AlemanB1Page() {
  return (
    <>
      <CourseSchema
        name="Alemán B1 — Lectura, Gramática, Vocabulario y más"
        description="Practica Alemán nivel B1: lectura, gramática, vocabulario, escritura, habla y escucha. Ejercicios interactivos con feedback inmediato."
        url="https://www.idiomaswl.com/practica/aleman/b1"
        educationalLevel="B1"
        teaches="Alemán, habilidades MCER"
        inLanguage="al"
      />
      <SkillHub
        langHref="/practica/aleman"
        langLabel="🇩🇪 Alemán"
        levelLabel="B1"
        eyebrow="Alemán B1 — Mittelstufe"
        title="Elige una habilidad"
        lead="Seis habilidades y conversaciones en ChatLab para el alemán intermedio. Practica Konjunktiv II, Relativsätze y Passiv."
        accent="#dd0000"
        skills={HABILIDADES}
        tip={
          <>
            💡 Empieza con <strong>Grammatik</strong> para dominar el Konjunktiv II, luego practica en <strong>Lesen</strong> y <strong>Schreiben</strong>.
          </>
        }
      />
      <PracticaWABanner
        idioma="alemán"
        color="#dd0000"
        msg="Hola, estoy practicando alemán B1 en WeLearn y me gustaría agendar una clase."
      />
    </>
  );
}
