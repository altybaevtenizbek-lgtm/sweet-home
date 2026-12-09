import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { BRAND, PHONE, TELEGRAM } from '../config.js'
import Icon from './Icons.jsx'

export default function Footer() {
  const { t } = useLang()
  const pages = [
    ['/about', t('nav_about')],
    ['/menu', t('nav_menu')],
    ['/reviews', t('nav_reviews')],
    ['/custom', t('nav_custom')],
    ['/delivery', t('nav_delivery')],
    ['/gallery', t('nav_gallery')],
    ['/faq', t('nav_faq')],
    ['/contact', t('contact')]
  ]
  return (
    <footer className="footer">
      <div className="container footer-in">
        <div>
          <div className="logo"><Icon name="cake" size={22} /> {BRAND}</div>
          <p className="muted">{t('footer_text')}</p>
        </div>
        <div>
          <strong>{t('explore')}</strong>
          <div className="footer-links">
            {pages.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          </div>
        </div>
        <div>
          <strong>{t('contact')}</strong>
          <p><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></p>
          <p><a href={TELEGRAM} target="_blank" rel="noreferrer">Telegram</a></p>
        </div>
      </div>
      <div className="container muted small copy">© {new Date().getFullYear()} {BRAND}</div>
    </footer>
  )
}
