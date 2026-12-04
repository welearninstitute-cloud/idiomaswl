import 'server-only'
import Image from 'next/image'
import { BookOpen, ExternalLink, FileText, FolderArchive } from 'lucide-react'
import styles from './admin-navigation.module.css'
import reviewBooks from './review-books.json'
import { readyReviewBooks, type ReadyReviewBook } from './review-book-catalog'

const ITALIAN_A1_FILES = [
  {
    title: 'Libro del estudiante',
    detail: 'PDF · 302 páginas',
    href: 'https://drive.google.com/file/d/1LTVvL3YbkPCO2veHMbWvUCNIEI0X2-EM/view?usp=drivesdk',
    Icon: FileText,
  },
  {
    title: 'Edición con soluciones',
    detail: 'PDF · 414 páginas',
    href: 'https://drive.google.com/file/d/1lVTNHlHRbSgcosaogFTI8ytvjunpX7wN/view?usp=drivesdk',
    Icon: BookOpen,
  },
  {
    title: 'Fuente editable',
    detail: 'ZIP · 24 capítulos',
    href: 'https://drive.google.com/file/d/1xWov6oUkYIDLMOsFQaBUSkbeTJPnQqG0/view?usp=drivesdk',
    Icon: FolderArchive,
  },
] as const

const PORTUGUESE_A1_FILES = [
  {
    title: 'Libro del estudiante',
    detail: 'PDF · 205 páginas',
    href: 'https://drive.google.com/file/d/1PbfRmf4n1SYKDKdM01pim4GvNOgtCndQ/view?usp=drivesdk',
    Icon: FileText,
  },
  {
    title: 'Edición del profesor con soluciones',
    detail: 'PDF · 260 páginas',
    href: 'https://drive.google.com/file/d/1I4PXiO-uizyv0xVhuruLBzRkEel5ZIXb/view?usp=drivesdk',
    Icon: BookOpen,
  },
  {
    title: 'Fuente editable',
    detail: 'ZIP · 20 capítulos',
    href: 'https://drive.google.com/file/d/1_o6N1DFGyrvGJiugMH-D9QypfAcuhiFi/view?usp=drivesdk',
    Icon: FolderArchive,
  },
] as const

const GERMAN_A1_FILES = [
  {
    title: 'Libro del estudiante',
    detail: 'PDF · 203 páginas',
    href: 'https://drive.google.com/file/d/1yCND10c1W_bpYR9ENSFeWYxX04LBIpFJ/view?usp=drivesdk',
    Icon: FileText,
  },
  {
    title: 'Profesor · parte 1 de 2',
    detail: 'PDF · páginas 1–129',
    href: 'https://drive.google.com/file/d/1Vjgeaj_FtpoKh83-QE8r-AxRc6TbBK0c/view?usp=drivesdk',
    Icon: BookOpen,
  },
  {
    title: 'Profesor · parte 2 de 2',
    detail: 'PDF · páginas 130–260 y soluciones',
    href: 'https://drive.google.com/file/d/1RzEdMEt9HcsNjFqj3gke6ZzHP6cL0Lwe/view?usp=drivesdk',
    Icon: BookOpen,
  },
  {
    title: 'Fuente editable',
    detail: 'ZIP · 24 capítulos',
    href: 'https://drive.google.com/file/d/1Z8DaJqDMszraAo78eDR0tT0lgtRDQ3I6/view?usp=drivesdk',
    Icon: FolderArchive,
  },
] as const

const NORWEGIAN_A1_FILES = [
  {
    title: 'Libro del estudiante',
    detail: 'PDF · 302 páginas',
    href: 'https://drive.google.com/file/d/1riffFka9UllhTfM2wAVcvET3uoXxXL5M/view?usp=drivesdk',
    Icon: FileText,
  },
  {
    title: 'Soluciones y guía docente',
    detail: 'PDF · 113 páginas',
    href: 'https://drive.google.com/file/d/1ObPLdNbHQBvHUniNClD9ET3X1FTpnorb/view?usp=drivesdk',
    Icon: BookOpen,
  },
  {
    title: 'Fuentes y manifiesto',
    detail: 'ZIP · 24 unidades y auditoría',
    href: 'https://drive.google.com/file/d/1PCHeWWbxj4SUeDKWGCFabzFcbiWtoHTC/view?usp=drivesdk',
    Icon: FolderArchive,
  },
  {
    title: 'Cubierta del estudiante',
    detail: 'PDF · pieza de producción',
    href: 'https://drive.google.com/file/d/14xrhmGSQXxDXYXPVzcEpQemUMB9qxhlG/view?usp=drivesdk',
    Icon: FileText,
  },
  {
    title: 'Cubierta de la guía',
    detail: 'PDF · pieza de producción',
    href: 'https://drive.google.com/file/d/1-93dVKOZj7IvTl0-m8k7-LOF7Cm90hM8/view?usp=drivesdk',
    Icon: FileText,
  },
  {
    title: 'Contraportada',
    detail: 'PDF · pieza independiente',
    href: 'https://drive.google.com/file/d/1IGNaFuM2eVFfBfA3FRpQM36-zBViXEXU/view?usp=drivesdk',
    Icon: FileText,
  },
] as const

const REVIEW_BOOKS = readyReviewBooks(reviewBooks)
const REVIEW_GERMAN_BOOK = REVIEW_BOOKS.find(book => book.id === 'aleman-a1')
const OTHER_REVIEW_BOOKS = REVIEW_BOOKS.filter(book => book.id !== 'aleman-a1')

function EditorialReviewBookCard({ book }: { book: ReadyReviewBook }) {
  const titleId = book.id === 'aleman-a1' ? 'german-a1-title' : `${book.id}-review-title`

  return (
    <article className={styles.bookCard} aria-labelledby={titleId}>
      <div className={styles.bookCover}>
        <Image src={book.cover} alt={`Portada de ${book.title}`} width={637} height={900} />
      </div>
      <div className={styles.bookDetails}>
        <div className={styles.bookTags}>
          <span>{book.version}</span>
          <span>{book.language}</span>
          <span>{book.level}</span>
          <span>En revisión editorial</span>
        </div>
        <h2 id={titleId}>{book.title}</h2>
        <p className={styles.bookByline}>{book.byline}</p>
        <p className={styles.bookDescription}>{book.description}</p>
        <h3>Archivos del libro</h3>
        <div className={`${styles.bookFiles} ${styles.bookFilesTwoColumn}`}>
          {book.files.map(({ key, title, detail, kind, href }) => {
            const Icon = kind === 'source' ? FolderArchive : kind === 'teacher' ? BookOpen : FileText
            return (
              <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}: abrir archivo privado en Google Drive`}>
                <span className={styles.bookFileIcon}><Icon size={20} /></span>
                <span className={styles.bookFileText}><strong>{title}</strong><small>{detail}</small></span>
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            )
          })}
        </div>
        <p className={styles.bookAccessNote}>Abre los archivos privados de Drive con una cuenta del equipo con acceso.</p>
      </div>
    </article>
  )
}

export default function AdminBookCatalog() {
  return (
    <section className={styles.booksSection} aria-labelledby="admin-books-title">
      <header className={styles.booksHeader}>
        <div>
          <p className={styles.booksEyebrow}>Biblioteca editorial · Uso interno</p>
          <h1 id="admin-books-title">Libros</h1>
          <p>Materiales de estudio y archivos de trabajo del equipo WeLearn.</p>
        </div>
        <span className={styles.booksCount}>{4 + OTHER_REVIEW_BOOKS.length} títulos</span>
      </header>

      <article className={styles.bookCard} aria-labelledby="italian-a1-title">
        <div className={styles.bookCover}>
          <Image
            src="/images/books/progetto-italiano-a1-v1-1.png"
            alt="Portada de la versión 1.1 de Progetto Italiano A1 de WeLearn"
            width={637}
            height={900}
          />
        </div>
        <div className={styles.bookDetails}>
          <div className={styles.bookTags}>
            <span>Versión 1.1</span><span>Italiano</span><span>A1 · MCER</span><span>En revisión editorial</span>
          </div>
          <h2 id="italian-a1-title">Progetto Italiano A1</h2>
          <p className={styles.bookByline}>José David Duarte Silva y Zhanna Korzh · Idiomas WeLearn</p>
          <p className={styles.bookDescription}>
            Material de clase para hispanohablantes con explicaciones, tablas,
            lectura, escucha, práctica en parejas y soluciones comentadas.
          </p>
          <dl className={styles.bookFacts}>
            <div><dt>Capítulos</dt><dd>24</dd></div>
            <div><dt>Ejercicios</dt><dd>694</dd></div>
            <div><dt>Audios vinculados</dt><dd>20</dd></div>
          </dl>
          <h3>Archivos del libro</h3>
          <div className={styles.bookFiles}>
            {ITALIAN_A1_FILES.map(({ title, detail, href, Icon }) => (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}: abrir archivo privado en Google Drive`}>
                <span className={styles.bookFileIcon}><Icon size={20} /></span>
                <span className={styles.bookFileText}><strong>{title}</strong><small>{detail}</small></span>
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className={styles.bookAccessNote}>
            La salida comercial está pendiente de la prueba física y el pilotaje.
            Abre los archivos privados de Drive con la cuenta WeLearn o una cuenta del equipo con acceso.
          </p>
        </div>
      </article>

      <article className={styles.bookCard} aria-labelledby="portuguese-a1-title">
        <div className={styles.bookCover}>
          <Image
            src="/images/books/welearn-portugues-a1.png"
            alt="Portada de WeLearn Portugués A1, edición del estudiante"
            width={637}
            height={900}
          />
        </div>
        <div className={styles.bookDetails}>
          <div className={styles.bookTags}>
            <span>Portugués brasileño</span><span>A1 · MCER</span><span>En revisión editorial</span>
          </div>
          <h2 id="portuguese-a1-title">WeLearn Portugués A1</h2>
          <p className={styles.bookByline}>José David Duarte Silva · Idiomas WeLearn</p>
          <p className={styles.bookDescription}>
            El alfabeto y la pronunciación se trabajan desde el inicio. Después siguen
            20 capítulos con explicaciones, tablas, lecturas, audios y práctica escrita,
            más cuatro repasos. La edición del estudiante tiene espacio para responder;
            la del profesor reúne las soluciones.
          </p>
          <dl className={styles.bookFacts}>
            <div><dt>Capítulos</dt><dd>20</dd></div>
            <div><dt>Actividades</dt><dd>587</dd></div>
            <div><dt>Audios vinculados</dt><dd>20</dd></div>
          </dl>
          <h3>Archivos del libro</h3>
          <div className={styles.bookFiles}>
            {PORTUGUESE_A1_FILES.map(({ title, detail, href, Icon }) => (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}: abrir archivo privado en Google Drive`}>
                <span className={styles.bookFileIcon}><Icon size={20} /></span>
                <span className={styles.bookFileText}><strong>{title}</strong><small>{detail}</small></span>
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className={styles.bookAccessNote}>
            Pendiente la lectura final del autor y una prueba física de imprenta. Los archivos son privados en Drive;
            ábrelos con la cuenta WeLearn o una cuenta del equipo con acceso.
          </p>
        </div>
      </article>

      {REVIEW_GERMAN_BOOK ? <EditorialReviewBookCard book={REVIEW_GERMAN_BOOK} /> : (
        <article className={styles.bookCard} aria-labelledby="german-a1-title">
          <div className={styles.bookCover}>
            <Image
              src="/images/books/welearn-aleman-a1.png"
              alt="Portada de WeLearn Alemán A1, edición del estudiante"
              width={637}
              height={900}
            />
          </div>
          <div className={styles.bookDetails}>
            <div className={styles.bookTags}>
              <span>Alemán</span><span>A1 · MCER</span><span>En revisión editorial</span>
            </div>
            <h2 id="german-a1-title">WeLearn Alemán A1</h2>
            <p className={styles.bookByline}>José David Duarte Silva · Idiomas WeLearn</p>
            <p className={styles.bookDescription}>
              Veinticuatro capítulos con gramática paso a paso, escenas, lectura,
              escucha y práctica escrita. La edición docente añade respuestas
              razonadas, transcripciones y guiones de dictado.
            </p>
            <dl className={styles.bookFacts}>
              <div><dt>Capítulos</dt><dd>24</dd></div>
              <div><dt>Páginas del estudiante</dt><dd>203</dd></div>
              <div><dt>Audios vinculados</dt><dd>20</dd></div>
            </dl>
            <h3>Archivos del libro</h3>
            <div className={`${styles.bookFiles} ${styles.bookFilesTwoColumn}`}>
              {GERMAN_A1_FILES.map(({ title, detail, href, Icon }) => (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}: abrir archivo privado en Google Drive`}>
                  <span className={styles.bookFileIcon}><Icon size={20} /></span>
                  <span className={styles.bookFileText}><strong>{title}</strong><small>{detail}</small></span>
                  <ExternalLink size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className={styles.bookAccessNote}>
              La edición del profesor se consulta en dos partes y contiene las soluciones.
              Los archivos son privados en Drive; ábrelos con la cuenta WeLearn o
              una cuenta del equipo con acceso. Pendientes la lectura final del autor
              y la prueba física de imprenta.
            </p>
          </div>
        </article>
      )}

      <article className={styles.bookCard} aria-labelledby="norwegian-a1-title">
        <div className={styles.bookCover}>
          <Image
            src="/images/books/welearn-noruego-a1.png"
            alt="Portada de WeLearn Noruego A1, edición del estudiante"
            width={637}
            height={900}
          />
        </div>
        <div className={styles.bookDetails}>
          <div className={styles.bookTags}>
            <span>Noruego · Bokmål</span><span>A1 · MCER</span><span>En revisión editorial</span>
          </div>
          <h2 id="norwegian-a1-title">WeLearn Noruego A1</h2>
          <p className={styles.bookByline}>José David Duarte Silva y Zhanna Korzh · Idiomas WeLearn</p>
          <p className={styles.bookDescription}>
            Veinticuatro unidades para adultos hispanohablantes con diálogos, avisos,
            horarios y mensajes originales. Cada unidad une lectura, forma, escucha
            mediante lectura docente, interacción y recuperación. La guía contiene
            soluciones, guiones y criterios de evaluación.
          </p>
          <dl className={styles.bookFacts}>
            <div><dt>Unidades</dt><dd>24</dd></div>
            <div><dt>Páginas estudiante / guía</dt><dd>302 / 113</dd></div>
            <div><dt>Guiones docentes</dt><dd>49</dd></div>
          </dl>
          <h3>Archivos del libro</h3>
          <div className={`${styles.bookFiles} ${styles.bookFilesTwoColumn}`}>
            {NORWEGIAN_A1_FILES.map(({ title, detail, href, Icon }) => (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}: abrir archivo privado en Google Drive`}>
                <span className={styles.bookFileIcon}><Icon size={20} /></span>
                <span className={styles.bookFileText}><strong>{title}</strong><small>{detail}</small></span>
                <ExternalLink size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className={styles.bookAccessNote}>
            Revisión interna completa. Pendientes la lectura externa de Bokmål y una prueba de aula.
            Los archivos son privados de Drive; esta ficha no publica el libro para estudiantes.
            Las escuchas son lecturas docentes, sin MP3 ni QR.
          </p>
        </div>
      </article>

      {OTHER_REVIEW_BOOKS.map(book => <EditorialReviewBookCard key={book.id} book={book} />)}
    </section>
  )
}
