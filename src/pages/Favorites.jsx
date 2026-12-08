import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useApp } from '../context/AppContext.jsx'
import * as api from '../api.js'
import CakeCard, { SkeletonGrid } from '../components/CakeCard.jsx'

export default function Favorites() {
  const { t } = useLang()
  const { favs } = useApp()
  const [cakes, setCakes] = useState(null)
  const [ratings, setRatings] = useState({})

  useEffect(() => {
    Promise.all([api.getCakes(), api.getRatings()]).then(([list, r]) => {
      setRatings(r)
      setCakes(list)
    }).catch(() => setCakes([]))
  }, [])

  const list = cakes ? cakes.filter((c) => favs.includes(c.id)) : null

  return (
    <div className="container page">
      <h1>{t('nav_favorites')}</h1>
      {!list ? (
        <SkeletonGrid n={3} />
      ) : list.length === 0 ? (
        <div className="center">
          <p className="muted">{t('fav_empty')} ♡</p>
          <Link className="btn" to="/catalog">{t('nav_catalog')}</Link>
        </div>
      ) : (
        <div className="grid">
          {list.map((c) => <CakeCard key={c.id} cake={c} rating={ratings[c.id]} />)}
        </div>
      )}
    </div>
  )
}
