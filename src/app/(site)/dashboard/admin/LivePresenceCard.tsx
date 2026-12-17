'use client'

import { useState } from 'react'
import { Activity, Bot, RefreshCw, Users } from 'lucide-react'

interface PresenceStats {
  people: number
  bots: number
  total: number
  topPages: { path: string; people: number; bots: number }[]
  updatedAt: string
  windowSeconds: number
}

const BORDER = '#e8ddd4'
const MUTED = '#6b7280'
const TEXT = '#1a1a2e'

function Metric({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: typeof Users
  label: string
  value: number
  color: string
}) {
  return (
    <div style={{ flex: 1, minWidth: 130, padding: '14px 16px', border: `1px solid ${BORDER}`, borderRadius: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, color, marginBottom: 7 }}>
        <Icon size={16} aria-hidden="true" />
        <span style={{ fontSize: 11, fontWeight: 800 }}>{label}</span>
      </div>
      <strong style={{ color: TEXT, fontSize: 30, lineHeight: 1 }}>{value}</strong>
    </div>
  )
}

export default function LivePresenceCard() {
  const [stats, setStats] = useState<PresenceStats | null>(null)
  const [error, setError] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  async function refresh() {
    setRefreshing(true)
    setError(false)
    try {
      const response = await fetch('/api/admin/presence', { cache: 'no-store' })
      if (!response.ok) throw new Error('presence_unavailable')
      setStats(await response.json() as PresenceStats)
    } catch {
      setError(true)
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <section
      aria-labelledby="live-presence-title"
      style={{ background: '#fff', borderRadius: 16, padding: 20, boxShadow: '0 1px 6px rgba(0,0,0,0.06)' }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
        <div>
          <h2 id="live-presence-title" style={{ margin: 0, color: TEXT, fontSize: 15 }}>Actividad en el sitio</h2>
          <p role="status" style={{ margin: '5px 0 0', color: MUTED, fontSize: 12 }}>
            {stats ? (
              <>Última medición <time dateTime={stats.updatedAt}>{new Date(stats.updatedAt).toLocaleString('es-CO', {
                day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'America/Bogota',
              })}</time> (Bogotá)</>
            ) : refreshing ? 'Consultando actividad…' : 'Pulsa Actualizar para consultar la actividad reciente.'}
          </p>
        </div>
        <button
          type="button"
          onClick={refresh}
          disabled={refreshing}
          aria-label={refreshing ? 'Actualizando presencia' : 'Actualizar presencia'}
          style={{ minHeight: 44, padding: '0 14px', display: 'inline-flex', alignItems: 'center', gap: 7, borderRadius: 9, border: `1px solid ${BORDER}`, background: '#fff', color: TEXT, fontSize: 13, fontWeight: 700, cursor: refreshing ? 'wait' : 'pointer' }}
        >
          <RefreshCw size={14} aria-hidden="true" style={{ opacity: refreshing ? 0.45 : 1 }} />
          {refreshing ? 'Actualizando…' : 'Actualizar'}
        </button>
      </div>

      {error && (
        <p role="alert" style={{ margin: '10px 0 0', color: '#a13b2c', fontSize: 12 }}>
          No se pudo actualizar. {stats ? 'Se muestra la última medición disponible.' : 'Inténtalo de nuevo.'}
        </p>
      )}

      {stats && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          <Metric icon={Users} label="Personas activas" value={stats.people} color="#16a34a" />
          <Metric icon={Bot} label="Bots detectados" value={stats.bots} color="#7c3aed" />
          <Metric icon={Activity} label="Total observado" value={stats.total} color="#c87941" />
        </div>
      )}

      {stats && stats.topPages.length > 0 && (
        <div style={{ marginTop: 14, borderTop: `1px solid ${BORDER}`, paddingTop: 12 }}>
          <p style={{ margin: '0 0 8px', color: TEXT, fontSize: 11, fontWeight: 800 }}>Páginas con actividad</p>
          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
            {stats.topPages.map(page => (
              <span key={page.path} title={`${page.people} personas · ${page.bots} bots`} style={{ maxWidth: '100%', padding: '5px 9px', borderRadius: 999, background: '#f5f0eb', color: MUTED, fontSize: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {page.path} · {page.people + page.bots}
              </span>
            ))}
          </div>
        </div>
      )}

      {stats && (
        <p style={{ margin: '12px 0 0', color: MUTED, fontSize: 11, lineHeight: 1.45 }}>
          Actividad en los {stats.windowSeconds} segundos previos a la medición. La distinción entre personas y bots es una estimación.
        </p>
      )}
    </section>
  )
}
