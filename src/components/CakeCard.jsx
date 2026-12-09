import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { useLang } from '../i18n.jsx'
import Stars from './Stars.jsx'
import Icon, { catIcon } from './Icons.jsx'

export function CakeImage({ cake, big }) {
  return (
    <div className={`cake-img cat-${cake.category} ${big ? 'big' : ''}`}>
      {cake.image ? <img src={cake.image} alt="" loading="lazy" /> : <Icon name={catIcon(cake.category)} size={big ? 96 : 44} />}
    </div>
  )
}

export default function CakeCard({ cake, rating }) {
  const { t, loc } = useLang()
  const { favs, toggleFav, addToCart, cart, notify } = useApp()
  const isFav = favs.includes(cake.id)
  const inCart = cart.some((i) => i.id === cake.id)

  return (
    <article className="card">
      <Link to={`/cake/${cake.id}`}>
        <CakeImage cake={cake} />
      </Link>
      <button
        className={`fav ${isFav ? 'on' : ''}`}
        onClick={() => toggleFav(cake.id)}
        aria-label="favorite"
      >
        <Icon name="heart" size={18} fill={isFav} />
      </button>
      <div className="card-body">
        <Link to={`/cake/${cake.id}`} className="card-title">
          {loc(cake.name)}
        </Link>
        <div className="muted small">
          <Stars value={rating?.avg || 0} /> {rating ? `(${rating.count})` : ''}
        </div>
        <div className="card-row">
          <strong className="price">{cake.price} {t('som')}</strong>
          <button
            className={`btn small-btn ${inCart ? 'ghost' : ''}`}
            onClick={() => {
              addToCart(cake.id)
              notify(t('added'))
            }}
          >
            {inCart ? t('in_cart') : t('add_cart')}
          </button>
        </div>
      </div>
    </article>
  )
}

export function SkeletonGrid({ n = 6 }) {
  return (
    <div className="grid">
      {Array.from({ length: n }).map((_, i) => (
        <div className="card skeleton" key={i}>
          <div className="cake-img" />
          <div className="card-body">
            <div className="sk-line" />
            <div className="sk-line short" />
          </div>
        </div>
      ))}
    </div>
  )
}
