import { useLang } from '../i18n.jsx'
import { PHONE, TELEGRAM, ADDRESS, HOURS } from '../config.js'
import Icon from '../components/Icons.jsx'

export default function Contact() {
  const { t } = useLang()
  return (
    <div className="container page">
      <h1>{t('contact_title')}</h1>
      <p className="muted">{t('contact_lead')}</p>

      <div className="contact-grid">
        <div className="contact-card">
          <Icon name="phone" size={26} />
          <strong>{PHONE}</strong>
          <a className="btn" href={`tel:${PHONE.replace(/\s/g, '')}`}>{t('call_us')}</a>
        </div>
        <div className="contact-card">
          <Icon name="send" size={26} />
          <strong>Telegram</strong>
          <a className="btn ghost" href={TELEGRAM} target="_blank" rel="noreferrer">{t('write_tg')}</a>
        </div>
        <div className="contact-card">
          <Icon name="pin" size={26} />
          <strong>{t('address_label')}</strong>
          <span className="muted">{ADDRESS}</span>
        </div>
        <div className="contact-card">
          <Icon name="clock" size={26} />
          <strong>{t('hours_label')}</strong>
          <span className="muted">{t('everyday')}, {HOURS}</span>
        </div>
      </div>
    </div>
  )
}
