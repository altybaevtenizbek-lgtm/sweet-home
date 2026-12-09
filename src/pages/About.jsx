import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { DEMO_IMAGES } from '../data/seed.js'
import Icon from '../components/Icons.jsx'

export default function About() {
  const { t } = useLang()
  return (
    <div className="container page">
      <h1>{t('about_title')}</h1>
      <div className="about-grid">
        <div>
          <p className="lead">{t('about_lead')}</p>
          <p>{t('about_p1')}</p>
          <p>{t('about_p2')}</p>
          <Link to="/catalog" className="btn">
            {t('about_cta')} <Icon name="arrowRight" size={18} />
          </Link>
        </div>
        <img className="about-img" src={DEMO_IMAGES.c2} alt="" loading="lazy" />
      </div>

      <div className="features">
        {[1, 2, 3].map((n) => (
          <div className="feature" key={n}>
            <div className="feature-ico">
              <Icon name={['flame', 'leaf', 'truck'][n - 1]} size={34} />
            </div>
            <h3>{t(`why${n}_t`)}</h3>
            <p className="muted">{t(`why${n}_d`)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
