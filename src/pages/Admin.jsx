import { useEffect, useState } from 'react'
import { useLang, LANGS } from '../i18n.jsx'
import * as api from '../api.js'
import { CATEGORIES, DEMO_IMAGES } from '../data/seed.js'
import Stats from '../components/Stats.jsx'
import { uploadImage, cloudinaryEnabled } from '../services/cloudinary.js'

const STATUSES = ['new', 'progress', 'done', 'cancel']
const empty = {
  name: { kg: '', ru: '', en: '' },
  desc: { kg: '', ru: '', en: '' },
  price: '',
  weight: '',
  category: 'birthday',
  emoji: '🎂',
  image: ''
}

function CakeForm({ initial, onSave, onClose }) {
  const { t } = useLang()
  const [f, setF] = useState(initial || empty)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const url = await uploadImage(file)
      setF((prev) => ({ ...prev, image: url }))
    } catch {
      setError(t('upload_error'))
    }
    setUploading(false)
  }

  const setLangField = (field, lang) => (e) =>
    setF({ ...f, [field]: { ...f[field], [lang]: e.target.value } })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!f.name.kg.trim() || !f.name.ru.trim() || !f.name.en.trim() || !Number(f.price)) {
      setError(t('required'))
      return
    }
    onSave({ ...f, price: Number(f.price), weight: Number(f.weight) || 1 })
  }

  return (
    <div className="modal" onClick={onClose}>
      <form className="modal-box form" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <h3>{initial ? t('edit') : t('add_cake')}</h3>
        {LANGS.map((l) => (
          <input key={l} className="input" placeholder={`${t('title_field')} (${l.toUpperCase()})`}
            value={f.name[l]} onChange={setLangField('name', l)} />
        ))}
        {LANGS.map((l) => (
          <textarea key={l} className="input" rows="2" placeholder={`${t('desc_field')} (${l.toUpperCase()})`}
            value={f.desc[l]} onChange={setLangField('desc', l)} />
        ))}
        <div className="row">
          <input className="input" type="number" min="0" placeholder={t('price')} value={f.price} onChange={set('price')} />
          <input className="input" type="number" min="0" step="0.1" placeholder={`${t('weight')} (${t('kg_unit')})`}
            value={f.weight} onChange={set('weight')} />
        </div>
        <div className="row">
          <select className="input" value={f.category} onChange={set('category')}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{t(`cat_${c}`)}</option>)}
          </select>
          <input className="input" placeholder="Emoji" value={f.emoji} onChange={set('emoji')} />
        </div>
        <div className="upload-row">
          {f.image && <img className="upload-preview" src={f.image} alt="" />}
          {cloudinaryEnabled && (
            <label className="btn ghost small-btn">
              {uploading ? t('uploading') : t('upload_photo')}
              <input type="file" accept="image/*" hidden onChange={onFile} disabled={uploading} />
            </label>
          )}
        </div>
        <input className="input" placeholder={t('image_url')} value={f.image} onChange={set('image')} />
        {error && <p className="error">{error}</p>}
        <div className="row">
          <button className="btn">{t('save')}</button>
          <button type="button" className="btn ghost" onClick={onClose}>{t('cancel')}</button>
        </div>
      </form>
    </div>
  )
}

export default function Admin() {
  const { t, loc } = useLang()
  const [tab, setTab] = useState('cakes')
  const [cakes, setCakes] = useState([])
  const [orders, setOrders] = useState([])
  const [editing, setEditing] = useState(null) // null | 'new' | cake

  const load = () => {
    api.getCakes().then(setCakes)
    api.getOrders().then(setOrders)
  }
  useEffect(load, [])

  const save = async (data) => {
    if (editing === 'new') await api.addCake(data)
    else await api.updateCake(editing.id, data)
    setEditing(null)
    load()
  }

  const remove = async (id) => {
    if (!confirm(t('confirm_delete'))) return
    await api.deleteCake(id)
    load()
  }

  const setStatus = async (id, status) => {
    await api.updateOrderStatus(id, status)
    load()
  }

  return (
    <div className="container page">
      <h1>{t('admin_title')}</h1>
      <div className="tabs">
        <button className={tab === 'cakes' ? 'on' : ''} onClick={() => setTab('cakes')}>
          {t('tab_cakes')} ({cakes.length})
        </button>
        <button className={tab === 'orders' ? 'on' : ''} onClick={() => setTab('orders')}>
          {t('tab_orders')} ({orders.length})
        </button>
        <button className={tab === 'stats' ? 'on' : ''} onClick={() => setTab('stats')}>
          {t('tab_stats')}
        </button>
      </div>

      {tab === 'cakes' && (
        <>
          <div className="row">
            <button className="btn" onClick={() => setEditing('new')}>+ {t('add_cake')}</button>
            {cakes.some((c) => DEMO_IMAGES[c.id] && !c.image) && (
              <button className="btn ghost" onClick={async () => {
                for (const c of cakes) if (DEMO_IMAGES[c.id] && !c.image) await api.updateCake(c.id, { image: DEMO_IMAGES[c.id] })
                load()
              }}>
                {t('refresh_photos')}
              </button>
            )}
            {!cakes.some((c) => c.category === 'coffee') && (
              <button className="btn ghost" onClick={async () => { await api.seedDrinks(); load() }}>
                {t('seed_drinks')}
              </button>
            )}
            {cakes.length === 0 && (
              <button className="btn ghost" onClick={async () => { await api.seedDemo(); load() }}>
                {t('seed_demo')}
              </button>
            )}
          </div>
          <div className="table-wrap">
            <table className="table">
              <tbody>
                {cakes.map((c) => (
                  <tr key={c.id}>
                    <td>{c.emoji}</td>
                    <td>{loc(c.name)}</td>
                    <td>{t(`cat_${c.category}`)}</td>
                    <td>{c.price} {t('som')}</td>
                    <td className="actions-cell">
                      <button className="btn small-btn ghost" onClick={() => setEditing(c)}>{t('edit')}</button>
                      <button className="btn small-btn danger" onClick={() => remove(c.id)}>{t('delete')}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'stats' && <Stats orders={orders} cakes={cakes} />}

      {tab === 'orders' && (
        <div className="orders">
          {orders.length === 0 && <p className="muted">{t('no_orders')}</p>}
          {orders.map((o) => (
            <div className="order" key={o.id}>
              <div className="order-head">
                <span>{new Date(o.createdAt).toLocaleString()}</span>
                <select className="input status-select" value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{t(`status_${s}`)}</option>)}
                </select>
              </div>
              <p><strong>{o.name}</strong> · {o.phone}</p>
              <p className="muted small">
                {t(`type_${o.type}`)} · {o.date}{o.address ? ` · ${o.address}` : ''}
              </p>
              {o.comment && <p className="small">💬 {o.comment}</p>}
              <ul>
                {o.items.map((i) => <li key={i.id}>{loc(i.name)} × {i.qty}</li>)}
              </ul>
              <strong>{o.total} {t('som')}</strong>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <CakeForm initial={editing === 'new' ? null : editing} onSave={save} onClose={() => setEditing(null)} />
      )}
    </div>
  )
}
