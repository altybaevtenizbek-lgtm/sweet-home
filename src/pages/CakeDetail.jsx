import Icon from '../components/Icon.jsx'
import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useApp } from '../context/AppContext.jsx'
import * as api from '../api.js'
import { CakeImage } from '../components/CakeCard.jsx'
import Stars from '../components/Stars.jsx'

export default function CakeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { t, loc } = useLang()
  const { user, favs, toggleFav, addToCart, notify } = useApp()
  const [cake, setCake] = useState(undefined)
  const [reviews, setReviews] = useState([])
  const [qty, setQty] = useState(1)
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')

  const loadReviews = () => api.getReviews(id).then(setReviews)

  useEffect(() => {
    setCake(undefined)
    api.getCake(id).then(setCake)
    loadReviews()
  }, [id])

  if (cake === undefined) return <div className="container page center muted">{t('loading')}</div>
  if (cake === null)
    return (
      <div className="container page center">
        <p>{t('not_found')}</p>
        <Link className="btn" to="/catalog">{t('nav_catalog')}</Link>
      </div>
    )

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0
  const isFav = favs.includes(cake.id)

  const submitReview = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    await api.addReview({ cakeId: cake.id, userName: user.name, rating, text: text.trim() })
    setText('')
    setRating(5)
    loadReviews()
  }

  return (
    <div className="container page">
      <button className="link-btn" onClick={() => navigate(-1)}>← {t('back')}</button>

      <div className="detail">
        <CakeImage cake={cake} big />
        <div>
          <h1>{loc(cake.name)}</h1>
          <p className="muted">
            <Stars value={avg} /> {reviews.length ? `${avg.toFixed(1)} (${reviews.length})` : ''}
          </p>
          <p>{loc(cake.desc)}</p>
          <p className="muted">
            {cake.category === 'coffee'
              ? `${t('volume')}: ${Math.round(cake.weight * 1000)} ${t('ml_unit')}`
              : `${t('weight')}: ${cake.weight} ${t('kg_unit')}`}
          </p>
          <p className="price big-price">{cake.price} {t('som')}</p>

          <div className="row">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <button
              className="btn big"
              onClick={() => {
                addToCart(cake.id, qty)
                notify(t('added'))
              }}
            >
              <Icon name="bag" size={18} /> {t('add_cart')}
            </button>
            <button className={`icon-btn fav-inline ${isFav ? 'on' : ''}`} onClick={() => toggleFav(cake.id)}>
              <Icon name="heart" size={20} fill={isFav} />
            </button>
          </div>
        </div>
      </div>

      <section className="reviews">
        <h2>{t('reviews')}</h2>
        {reviews.length === 0 && <p className="muted">{t('no_reviews')}</p>}
        {reviews.map((r) => (
          <div className="review" key={r.id}>
            <div><strong>{r.userName}</strong> <Stars value={r.rating} /></div>
            <p>{r.text}</p>
            <span className="muted small">{new Date(r.createdAt).toLocaleDateString()}</span>
          </div>
        ))}

        {user ? (
          <form className="form" onSubmit={submitReview}>
            <h3>{t('write_review')}</h3>
            <label>{t('your_rating')}</label>
            <Stars value={rating} onChange={setRating} />
            <textarea
              className="input"
              rows="3"
              placeholder={t('your_comment')}
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button className="btn" type="submit">{t('send')}</button>
          </form>
        ) : (
          <p className="muted"><Link to="/login">{t('login_to_review')}</Link></p>
        )}
      </section>
    </div>
  )
}
