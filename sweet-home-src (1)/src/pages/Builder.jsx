import { useMemo, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { PHONE, TELEGRAM } from '../config.js'
import Icon from '../components/Icons.jsx'

// Баалар болжолдуу. Өзүңүздүн баага өзгөртүңүз.
const BASE_PER_KG = 1200
const SIZES = [1, 1.5, 2, 3]
const FLAVORS = [
  { id: 'choc', add: 0, n: { kg: 'Шоколад', ru: 'Шоколад', en: 'Chocolate' } },
  { id: 'van', add: 0, n: { kg: 'Ваниль', ru: 'Ваниль', en: 'Vanilla' } },
  { id: 'red', add: 200, n: { kg: 'Кызыл бархат', ru: 'Красный бархат', en: 'Red velvet' } }
]
const FILLINGS = [
  { id: 'cream', add: 0, n: { kg: 'Каймак крем', ru: 'Сливочный крем', en: 'Cream' } },
  { id: 'berry', add: 300, n: { kg: 'Жемиш-мөмө', ru: 'Ягоды', en: 'Berries' } },
  { id: 'caramel', add: 250, n: { kg: 'Карамель', ru: 'Карамель', en: 'Caramel' } }
]
const DECOR = [
  { id: 'simple', add: 0, n: { kg: 'Жөнөкөй', ru: 'Простой', en: 'Simple' } },
  { id: 'fruit', add: 400, n: { kg: 'Мөмө-жемиш менен', ru: 'С фруктами', en: 'With fruit' } },
  { id: 'fig', add: 600, n: { kg: 'Фигура менен', ru: 'С фигуркой', en: 'With a figurine' } }
]

export default function Builder() {
  const { t, lang } = useLang()
  const L = (o) => o[lang] || o.ru
  const [size, setSize] = useState(1.5)
  const [fl, setFl] = useState('choc')
  const [fi, setFi] = useState('cream')
  const [de, setDe] = useState('simple')
  const [text, setText] = useState('')
  const [copied, setCopied] = useState(false)

  const price = useMemo(() => {
    const f = FLAVORS.find((x) => x.id === fl).add
    return Math.round(size * (BASE_PER_KG + f) + FILLINGS.find((x) => x.id === fi).add + DECOR.find((x) => x.id === de).add)
  }, [size, fl, fi, de])

  const msg = `${L({ kg: 'Заказ', ru: 'Заказ', en: 'Order' })}: ${size} ${t('kg_unit')}, ${L(FLAVORS.find((x) => x.id === fl).n)}, ${L(FILLINGS.find((x) => x.id === fi).n)}, ${L(DECOR.find((x) => x.id === de).n)}${text ? `, «${text}»` : ''}. ~${price} ${t('som')}`
  const copy = async () => {
    try { await navigator.clipboard.writeText(msg) } catch {}
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const Row = ({ title, items, val, set, price: showPrice }) => (
    <div className="b-row">
      <strong>{title}</strong>
      <div className="chips">
        {items.map((x) => (
          <button key={x.id ?? x} className={`btn small-btn ${(x.id ?? x) === val ? '' : 'ghost'}`} onClick={() => set(x.id ?? x)}>
            {x.n ? L(x.n) : `${x} ${t('kg_unit')}`}{showPrice && x.add ? ` +${x.add}` : ''}
          </button>
        ))}
      </div>
    </div>
  )

  const TT = {
    title: { kg: 'Торт конструктору', ru: 'Конструктор торта', en: 'Cake builder' },
    lead: { kg: 'Өзүңүздүн тортуңузду чогултуңуз: баасы болжолдуу эсептелет.', ru: 'Соберите свой торт: цена рассчитывается ориентировочно.', en: 'Build your own cake: the price is an estimate.' },
    size: { kg: 'Салмагы', ru: 'Вес', en: 'Weight' }, fl: { kg: 'Даам', ru: 'Вкус', en: 'Flavor' },
    fi: { kg: 'Ичиндеги крем', ru: 'Начинка', en: 'Filling' }, de: { kg: 'Жасалгасы', ru: 'Декор', en: 'Decoration' },
    tx: { kg: 'Торттогу жазуу (ыктыярдуу)', ru: 'Надпись на торте (по желанию)', en: 'Inscription (optional)' },
    total: { kg: 'Болжолдуу баа', ru: 'Ориентировочная цена', en: 'Estimated price' },
    copy: { kg: 'Заказдын текстин көчүрүү', ru: 'Скопировать текст заказа', en: 'Copy order text' },
    done: { kg: 'Көчүрүлдү', ru: 'Скопировано', en: 'Copied' },
    note: { kg: 'Акыркы баа заказды ырастоодо айтылат.', ru: 'Окончательная цена называется при подтверждении заказа.', en: 'The final price is confirmed with your order.' }
  }

  return (
    <div className="container page">
      <h1>{L(TT.title)}</h1>
      <p className="muted">{L(TT.lead)}</p>
      <div className="builder">
        <div className="b-form">
          <Row title={L(TT.size)} items={SIZES} val={size} set={setSize} />
          <Row title={L(TT.fl)} items={FLAVORS} val={fl} set={setFl} price />
          <Row title={L(TT.fi)} items={FILLINGS} val={fi} set={setFi} price />
          <Row title={L(TT.de)} items={DECOR} val={de} set={setDe} price />
          <div className="b-row"><strong>{L(TT.tx)}</strong><input className="b-input" maxLength={40} value={text} onChange={(e) => setText(e.target.value)} /></div>
        </div>
        <aside className="b-sum">
          <span className="muted">{L(TT.total)}</span>
          <div className="b-price">{price} {t('som')}</div>
          <p className="muted small">{msg}</p>
          <button className="btn ghost" onClick={copy}>{copied ? L(TT.done) : L(TT.copy)}</button>
          <a className="btn" href={`tel:${PHONE.replace(/\s/g, '')}`}><Icon name="phone" size={18} /> {t('call_us')}</a>
          <a className="btn ghost" href={TELEGRAM} target="_blank" rel="noreferrer"><Icon name="send" size={18} /> {t('write_tg')}</a>
          <p className="muted small">{L(TT.note)}</p>
        </aside>
      </div>
    </div>
  )
}
