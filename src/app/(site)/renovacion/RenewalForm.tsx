'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { formatCOP, plansFor, type CatalogVersion } from '@/lib/course-pricing/catalog';
import { RENEWAL_TERMS, RENEWAL_TERMS_VERSION, RENEWAL_PRIVACY_VERSION, RENEWAL_PRIVACY_NOTICE, type RenewalOffer } from '@/lib/course-pricing/renewal';
import receipt from '../inscripcion/course-order.module.css';
import styles from './renewal.module.css';

type Match = { id: string; offer: RenewalOffer; catalogVersion: CatalogVersion; transferAvailable: boolean };
const supportUrl = 'https://wa.me/573005004253?text=' + encodeURIComponent('Hola, necesito ayuda con la renovación de mi plan en WeLearn.');

async function post<T>(body: Record<string, unknown>): Promise<T> {
  const response = await fetch('/api/course-renewals', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(result?.message || 'No pudimos completar la solicitud. Intenta de nuevo.');
  return result as T;
}

export default function RenewalForm() {
  const [offer, setOffer] = useState<Match | null>(null);
  const [lookup, setLookup] = useState({ name: '', email: '', phone: '' });
  const [changingPlan, setChangingPlan] = useState(false);
  const [planId, setPlanId] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const restoreFocus = useRef(false);
  const lookupHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (offer) heading.current?.focus();
    else if (restoreFocus.current) {
      lookupHeading.current?.focus();
      restoreFocus.current = false;
    }
  }, [offer]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMessage('');
    try {
      if (!offer) {
        const fields = { name: String(form.get('name')), email: String(form.get('email')), phone: String(form.get('phone')) };
        setLookup(fields);
        setOffer(await post<Match>({ action: 'lookup', ...fields }));
      } else {
        const submitter = (event.nativeEvent as SubmitEvent).submitter;
        const choice = submitter instanceof HTMLButtonElement ? submitter.value : 'same';
        const change = choice.startsWith('change');
        const newPlan = change ? otherPlans.find(plan => plan.id === planId) : undefined;
        if (change && !newPlan) throw new Error('Elige un plan para continuar.');
        const accepted = form.has('consent');
        const { orderId, checkoutUrl } = await post<{ orderId: string; checkoutUrl?: string }>({
          action: 'checkout',
          lookupId: offer.id,
          planId: newPlan?.id,
          paymentMethod: choice.endsWith('-bre_b') ? 'bre_b' : 'wompi',
          amountInCents: newPlan ? newPlan.price * 100 : offer.offer.amountInCents,
          signer: String(form.get('signer') || '').trim() || lookup.name,
          acceptedTerms: accepted ? RENEWAL_TERMS_VERSION : null,
          acceptedPrivacy: accepted ? RENEWAL_PRIVACY_VERSION : null,
          acceptedAdult: accepted,
        });
        window.location.assign(checkoutUrl || '/inscripcion?orden=' + encodeURIComponent(orderId));
        return;
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Intenta de nuevo en unos minutos.');
    }
    setBusy(false);
  }

  const otherPlans = offer ? plansFor(offer.catalogVersion).filter(plan => plan.id !== offer.offer.planId) : [];

  return <div className={receipt.page}>
    <div className={receipt.shell}>
      <header className={receipt.heading}>
        <h1>Renueva tus clases</h1>
        <p className={receipt.courseName}>Elige cómo quieres seguir con WeLearn.</p>
      </header>

      {!offer ? <form className={`${receipt.receipt} ${styles.form}`} onSubmit={submit} aria-busy={busy}>
        <h2 ref={lookupHeading} tabIndex={-1}>Identifícate</h2>
        <p className={styles.hint}>Ingresa tu nombre, correo y teléfono para encontrar tu plan.</p>
        <label className={styles.field}>Nombre completo
          <input name="name" autoComplete="name" minLength={2} maxLength={100} defaultValue={lookup.name} required />
        </label>
        <label className={styles.field}>Correo electrónico
          <input type="email" name="email" autoComplete="email" maxLength={254} defaultValue={lookup.email} required />
        </label>
        <label className={styles.field}>Teléfono o WhatsApp
          <input type="tel" name="phone" autoComplete="tel" maxLength={30} defaultValue={lookup.phone} required />
        </label>
        {message && <p className={styles.error} role="alert">{message}</p>}
        <button className={receipt.primary} type="submit" disabled={busy}>
          {busy ? 'Un momento…' : 'Continuar'} <span aria-hidden="true">→</span>
        </button>
      </form> : <form className={styles.form} onSubmit={submit} aria-busy={busy} key={offer.id}>
        <button className={styles.back} type="button" disabled={busy} onClick={() => {
          restoreFocus.current = true;
          setOffer(null);
          setChangingPlan(false);
          setPlanId('');
          setMessage('');
        }}>← Volver a mis datos</button>
        <h2 ref={heading} tabIndex={-1}>¿Cómo quieres continuar?</h2>
        <div className={styles.cards}>
          <section className={styles.card} aria-labelledby="keep-plan-title">
            <h3 id="keep-plan-title">Continuar con mi plan</h3>
            <p className={styles.hint}>{offer.offer.plan} · {offer.offer.classes} clases en cuatro semanas</p>
            <p className={styles.price}>{formatCOP(offer.offer.amountInCents / 100)} <small>COP</small></p>
            <div className={styles.paymentChoices}>
              <button className={receipt.primary} type="submit" value="same" disabled={busy}>
                {busy ? 'Un momento…' : 'Pagar con Wompi'} <span aria-hidden="true">→</span>
              </button>
              {offer.transferAvailable && <button className={styles.outline} type="submit" value="same-bre_b" disabled={busy}>
                Transferir por Bre-B
              </button>}
            </div>
          </section>
          <section className={styles.card} aria-labelledby="change-plan-title">
            <h3 id="change-plan-title">Cambiar de plan</h3>
            <p className={styles.hint}>Elige cuántas clases quieres tomar por semana.</p>
            <button className={styles.outline} type="button" disabled={busy}
              aria-expanded={changingPlan} aria-controls="other-plans" onClick={() => setChangingPlan(current => !current)}>
              {changingPlan ? '← Volver a las dos opciones' : 'Ver planes disponibles'}
            </button>
          </section>
        </div>

        {changingPlan && <fieldset className={styles.planChoices} id="other-plans">
          <legend>Planes para tu próximo ciclo</legend>
          {otherPlans.map(plan => <label className={styles.planOption} key={plan.id}>
            <input type="radio" name="new-plan" value={plan.id} checked={planId === plan.id} disabled={busy} onChange={() => setPlanId(plan.id)} />
            <span><strong>{plan.name}</strong><small>{plan.weekly * 4} clases en cuatro semanas</small></span>
            <strong>{formatCOP(plan.price)} COP</strong>
          </label>)}
          <div className={styles.paymentChoices}>
            <button className={receipt.primary} type="submit" value="change" disabled={busy || !planId}>
              {busy ? 'Un momento…' : 'Pagar mi nuevo plan con Wompi'} <span aria-hidden="true">→</span>
            </button>
            {offer.transferAvailable && <button className={styles.outline} type="submit" value="change-bre_b" disabled={busy || !planId}>
              Transferir por mi nuevo plan
            </button>}
          </div>
        </fieldset>}

        <details className={`${receipt.terms} ${styles.terms}`}>
          <summary>Condiciones de renovación <span className={receipt.chevron} aria-hidden="true">⌄</span></summary>
          <div className={receipt.termsBody}>
            {RENEWAL_TERMS.map(section => <div key={section.title}><h3>{section.title}</h3><p>{section.text}</p></div>)}
            <h3>Autorización de datos</h3>
            <p>{RENEWAL_PRIVACY_NOTICE}</p>
          </div>
        </details>
        <label className={styles.check}>
          <input type="checkbox" name="consent" required />
          <span>Soy mayor de edad, puedo contratar las clases y acepto las condiciones y la autorización de datos.</span>
        </label>
        <details className={styles.signer}>
          <summary>¿Firma otra persona?</summary>
          <label className={styles.field}>Nombre completo de quien acepta
            <input name="signer" autoComplete="name" minLength={2} maxLength={100} />
          </label>
        </details>
        <p className={styles.hint}>Pago único por el ciclo. Inscripción $0.</p>
        {message && <p className={styles.error} role="alert">{message}</p>}
      </form>}
      <nav className={receipt.footerActions} aria-label="Opciones de renovación">
        <a href={supportUrl} target="_blank" rel="noreferrer">Ayuda por WhatsApp</a>
      </nav>
    </div>
  </div>;
}
