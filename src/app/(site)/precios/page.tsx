import type { Metadata } from 'next';
import PreciosClient from './PreciosClient';
import CoursePricingClient from './CoursePricingClient';
import { catalogVersionAt, formatCOP, parseSelection, plansFor, type Query } from '@/lib/course-pricing/catalog';
import { catalogTime } from '@/lib/course-pricing/catalog-time.server';
import { courseSalesEnabled } from '@/lib/course-pricing/release';
import { bankTransferDetails } from '@/lib/course-pricing/bank-transfer.server';

// Preview can show the candidate without changing the production catalog.
const preview = process.env.COURSE_PRICING_PREVIEW === 'true' && process.env.VERCEL_ENV !== 'production';
const candidate = preview || process.env.COURSE_PRICING_ENABLED === 'true';

const legacyMetadata: Metadata = {
  title: 'Planes y Precios — Inglés, Coreano, IELTS, TOEFL',
  description:
    'Planes de IELTS, TOEFL, ICFES, Goethe y DELF con simulacros. Prueba la plataforma 3 días gratis; clases y diagnóstico con tutor son pagos.',
  keywords: [
    'precio curso inglés Colombia',
    'precio clases idiomas online',
    'preparación IELTS precio Colombia',
    'plan TOEFL precio',
    'costo clases coreano',
    'WeLearn precios',
    'clases idiomas baratos Colombia',
  ],
  openGraph: {
    title: 'Planes y Precios',
    description:
      'Planes desde $50.000/mes para varios idiomas. Consulta el precio de las clases y diagnósticos con tutor antes de agendar.',
    url: 'https://www.idiomaswl.com/precios',
  },
  alternates: { canonical: 'https://www.idiomaswl.com/precios' },
};

export async function generateMetadata(): Promise<Metadata> {
  if (!candidate) return legacyMetadata;
  const version = catalogVersionAt(new Date(await catalogTime()));
  const startingPrice = formatCOP(plansFor(version)[0].price);
  return {
    title: 'Clases de idiomas: elige tu plan | WeLearn',
    description: `Elige tu idioma, objetivo y ritmo. Clases de 100 minutos en ciclos de cuatro semanas, desde ${startingPrice} COP.`,
    robots: { index: !preview, follow: !preview },
    alternates: { canonical: 'https://www.idiomaswl.com/precios' },
    openGraph: { title: 'Tu idioma. Tu propio ritmo.', description: `Clases de idiomas desde ${startingPrice} COP por cuatro semanas.` },
  };
}

export default async function PreciosPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  if (candidate) {
    const { selection, corrected } = parseSelection(query);
    const salesEnabled = courseSalesEnabled();
    const bankTransferAvailable = salesEnabled && !!await bankTransferDetails().catch(() => null);
    return <CoursePricingClient key={JSON.stringify(selection)} catalogTime={await catalogTime()} initialSelection={selection} initialReviewing={query.paso === 'reglamento'} corrected={corrected} salesEnabled={salesEnabled} bankTransferAvailable={bankTransferAvailable} />;
  }
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://www.idiomaswl.com' },
            { '@type': 'ListItem', position: 2, name: 'Planes y Precios', item: 'https://www.idiomaswl.com/precios' },
          ],
        }) }}
      />
      <PreciosClient initialLanguage={typeof query.idioma === 'string' ? query.idioma : undefined} />
    </>
  );
}
