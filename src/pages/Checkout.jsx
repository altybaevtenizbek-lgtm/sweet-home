import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useApp } from '../context/AppContext.jsx'
import * as api from '../api.js'
import { useCartItems } from './Cart.jsx'
import { notifyOrder } from '../services/telegram.js'
import Icon from '../components/Icons.jsx'

export default function Checkout() {
  const { t } = useLang()
  const { user, clearCart } = useApp()
  const { items, total } = useCartItems()
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: '',
    type: 'delivery',
    date: '',
    address: '',
    comment: ''
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const today = new Date().toISOString().slice(0, 10)

  if (done)
    return (
      <div className="container page center">
        <div className="success-ico"><Icon name="check" size={40} /></div>
        <h1>{t('order_ok')}</h1>
        <p className="muted">{t('order_ok_text')}</p>
        <Link className="btn" to={user ? '/profile' : '/'}>OK</Link>
      </div>
    )

  if (items.length === 0)
    return (
      <div className="container page center">
        <p className="muted">{t('cart_empty')}</p>
        <Link className="btn" to="/catalog">{t('nav_catalog')}</Link>
      </div>
    )

  const submit = async (e) => {
    e.preventDefault()
    const needAddress = form.type === 'delivery'
    if (!form.name.trim() || !form.phone.trim() || !form.date || (needAddress && !form.address.trim())) {
      setError(t('required'))
      return
    }
    setBusy(true)
    const order = {
      userId: user?.id || null,
      ...form,
      items: items.map((i) => ({ id: i.cake.id, name: i.cake.name, price: i.cake.price, qty: i.qty })),
      total
    }
    await api.createOrder(order)
    notifyOrder(order)
    clearCart()
    setBusy(false)
    setDone(true)
  }

  return (
    <div className="container page narrow">
      <h1>{t('order_title')}</h1>
      <form className="form" onSubmit={submit}>
        <input className="input" placeholder={t('name')} value={form.name} onChange={set('name')} />
        <input className="input" placeholder={t('phone')} value={form.phone} onChange={set('phone')} inputMode="tel" />
        <select className="input" value={form.type} onChange={set('type')}>
          <option value="delivery">{t('type_delivery')}</option>
          <option value="pickup">{t('type_pickup')}</option>
          <option value="booking">{t('type_booking')}</option>
        </select>
        <label className="small muted">{t('date')}</label>
        <input className="input" type="date" min={today} value={form.date} onChange={set('date')} />
        {form.type === 'delivery' && (
          <input className="input" placeholder={t('address')} value={form.address} onChange={set('address')} />
        )}
        <textarea className="input" rows="3" placeholder={t('comment')} value={form.comment} onChange={set('comment')} />
        <div className="cart-total">
          <span>{t('total')}: <strong>{total} {t('som')}</strong></span>
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn big" disabled={busy}>{t('place_order')}</button>
      </form>
    </div>
  )
}
