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
          <Link to="/about">{t('nav_about')}</Link>
          <Link to="/menu">{t('nav_menu')}</Link>
          <Link to="/reviews">{t('nav_reviews')}</Link>
          <Link to="/custom">{t('nav_custom')}</Link>
          <Link to="/delivery">{t('nav_delivery')}</Link>
          <Link to="/gallery">{t('nav_gallery')}</Link>
          <Link to="/faq">{t('nav_faq')}</Link>
          <Link to="/contact">{t('contact')}</Link>
          <Link to="/quiz">{t('nav_quiz')}</Link>
          <Link to="/builder">{t('nav_builder')}</Link>
          <Link to="/calculator">{t('nav_calc')}</Link>
          <Link to="/game">{t('nav_game')}</Link>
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
