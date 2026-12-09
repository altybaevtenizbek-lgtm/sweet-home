import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import { DRINK_CATEGORIES, isDrink } from '../data/seed.js'
import CakeCard, { SkeletonGrid } from '../components/CakeCard.jsx'

// Суусундуктар беттери: кофе жана bubble tea.
// Корзина, тандалмалар, заказ: торттор менен бирдей иштейт (CakeCard колдонулат).
export default function Drinks() {
  const { t } = useLang()
  const [params, setParams] = useSearchParams()
  const [drinks, setDrinks] = useState(null)
  const [ratings, setRatings] = useState({})

  const cat = params.get('cat') || 'all'

  useEffect(() => {
    Promise.all([api.getCakes(), api.getRatings()])
      .then(([list, r]) => {
        setRatings(r)
        setDrinks(list.filter(isDrink))
      })
      .catch(() => setDrinks([]))
  }, [])

  const setCat = (value) => {
    const next = new URLSearchParams(params)
    if (value === 'all') next.delete('cat')
    else next.set('cat', value)
    setParams(next)
  }

  const visible = useMemo(
    () => (drinks || []).filter((d) => cat === 'all' || d.category === cat),
    [drinks, cat]
  )

  return (
    <div className="container page">
      <h1>{t('drinks_title')}</h1>

      <div className="chips">
        {['all', ...DRINK_CATEGORIES].map((c) => (
          <button
            key={c}
            className={`btn small-btn ${cat === c ? '' : 'ghost'}`}
            onClick={() => setCat(c)}
          >
            {c === 'all' ? t('all') : t(`cat_${c}`)}
          </button>
        ))}
      </div>

      {!drinks ? (
        <SkeletonGrid />
      ) : visible.length === 0 ? (
        <p className="center muted big-gap">{t('nothing')}</p>
      ) : (
        <div className="grid">
          {visible.map((d) => (
            <CakeCard key={d.id} cake={d} rating={ratings[d.id]} />
          ))}
        </div>
      )}
    </div>
  )
}
