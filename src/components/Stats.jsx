import { useLang } from '../i18n.jsx'

function Bars({ rows, unit = '' }) {
  const max = Math.max(1, ...rows.map((r) => r.value))
  return (
    <div className="bars">
      {rows.map((r) => (
        <div className="bar-row" key={r.label}>
          <span className="bar-label">{r.label}</span>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
          <span className="bar-value">{r.value}{unit}</span>
        </div>
      ))}
    </div>
  )
}

export default function Stats({ orders, cakes }) {
  const { t, loc } = useLang()
  const valid = orders.filter((o) => o.status !== 'cancel')
  const revenue = valid.reduce((s, o) => s + (o.total || 0), 0)
  const avg = valid.length ? Math.round(revenue / valid.length) : 0

  const byStatus = ['new', 'progress', 'done', 'cancel'].map((s) => ({
    label: t(`status_${s}`),
    value: orders.filter((o) => o.status === s).length
  }))

  const counts = {}
  valid.forEach((o) => o.items.forEach((i) => {
    const k = loc(i.name)
    counts[k] = (counts[k] || 0) + i.qty
  }))
  const top = Object.entries(counts)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)

  const byDay = {}
  valid.forEach((o) => {
    const d = new Date(o.createdAt).toISOString().slice(5, 10)
    byDay[d] = (byDay[d] || 0) + (o.total || 0)
  })
  const days = Object.entries(byDay)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-7)
    .map(([label, value]) => ({ label, value }))

  return (
    <div className="stats">
      <div className="stat-cards">
        <div className="stat-card"><span>{t('st_orders')}</span><strong>{orders.length}</strong></div>
        <div className="stat-card"><span>{t('st_revenue')}</span><strong>{revenue} {t('som')}</strong></div>
        <div className="stat-card"><span>{t('st_avg')}</span><strong>{avg} {t('som')}</strong></div>
        <div className="stat-card"><span>{t('tab_cakes')}</span><strong>{cakes.length}</strong></div>
      </div>
      <h3>{t('st_by_status')}</h3>
      <Bars rows={byStatus} />
      <h3>{t('st_top')}</h3>
      {top.length ? <Bars rows={top} /> : <p className="muted">{t('no_orders')}</p>}
      <h3>{t('st_by_day')}</h3>
      {days.length ? <Bars rows={days} /> : <p className="muted">{t('no_orders')}</p>}
    </div>
  )
}
