import { useLang } from '../i18n.jsx'
import { PHONE, TELEGRAM } from '../config.js'
import Icon from '../components/Icons.jsx'

export default function Custom() {
  const { t } = useLang()
  return (
    <div className="container page">
      <h1>{t('custom_title')}</h1>
      <p className="muted">{t('custom_lead')}</p>

      <ol className="steps">
        {[1, 2, 3, 4].map((n) => (
          <li key={n}>
            <span className="step-num">{n}</span>
            <div>
              <strong>{t(`cs${n}_t`)}</strong>
              <p className="muted">{t(`cs${n}_d`)}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="cta-row">
        <a className="btn" href={`tel:${PHONE.replace(/\s/g, '')}`}><Icon name="phone" size={18} /> {t('call_us')}</a>
        <a className="btn ghost" href={TELEGRAM} target="_blank" rel="noreferrer"><Icon name="send" size={18} /> {t('write_tg')}</a>
      </div>
    </div>
  )
}
