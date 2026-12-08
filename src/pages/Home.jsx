import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import CakeCard, { SkeletonGrid } from '../components/CakeCard.jsx'

export default function Home() {
  const { t } = useLang()
  const [cakes, setCakes] = useState(null)
  const [ratings, setRatings] = useState({})

  useEffect(() => {
    Promise.all([api.getCakes(), api.getRatings()]).then(([list, r]) => {
      setRatings(r)
      setCakes(list)
    }).catch(() => setCakes([]))
  }, [])

  const popular = cakes
    ? [...cakes].sort((a, b) => (ratings[b.id]?.avg || 0) - (ratings[a.id]?.avg || 0)).slice(0, 4)
    : null

  return (
    <>
      <section className="hero">
        <div className="container hero-in">
          <div>
            <h1>{t('hero_title')}</h1>
            <p>{t('hero_text')}</p>
            <Link to="/catalog" className="btn big">{t('hero_btn')} →</Link>
          </div>
          <div className="hero-art" aria-hidden="true">🎂</div>
        </div>
      </section>

      <section className="container page">
        <div className="section-head">
          <h2>{t('popular')}</h2>
          <Link to="/catalog">{t('view_all')} →</Link>
        </div>
        {popular ? (
          <div className="grid">
            {popular.map((c) => <CakeCard key={c.id} cake={c} rating={ratings[c.id]} />)}
          </div>
        ) : (
          <SkeletonGrid n={4} />
        )}
      </section>

      <section className="container page">
        <h2 className="center">{t('why_title')}</h2>
        <div className="features">
          {[1, 2, 3].map((n) => (
            <div className="feature" key={n}>
              <div className="feature-ico">{['🥐', '🌿', '🚚'][n - 1]}</div>
              <h3>{t(`why${n}_t`)}</h3>
              <p className="muted">{t(`why${n}_d`)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
