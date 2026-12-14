import { useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { useApp } from '../context/AppContext.jsx'
import * as api from '../api.js'

export default function Profile() {
  const { t, loc } = useLang()
  const { user } = useApp()
  const [orders, setOrders] = useState(null)

  useEffect(() => {
    api.getOrders(user.id).then(setOrders)
  }, [user.id])

  return (
    <div className="container page">
      <h1>{user.name}</h1>
      <p className="muted">{user.email}</p>

      <h2>{t('my_orders')}</h2>
      {!orders ? (
        <p className="muted">{t('loading')}</p>
      ) : orders.length === 0 ? (
        <p className="muted">{t('no_orders')}</p>
      ) : (
        <div className="orders">
          {orders.map((o) => (
            <div className="order" key={o.id}>
              <div className="order-head">
                <span>{new Date(o.createdAt).toLocaleString()}</span>
                <span className={`status st-${o.status}`}>{t(`status_${o.status}`)}</span>
              </div>
              <ul>
                {o.items.map((i) => (
                  <li key={i.id}>{loc(i.name)} × {i.qty}</li>
                ))}
              </ul>
              <strong>{o.total} {t('som')}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
