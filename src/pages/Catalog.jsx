import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import { CATEGORIES, isDrink } from '../data/seed.js'
import { PER_PAGE } from '../config.js'
import CakeCard, { SkeletonGrid } from '../components/CakeCard.jsx'
import Icon from '../components/Icons.jsx'

export default function Catalog() {
  const { t, loc } = useLang()
  const [params, setParams] = useSearchParams()
  const [cakes, setCakes] = useState(null)
  const [ratings, setRatings] = useState({})

  const q = params.get('q') || ''
  const cat = params.get('cat') || 'all'
  const sort = params.get('sort') || 'new'
  const max = Number(params.get('max')) || 0
  const page = Number(params.get('page')) || 1

  useEffect(() => {
    Promise.all([api.getCakes(), api.getRatings()]).then(([list, r]) => {
      setRatings(r)
      setCakes(list.filter((c) => !isDrink(c)))
    }).catch(() => setCakes([]))
  }, [])

  const update = (patch) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(patch)) {
      if (v === '' || v == null || v === 'all' || (k === 'page' && v === 1)) next.delete(k)
      else next.set(k, v)
    }
    if (!('page' in patch)) next.delete('page')
    setParams(next)
  }

  const maxPrice = cakes ? Math.max(...cakes.map((c) => c.price), 0) : 0

  const filtered = useMemo(() => {
    if (!cakes) return []
    let list = cakes.filter((c) => {
      const text = Object.values(c.name || {}).join(' ').toLowerCase()
      return (
        (!q || text.includes(q.toLowerCase())) &&
        (cat === 'all' || c.category === cat) &&
        (!max || c.price <= max)
      )
    })
    const by = {
      new: (a, b) => b.createdAt - a.createdAt,
      price_asc: (a, b) => a.price - b.price,
      price_desc: (a, b) => b.price - a.price,
      rating: (a, b) => (ratings[b.id]?.avg || 0) - (ratings[a.id]?.avg || 0)
    }[sort] || (() => 0)
    return list.sort(by)
  }, [cakes, q, cat, sort, max, ratings])

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const current = Math.min(page, pages)
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  return (
    <div className="container page">
      <h1>{t('catalog')}</h1>

      <div className="filters">
        <input
          className="input"
          value={q}
          onChange={(e) => update({ q: e.target.value })}
          placeholder={t('search_ph')}
        />
        <select className="input" value={cat} onChange={(e) => update({ cat: e.target.value })}>
          <option value="all">{t('all')}</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{t(`cat_${c}`)}</option>)}
        </select>
        <select className="input" value={sort} onChange={(e) => update({ sort: e.target.value })}>
          <option value="new">{t('sort_new')}</option>
          <option value="price_asc">{t('sort_price_asc')}</option>
          <option value="price_desc">{t('sort_price_desc')}</option>
          <option value="rating">{t('sort_rating')}</option>
        </select>
        {maxPrice > 0 && (
          <label className="range">
            <span className="small muted">{t('max_price')}: {max || maxPrice} {t('som')}</span>
            <input
              type="range"
              min="500"
              max={maxPrice}
              step="100"
              value={max || maxPrice}
              onChange={(e) => update({ max: Number(e.target.value) >= maxPrice ? '' : e.target.value })}
            />
          </label>
        )}
      </div>

      {!cakes ? (
        <SkeletonGrid />
      ) : filtered.length === 0 ? (
        <p className="center muted big-gap">{t('nothing')}</p>
      ) : (
        <>
          <p className="muted small">{t('found')}: {filtered.length}</p>
          <div className="grid">
            {visible.map((c) => <CakeCard key={c.id} cake={c} rating={ratings[c.id]} />)}
          </div>
          {pages > 1 && (
            <div className="pagination">
              <button className="btn ghost" disabled={current <= 1} onClick={() => update({ page: current - 1 })}>
                <Icon name="arrowLeft" size={16} /> {t('prev')}
              </button>
              <span>{current} / {pages}</span>
              <button className="btn ghost" disabled={current >= pages} onClick={() => update({ page: current + 1 })}>
                {t('next')} <Icon name="arrowRight" size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
