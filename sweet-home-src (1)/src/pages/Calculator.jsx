import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import Icon from '../components/Icons.jsx'

export default function Calculator() {
  const { t, lang } = useLang()
  const L = (o) => o[lang] || o.ru
  const [guests, setGuests] = useState(12)
  const [grams, setGrams] = useState(150)
  const [perKg, setPerKg] = useState(0)

  useEffect(() => {
    api.getCakes().then((list) => {
      const cakes = list.filter((c) => c.category !== 'coffee' && c.weight > 0.5)
      if (cakes.length) setPerKg(Math.round(cakes.reduce((s, c) => s + c.price / c.weight, 0) / cakes.length))
    }).catch(() => {})
  }, [])

  const kg = Math.ceil((guests * grams) / 500) / 2 // 0.5 кг тактык менен жогоруга
  const parts = Math.max(1, Math.ceil(kg / 3))
  const est = Math.round(kg * perKg)

  const TT = {
    title: { kg: 'Торт калькулятору', ru: 'Калькулятор торта', en: 'Cake calculator' },
    lead: { kg: 'Конок санына жараша канча кг торт керек экенин эсептейбиз.', ru: 'Посчитаем, сколько килограммов торта нужно на ваших гостей.', en: 'We work out how much cake your guests need.' },
    g: { kg: 'Конок саны', ru: 'Количество гостей', en: 'Guests' },
    p: { kg: 'Бир кишиге кесим', ru: 'Порция на человека', en: 'Portion per person' },
    s: { kg: 'кичине', ru: 'маленькая', en: 'small' }, m: { kg: 'орточо', ru: 'средняя', en: 'medium' }, b: { kg: 'чоң', ru: 'большая', en: 'large' },
    need: { kg: 'Сизге керек', ru: 'Вам нужно', en: 'You need' },
    cakes: { kg: 'торт (бирден 3 кг чейин)', ru: 'торт(а), до 3 кг каждый', en: 'cake(s), up to 3 kg each' },
    est: { kg: 'Болжолдуу баасы', ru: 'Ориентировочная цена', en: 'Estimated price' },
    cta: { kg: 'Торт тандоо', ru: 'Выбрать торт', en: 'Choose a cake' }
  }

  return (
    <div className="container page">
      <h1>{L(TT.title)}</h1>
      <p className="muted">{L(TT.lead)}</p>
      <div className="builder">
        <div className="b-form">
          <div className="b-row">
            <strong>{L(TT.g)}: {guests}</strong>
            <input type="range" min="4" max="80" value={guests} onChange={(e) => setGuests(+e.target.value)} />
          </div>
          <div className="b-row">
            <strong>{L(TT.p)}</strong>
            <div className="chips">
              {[[100, TT.s], [150, TT.m], [200, TT.b]].map(([g, n]) => (
                <button key={g} className={`btn small-btn ${grams === g ? '' : 'ghost'}`} onClick={() => setGrams(g)}>{L(n)} · {g} г</button>
              ))}
            </div>
          </div>
        </div>
        <aside className="b-sum">
          <span className="muted">{L(TT.need)}</span>
          <div className="b-price">{kg} {t('kg_unit')}</div>
          <p className="muted">{parts} {L(TT.cakes)}</p>
          {perKg > 0 && <p><span className="muted">{L(TT.est)}: </span><strong>~{est} {t('som')}</strong></p>}
          <Link className="btn" to="/catalog">{L(TT.cta)} <Icon name="arrowRight" size={16} /></Link>
        </aside>
      </div>
    </div>
  )
}
