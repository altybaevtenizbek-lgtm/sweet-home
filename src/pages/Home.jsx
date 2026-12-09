import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import CakeCard, { SkeletonGrid } from '../components/CakeCard.jsx'
import { isDrink, DEMO_IMAGES } from '../data/seed.js'
import Icon from '../components/Icons.jsx'

export default function Home() {
  const { t } = useLang()
  const [cakes, setCakes] = useState(null)
  const [ratings, setRatings] = useState({})

  useEffect(() => {
    Promise.all([api.getCakes(), api.getRatings()]).then(([list, r]) => {
      setRatings(r)
      setCakes(list.filter((c) => !isDrink(c)))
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
            <Link to="/catalog" className="btn big">{t('hero_btn')} <Icon name="arrowRight" size={18} /></Link>
          </div>
          <div className="hero-art" aria-hidden="true"><img src={DEMO_IMAGES.c1} alt="" /></div>
        </div>
      </section>

      <section className="container page">
        <div className="section-head">
          <h2>{t('popular')}</h2>
          <Link to="/catalog">{t('view_all')} <Icon name="arrowRight" size={16} /></Link>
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
              <div className="feature-ico"><Icon name={['flame', 'leaf', 'truck'][n - 1]} size={34} /></div>
              <h3>{t(`why${n}_t`)}</h3>
              <p className="muted">{t(`why${n}_d`)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
