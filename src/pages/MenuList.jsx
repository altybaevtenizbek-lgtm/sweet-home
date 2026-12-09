import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import { ALL_CATEGORIES } from '../data/seed.js'

// Меню / баа тизмеси: бардык торт жана суусундук категориялар боюнча.
export default function MenuList() {
  const { t, loc } = useLang()
  const [items, setItems] = useState(null)

  useEffect(() => {
    api.getCakes().then(setItems).catch(() => setItems([]))
  }, [])

  const groups = ALL_CATEGORIES
    .map((c) => ({ c, list: (items || []).filter((x) => x.category === c) }))
    .filter((g) => g.list.length > 0)

  return (
    <div className="container page menu-page">
      <h1>{t('menu_title')}</h1>
      <p className="muted">{t('menu_lead')}</p>
      <button className="btn ghost small-btn no-print" onClick={() => window.print()}>{t('print')}</button>

      {groups.map((g) => (
        <section key={g.c} className="menu-group">
          <h2>{t(`cat_${g.c}`)}</h2>
          {g.list.map((x) => (
            <Link key={x.id} to={`/cake/${x.id}`} className="menu-row">
              <span>{loc(x.name)}</span>
              <i />
              <b>{x.price} {t('som')}</b>
            </Link>
          ))}
        </section>
      ))}
    </div>
  )
}
