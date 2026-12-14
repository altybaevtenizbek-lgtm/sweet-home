import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import { SkeletonGrid } from '../components/CakeCard.jsx'

// Сүрөтү бар бардык торттор жана суусундуктар. Сүрөттү басса, торттун барагы ачылат.
export default function Gallery() {
  const { t, loc } = useLang()
  const [items, setItems] = useState(null)

  useEffect(() => {
    api.getCakes()
      .then((list) => setItems(list.filter((c) => c.image)))
      .catch(() => setItems([]))
  }, [])

  return (
    <div className="container page">
      <h1>{t('gallery_title')}</h1>
      <p className="muted">{t('gallery_lead')}</p>

      {!items ? (
        <SkeletonGrid />
      ) : (
        <div className="gallery-grid">
          {items.map((c) => (
            <Link key={c.id} to={`/cake/${c.id}`} className="gallery-item">
              <img src={c.image} alt={loc(c.name)} loading="lazy" />
              <span>{loc(c.name)}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
