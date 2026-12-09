import { useLang } from '../i18n.jsx'

export default function Faq() {
  const { t } = useLang()
  return (
    <div className="container page faq">
      <h1>{t('faq_title')}</h1>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <details className="faq-item" key={n}>
          <summary>{t(`q${n}`)}</summary>
          <p className="muted">{t(`a${n}`)}</p>
        </details>
      ))}
    </div>
  )
}
