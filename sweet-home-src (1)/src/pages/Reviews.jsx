import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import Stars from '../components/Stars.jsx'

export default function Reviews() {
  const { t, loc } = useLang()
  const [reviews, setReviews] = useState(null)
  const [cakes, setCakes] = useState([])

  useEffect(() => {
    Promise.all([api.getAllReviews(), api.getCakes()])
      .then(([r, c]) => { setReviews(r); setCakes(c) })
      .catch(() => setReviews([]))
  }, [])

  const byId = useMemo(() => Object.fromEntries(cakes.map((c) => [c.id, c])), [cakes])
  const avg = reviews && reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0

  return (
    <div className="container page">
      <h1>{t('reviews_title')}</h1>
      <p className="muted">{t('reviews_lead')}</p>

      {reviews && reviews.length > 0 && (
        <p className="reviews-sum">
          <Stars value={avg} /> <strong>{avg.toFixed(1)}</strong>
          <span className="muted"> · {reviews.length} {t('reviews_count')}</span>
        </p>
      )}

      {reviews && reviews.length === 0 && <p className="muted">{t('no_reviews')}</p>}

      <div className="review-grid">
        {(reviews || []).map((r) => {
          const cake = byId[r.cakeId]
          return (
            <article key={r.id} className="review-card">
              <Stars value={r.rating} />
              <p>{r.text}</p>
              <div className="muted small">
                <strong>{r.userName}</strong> · {new Date(r.createdAt).toLocaleDateString()}
              </div>
              {cake && <Link to={`/cake/${cake.id}`} className="small">{loc(cake.name)}</Link>}
            </article>
          )
        })}
      </div>
    </div>
  )
}
