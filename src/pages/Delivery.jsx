import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import Icon from '../components/Icons.jsx'

export default function Delivery() {
  const { t } = useLang()
  const blocks = [
    { icon: 'truck', title: 'dl_h1', items: ['dl_1', 'dl_2', 'dl_3'] },
    { icon: 'pin', title: 'dl_h2', items: ['dl_4', 'dl_5'] },
    { icon: 'check', title: 'dl_h3', items: ['dl_6', 'dl_7'] }
  ]
  return (
    <div className="container page">
      <h1>{t('delivery_title')}</h1>
      <div className="info-grid">
        {blocks.map((b) => (
          <section className="info-card" key={b.title}>
            <div className="feature-ico"><Icon name={b.icon} size={30} /></div>
            <h3>{t(b.title)}</h3>
            <ul>
              {b.items.map((k) => <li key={k}>{t(k)}</li>)}
            </ul>
          </section>
        ))}
      </div>
      <p><Link to="/contact" className="btn ghost">{t('contact')} <Icon name="arrowRight" size={16} /></Link></p>
    </div>
  )
}
