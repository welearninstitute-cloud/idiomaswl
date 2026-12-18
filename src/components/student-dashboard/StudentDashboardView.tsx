import Link from 'next/link';
import Image from 'next/image';
import { signOut } from '@/lib/actions/signOut';
import { setStudentAssignmentCompleted, submitStudentAssignment } from '@/lib/actions/studentAssignments';
import { STUDENT_PRODUCT_COPY } from '@/lib/student-dashboard/catalog';
import type { StudentDashboardData } from '@/lib/student-dashboard/types';
import { isChatLabCode } from '@/lib/student-dashboard/chatlab-code';
import { StudentAssignmentWritingField } from './StudentAssignmentWritingField';
import styles from './student-dashboard.module.css';
import StudentInsights from './StudentInsights';

const STATUS_COPY = {
  creating_source: 'Configurando cobro',
  pending_initial: 'Primer pago pendiente',
  scheduled: 'Inicio programado',
  active: 'Renovación activa',
  past_due: 'Pago pendiente',
  cancel_at_period_end: 'Finaliza al terminar el periodo',
  canceled: 'Cancelada',
} as const;

const LANGUAGE_NAMES: Record<string, string> = {
  ingles: 'Inglés', coreano: 'Coreano', frances: 'Francés', aleman: 'Alemán', italiano: 'Italiano',
  portugues: 'Portugués', japones: 'Japonés', ruso: 'Ruso',
};

const PLAN_NAMES: Record<string, string> = {
  esencial: 'Esencial', constancia: 'Constancia', impulso: 'Impulso', intensivo: 'Intensivo', diario: 'Diario',
};

function dateLabel(value: string | null): string {
  if (!value) return 'Sin fecha';
  return new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Bogota' }).format(new Date(value));
}

function CourseProgress({ data }: { data: StudentDashboardData }) {
  const course = data.courses[0];
  if (!course) return null;
  const pending = data.assignments.filter((item) => item.status === 'assigned').length;
  return <section className={`${styles.section} ${styles.courseProgress}`} id="progreso" aria-labelledby="course-progress-title">
    <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>Tu evolución</p><h2 id="course-progress-title">Avance en {LANGUAGE_NAMES[course.language] ?? course.language}</h2></div><span className={styles.progressScope}>Con profesor</span></header>
    <p>Tu actividad se actualiza al completar prácticas y tareas de tu ruta de estudio.</p>
    <div className={styles.courseProgressGrid}>
      <article><strong>{data.courseProgress.completedActivities}</strong><span>prácticas completadas</span></article>
      <article><strong>{data.progress.activeDaysLast30}</strong><span>días activos en los últimos 30</span></article>
      <article><strong>{data.progress.currentStreak}</strong><span>días de constancia</span></article>
      <article><strong>{pending}</strong><span>asignaciones pendientes</span></article>
    </div>
    <small>Última práctica completada: {dateLabel(data.courseProgress.lastCompletedAt)}.</small>
  </section>;
}

function Assignments({ data, preview }: { data: StudentDashboardData; preview: boolean }) {
  if (!data.courses.length && !data.assignments.length) return null;
  return <section className={`${styles.section} ${styles.assignmentSection}`} id="asignaciones" aria-labelledby="assignments-title">
    <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>Trabajo con tu profesor</p><h2 id="assignments-title">Mis asignaciones</h2></div><span className={styles.assignmentCount}>{data.assignments.filter((item) => item.status === 'assigned').length} pendientes</span></header>
    {data.assignments.length ? <div className={styles.assignmentList}>{data.assignments.map((assignment) => <article className={assignment.status === 'completed' ? styles.assignmentDone : ''} key={assignment.id}>
      <div className={styles.assignmentCheck}>{assignment.status === 'completed' ? '✓' : '○'}</div>
      <div><span>{assignment.status === 'completed' ? `Entregada ${dateLabel(assignment.submittedAt ?? assignment.completedAt)}` : assignment.dueAt ? `Entrega ${dateLabel(assignment.dueAt)}` : 'Sin fecha límite'}</span><h3>{assignment.title}</h3><p>{assignment.instructions}</p>{assignment.resourceUrl ? <Link href={assignment.resourceUrl}>Abrir material →</Link> : null}
        {assignment.status === 'assigned' && !preview ? <form action={submitStudentAssignment} className={styles.submissionForm}><input type="hidden" name="assignmentId" value={assignment.id} /><StudentAssignmentWritingField title={assignment.title} instructions={assignment.instructions} /><input aria-label={`Enlace de entrega para ${assignment.title}`} name="submissionUrl" type="url" placeholder="https://... enlace de tu entrega (opcional)" /><button type="submit">Entregar tarea</button></form> : null}
        {assignment.submissionText ? <div className={styles.submissionBox}><strong>Tu entrega</strong><p>{isChatLabCode(assignment.submissionText) ? 'Código de ChatLab entregado.' : assignment.submissionText}</p>{assignment.submissionUrl ? <a href={assignment.submissionUrl} target="_blank" rel="noreferrer">Abrir enlace entregado →</a> : null}</div> : assignment.submissionUrl ? <div className={styles.submissionBox}><strong>Tu entrega</strong><a href={assignment.submissionUrl} target="_blank" rel="noreferrer">Abrir enlace entregado →</a></div> : null}
        {assignment.teacherFeedback ? <div className={styles.feedbackBox}><strong>Retroalimentación de tu profesor</strong><p>{assignment.teacherFeedback}</p></div> : null}
      </div>
      {assignment.status === 'completed' && !preview ? <form action={setStudentAssignmentCompleted}><input type="hidden" name="assignmentId" value={assignment.id} /><input type="hidden" name="completed" value="false" /><button type="submit">Reabrir entrega</button></form> : preview ? <button type="button" disabled>{assignment.status === 'completed' ? 'Entregada' : 'Entregar'}</button> : null}
    </article>)}</div> : <div className={styles.empty}><span aria-hidden="true">✓</span><div><h3>Todo al día</h3><p>Tu profesor todavía no ha dejado nuevas asignaciones.</p></div></div>}
  </section>;
}

function nextAction(data: StudentDashboardData) {
  const { access } = data;
  if (!data.dataAvailable) return { title: 'No pudimos comprobar tu acceso', body: 'Tu contenido seguirá bloqueado hasta que podamos verificar tus compras.', href: '/contacto', cta: 'Pedir ayuda' };
  if (access.state === 'active' && access.exam?.mocks[0]) {
    const completed = new Set(data.attempts.map((attempt) => attempt.mockId).filter(Boolean));
    const nextMock = access.exam.mocks.find((mock) => !completed.has(mock.id)) ?? access.exam.mocks[0];
    return { title: data.attempts.length ? 'Sigue con tu ruta' : 'Empieza tu primer simulacro', body: nextMock.title, href: nextMock.href, cta: 'Comenzar ahora' };
  }
  if (access.state === 'consumed' && data.attempts[0]) {
    return { title: 'Tu reporte está listo', body: 'Tu compra incluía un intento. Puedes consultar el resultado cuando quieras.', href: data.attempts[0].reportHref, cta: 'Ver mi reporte' };
  }
  if (data.courses.length) {
    const course = data.courses[0];
    const task = data.assignments.find((item) => item.status === 'assigned' && item.resourceUrl?.startsWith('/'));
    return task
      ? { title: 'Continúa con tu asignación', body: task.title, href: task.resourceUrl!, cta: 'Abrir actividad' }
      : { title: 'Sigue practicando tu idioma', body: `${LANGUAGE_NAMES[course.language] ?? course.language} · ${course.objective}`, href: `/practica/${course.language}/a1`, cta: 'Ir a práctica' };
  }
  return { title: 'Escoge cómo quieres practicar', body: 'Selecciona un examen y un plan para activar tu espacio personal.', href: '/registro', cta: 'Ver planes' };
}

function ProductCard({ data, cardId = 'primary' }: { data: StudentDashboardData; cardId?: string }) {
  const { access, subscription } = data;
  const product = access.product ? STUDENT_PRODUCT_COPY[access.product] : null;
  const isAvailable = access.state === 'active' || access.state === 'consumed';
  return <section className={styles.productCard} aria-labelledby={`product-title-${cardId}`}>
    <div className={styles.productTop}>
      <div>
        <p className={styles.eyebrow}>Mi acceso Xpress</p>
        <h2 id={`product-title-${cardId}`}>{product?.label ?? 'Sin plan activo'}</h2>
        <p>{product?.summary ?? 'Cuando una compra quede aprobada, aparecerá aquí automáticamente.'}</p>
      </div>
      <span className={`${styles.status} ${isAvailable ? styles.statusActive : styles.statusQuiet}`}>
        {access.state === 'active' ? 'Activo' : access.state === 'consumed' ? 'Usado' : access.state === 'expired' ? 'Vencido' : 'Sin acceso'}
      </span>
    </div>
    {product ? <dl className={styles.productFacts}>
      <div><dt>Plan</dt><dd>{product.price} · {product.billing}</dd></div>
      <div><dt>Examen</dt><dd>{access.exam ? `${access.exam.flag} ${access.exam.name}` : 'Por confirmar'}</dd></div>
      <div><dt>Vigencia actual</dt><dd>{access.endsAt ? `${dateLabel(access.startsAt)} – ${dateLabel(access.endsAt)}` : `Desde ${dateLabel(access.startsAt)}`}</dd></div>
    </dl> : null}
    {subscription ? <div className={styles.subscriptionStrip}>
      <div><span>Suscripción</span><strong>{STATUS_COPY[subscription.status]}</strong></div>
      <div><span>{subscription.status === 'cancel_at_period_end' ? 'Acceso hasta' : 'Próximo cobro'}</span><strong>{dateLabel(subscription.status === 'cancel_at_period_end' ? subscription.periodEndsAt : subscription.nextChargeAt)}</strong></div>
      <Link href="/suscripcion/examenes">Administrar</Link>
    </div> : null}
    {(access.product === 'personalized' || access.product === 'welearn') && access.state === 'active' ? <div className={styles.aiNotice}>
      <span aria-hidden="true">✦</span><p><strong>Revisión personalizada incluida.</strong> Recibirás observaciones concretas sobre tus resultados y los aspectos que conviene reforzar.</p>
    </div> : null}
  </section>;
}

function AttemptRow({ attempt }: { attempt: StudentDashboardData['attempts'][number] }) {
  return <article className={styles.attempt}>
    <div className={styles.score} aria-label={attempt.score === null ? attempt.scoreLabel : `${attempt.score} por ciento`}><strong>{attempt.score ?? '✓'}</strong>{attempt.score !== null ? <span>%</span> : null}</div>
    <div className={styles.attemptBody}><span>{dateLabel(attempt.createdAt)} · {attempt.examFlag} {attempt.examName}</span><h3>{attempt.title}</h3><p>{attempt.feedbackState === 'delivered' ? 'Feedback personalizado disponible' : attempt.feedbackState === 'processing' ? 'Preparando feedback personalizado' : attempt.feedbackState === 'failed' ? 'Retomaremos tu revisión' : attempt.feedbackState === 'available' ? 'Feedback personalizado incluido' : 'Corrección automática guardada'}</p></div>
    <Link href={attempt.reportHref}>{attempt.reportAvailable ? 'Ver reporte' : 'Seguir practicando'} <span aria-hidden="true">→</span></Link>
  </article>;
}

function Attempts({ data }: { data: StudentDashboardData }) {
  const attempts = data.attempts.slice(0, 6);
  const older = data.attempts.slice(6);
  return <section className={styles.section} aria-labelledby="attempts-title">
    <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>Resultados guardados</p><h2 id="attempts-title">Mis intentos</h2></div><span>{data.attempts.length} con acceso verificado</span></header>
    {attempts.length ? <><div className={styles.attemptList}>{attempts.map((attempt) => <AttemptRow key={attempt.id} attempt={attempt} />)}</div>
      {older.length ? <details className={styles.olderAttempts}><summary>Ver {older.length} intentos anteriores</summary><div className={styles.attemptList}>{older.map((attempt) => <AttemptRow key={attempt.id} attempt={attempt} />)}</div></details> : null}
    </> : <div className={styles.empty}><span aria-hidden="true">◎</span><div><h3>Todavía no hay intentos</h3><p>Cuando termines un simulacro, su resultado aparecerá aquí.</p></div></div>}
  </section>;
}

function MockLibrary({ data }: { data: StudentDashboardData }) {
  const { access } = data;
  const canPractice = access.state === 'active';
  const mocks = canPractice ? access.exam?.mocks.slice(0, 8) ?? [] : [];
  if (!access.exam || !canPractice) return null;
  const completed = new Set(data.attempts.map((attempt) => attempt.mockId).filter(Boolean));
  return <section className={styles.section} aria-labelledby="mocks-title">
    <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>{access.exam.language}</p><h2 id="mocks-title">Simulacros de {access.exam.name}</h2></div><Link href={access.exam.hubHref}>Ver todos</Link></header>
    <div className={styles.mockGrid}>{mocks.map((mock, index) => <Link className={styles.mockCard} href={mock.href} key={mock.id}>
      <span className={styles.mockNumber}>{String(index + 1).padStart(2, '0')}</span>
      <div><p>{completed.has(mock.id) ? 'Completado' : index === 0 ? 'Recomendado' : 'Disponible'}</p><h3>{mock.title}</h3><span>{mock.parts} partes · {mock.questions} preguntas</span></div>
      <b aria-hidden="true">↗</b>
    </Link>)}</div>
  </section>;
}

function Courses({ courses, examName }: { courses: StudentDashboardData['courses']; examName?: string }) {
  return <section className={`${styles.section} ${styles.courseSection}`} id="clases" aria-labelledby="courses-title">
    <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>Clases con profesor</p><h2 id="courses-title">Mi acompañamiento</h2></div><Link href="/precios">Añadir clases</Link></header>
    {courses.length ? <div className={styles.courseGrid}>{courses.map((course) => <article className={styles.courseCard} key={course.id}>
      <div className={styles.teacherMark} aria-hidden="true"><span /><span /><span /></div>
      <div><span>{PLAN_NAMES[course.plan] ?? course.plan}</span><h3>{LANGUAGE_NAMES[course.language] ?? course.language} · {course.objective}</h3><p>{course.classes} clases de 100 minutos · {course.sessions} sesiones</p></div>
      <a href="https://wa.me/573005004253?text=Hola%2C%20quiero%20coordinar%20mis%20clases%20de%20WeLearn." rel="noreferrer" target="_blank">Coordinar por WhatsApp</a>
    </article>)}</div> : <div className={styles.courseOffer}>
      <div><span aria-hidden="true">◒</span><div><h3>{examName ? `¿Quieres preparar ${examName} con profesor?` : '¿Quieres avanzar con un profesor?'}</h3><p>Escoge el plan de clases, lee el reglamento y completa la inscripción por separado.</p></div></div>
      <Link href="/precios">Ver clases y precios</Link>
    </div>}
  </section>;
}

export default function StudentDashboardView({ data, preview = false }: { data: StudentDashboardData; preview?: boolean }) {
  const action = nextAction(data);
  const guidedOnly = data.courses.length > 0 && data.accesses.length === 0 && !data.access.product;
  const initial = data.name.trim().charAt(0).toUpperCase() || 'E';
  const completed = data.attempts.length;
  const best = data.attempts.reduce<number | null>((value, attempt) => attempt.score === null ? value : Math.max(value ?? 0, attempt.score), null);
  const activeAccesses = data.accesses.length ? data.accesses : data.access.product ? [data.access] : [];
  const availableMocks = activeAccesses.reduce((sum, access) => sum + (access.exam?.mocks.length ?? 0), 0);
  return <div className={styles.shell} data-testid="student-dashboard" data-plan={activeAccesses.map((access) => access.product).filter(Boolean).join(',') || 'none'}>
    <aside className={styles.sidebar}>
      <Link className={styles.brand} href="/"><b>We</b>Learn<span>Student space</span></Link>
      <nav aria-label="Panel del estudiante">
        <Link className={styles.navActive} href="/dashboard/student"><span>⌂</span>Inicio</Link>
        <a href="#progreso"><span>↗</span>Mi progreso</a>
        {!guidedOnly ? <a href="#simulacros"><span>▤</span>Simulacros</a> : null}
        {!guidedOnly || data.attempts.length ? <a href="#resultados"><span>◔</span>Resultados</a> : null}
        {data.courses.length || data.assignments.length ? <a href="#asignaciones"><span>✓</span>Asignaciones</a> : null}
        <a href="#clases"><span>◉</span>Mis clases</a>
        <Link href="/dashboard/student/perfil"><span>♙</span>Mi perfil</Link>
      </nav>
      <div className={styles.sidebarBottom}><div className={styles.person}><b>{data.avatarUrl ? <Image src={data.avatarUrl} alt="" width={35} height={35} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : initial}</b><div><strong>{data.name}</strong><span>{data.email}</span></div></div>{preview ? <span className={styles.previewTag}>Vista de revisión</span> : <form action={signOut}><button type="submit">Cerrar sesión</button></form>}</div>
    </aside>
    <main className={styles.main}>
      <details className={styles.mobileMenu}><summary><span className={styles.mobileBrand}><b>We</b>Learn</span><span>Menú</span></summary><nav><Link href="/dashboard/student">Inicio</Link><a href="#progreso">Mi progreso</a>{!guidedOnly ? <a href="#simulacros">Simulacros</a> : null}{!guidedOnly || data.attempts.length ? <a href="#resultados">Resultados</a> : null}{data.courses.length || data.assignments.length ? <a href="#asignaciones">Asignaciones</a> : null}<a href="#clases">Mis clases</a></nav></details>
      <header className={styles.hero}>
        <div><p>Tu espacio de estudio</p><h1>Hola, {data.name.split(' ')[0]}.</h1><span>{data.access.exam ? `${data.access.exam.flag} ${data.access.exam.name}` : guidedOnly ? `${LANGUAGE_NAMES[data.courses[0].language] ?? data.courses[0].language} · clases con profesor` : 'Todo listo para empezar'}</span></div>
        <div className={styles.heroShapes} aria-hidden="true"><i /><i /><i /></div>
      </header>
      <div className={styles.content}>
        <section className={styles.actionCard} style={{ '--exam-color': data.access.exam?.color ?? '#ef3340' } as React.CSSProperties}>
          <div><p className={styles.eyebrow}>Siguiente paso</p><h2>{action.title}</h2><p>{action.body}</p></div><Link href={action.href}>{action.cta} <span aria-hidden="true">→</span></Link>
        </section>
        {guidedOnly ? <div className={styles.metrics}><article><span>Clases contratadas</span><strong>{data.courses.reduce((sum, course) => sum + course.classes, 0)}</strong><small>en tus planes de estudio</small></article><article><span>Prácticas terminadas</span><strong>{data.courseProgress.completedActivities}</strong><small>guardadas en tu cuenta</small></article><article><span>Tareas pendientes</span><strong>{data.assignments.filter((item) => item.status === 'assigned').length}</strong><small>de tu profesor</small></article></div>
          : <div className={styles.metrics}><article><span>Intentos</span><strong>{completed}</strong><small>guardados en tu cuenta</small></article><article><span>Mejor resultado</span><strong>{best === null ? '—' : `${best}%`}</strong><small>{best === null ? 'Completa tu primer mock' : 'entre tus intentos'}</small></article><article><span>Simulacros disponibles</span><strong>{availableMocks}</strong><small>en {activeAccesses.length || 0} examen{activeAccesses.length === 1 ? '' : 'es'}</small></article></div>}
        {guidedOnly ? <Courses courses={data.courses} /> : activeAccesses.length
          ? <div>{activeAccesses.map((access) => <ProductCard key={access.exam?.slug ?? access.product ?? 'access'} cardId={access.exam?.slug ?? 'access'} data={{ ...data, access, subscription: data.subscriptions.find((item) => item.examSlug === access.exam?.slug) ?? null }} />)}</div>
          : <ProductCard data={data} />}
        {guidedOnly ? <CourseProgress data={data} /> : <StudentInsights data={data} asOf={new Date().toISOString()} />}
        <Assignments data={data} preview={preview} />
        <div id="simulacros">{activeAccesses.map((access) => <MockLibrary key={access.exam?.slug ?? access.product ?? 'access'} data={{ ...data, access }} />)}</div>
        <div id="resultados">{data.access.product || data.attempts.length ? <Attempts data={data} /> : null}</div>
        {guidedOnly ? null : <Courses courses={data.courses} examName={data.access.exam?.name} />}
      </div>
    </main>
  </div>;
}
