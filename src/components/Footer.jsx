import { useLang } from '../i18n.jsx'
import { BRAND, PHONE, TELEGRAM } from '../config.js'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="container footer-in">
        <div>
          <div className="logo">🎂 {BRAND}</div>
          <p className="muted">{t('footer_text')}</p>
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
