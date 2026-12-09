import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useApp } from '../context/AppContext.jsx'
import * as api from '../api.js'
import { CakeImage } from '../components/CakeCard.jsx'
import Icon from '../components/Icons.jsx'

// Корзинадагы id'лерди толук торт маалыматы менен бириктирет
export function useCartItems() {
  const { cart } = useApp()
  const [cakes, setCakes] = useState([])
  useEffect(() => {
    api.getCakes().then(setCakes)
  }, [])
  const items = cart
    .map((i) => ({ ...i, cake: cakes.find((c) => c.id === i.id) }))
    .filter((i) => i.cake)
  const total = items.reduce((s, i) => s + i.cake.price * i.qty, 0)
  return { items, total }
}

export default function Cart() {
  const { t, loc } = useLang()
  const { changeQty, removeFromCart } = useApp()
  const { items, total } = useCartItems()

  if (items.length === 0)
    return (
      <div className="container page center">
        <h1>{t('cart')}</h1>
        <p className="muted">{t('cart_empty')}</p>
        <Link className="btn" to="/catalog">{t('nav_catalog')}</Link>
      </div>
    )

  return (
    <div className="container page">
      <h1>{t('cart')}</h1>
      <div className="cart-list">
        {items.map(({ cake, qty }) => (
          <div className="cart-item" key={cake.id}>
            <div className="cart-thumb"><CakeImage cake={cake} /></div>
            <div className="cart-info">
              <Link to={`/cake/${cake.id}`}><strong>{loc(cake.name)}</strong></Link>
              <span className="muted">{cake.price} {t('som')}</span>
            </div>
            <div className="qty">
              <button onClick={() => changeQty(cake.id, qty - 1)}>−</button>
              <span>{qty}</span>
              <button onClick={() => changeQty(cake.id, qty + 1)}>+</button>
            </div>
            <strong className="cart-sum">{cake.price * qty} {t('som')}</strong>
            <button className="icon-btn" onClick={() => removeFromCart(cake.id)} aria-label={t('remove')}><Icon name="trash" size={18} /></button>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <span>{t('total')}: <strong>{total} {t('som')}</strong></span>
        <Link to="/checkout" className="btn big">{t('checkout_btn')} <Icon name="arrowRight" size={18} /></Link>
      </div>
    </div>
  )
}
