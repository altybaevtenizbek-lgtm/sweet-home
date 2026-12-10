import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { BRAND, PHONE, TELEGRAM } from '../config.js'
import Icon from './Icon.jsx'

export default function Footer() {
  const { t } = useLang()
  const tel = `tel:${PHONE.replace(/\s/g, '')}`
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo">{BRAND}</div>
          <p className="muted">{t('footer_text')}</p>
          <div className="social">
            <a href={tel} aria-label="phone"><Icon name="phone" size={18} /></a>
            <a href={TELEGRAM} target="_blank" rel="noreferrer" aria-label="Telegram"><Icon name="send" size={18} /></a>
          </div>
        </div>
        <div className="footer-col">
          <h4>{t('footer_nav')}</h4>
          <Link to="/catalog">{t('nav_catalog')}</Link>
          <Link to="/favorites">{t('nav_favorites')}</Link>
          <Link to="/cart">{t('cart')}</Link>
        </div>
        <div className="footer-col">
          <h4>{t('contact')}</h4>
          <a href={tel}>{PHONE}</a>
          <a href={TELEGRAM} target="_blank" rel="noreferrer">Telegram</a>
          <span className="muted">{t('footer_hours')}</span>
        </div>
      </div>
      <div className="footer-mark" aria-hidden="true">{BRAND}</div>
      <div className="container muted small copy">© {new Date().getFullYear()} {BRAND}</div>
    </footer>
  )
}
