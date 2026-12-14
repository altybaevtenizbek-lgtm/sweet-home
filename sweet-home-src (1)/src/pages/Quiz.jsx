import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import * as api from '../api.js'
import CakeCard from '../components/CakeCard.jsx'
import Icon from '../components/Icons.jsx'

const Q = [
  { q: { kg: 'Торт эмне майрамга керек?', ru: 'К какому событию торт?', en: 'What is the occasion?' },
    a: [
      [{ kg: 'Туулган күн', ru: 'День рождения', en: 'Birthday' }, { birthday: 2 }],
      [{ kg: 'Үлпөт', ru: 'Свадьба', en: 'Wedding' }, { wedding: 2 }],
      [{ kg: 'Жөн эле даамдуу күн', ru: 'Просто так', en: 'Just a treat' }, { cupcake: 2 }],
      [{ kg: 'Белек үчүн', ru: 'В подарок', en: 'A gift' }, { fruit: 1, cupcake: 1 }]
    ] },
  { q: { kg: 'Кандай даам жагат?', ru: 'Какой вкус вам нравится?', en: 'Which taste do you like?' },
    a: [
      [{ kg: 'Шоколад', ru: 'Шоколад', en: 'Chocolate' }, { chocolate: 2 }],
      [{ kg: 'Мөмө-жемиш', ru: 'Фрукты и ягоды', en: 'Fruit and berries' }, { fruit: 2 }],
      [{ kg: 'Жумшак крем', ru: 'Нежный крем', en: 'Soft cream' }, { birthday: 1, wedding: 1 }],
      [{ kg: 'Жеңил таттуу', ru: 'Лёгкая сладость', en: 'Something light' }, { cupcake: 2 }]
    ] },
  { q: { kg: 'Конок канча?', ru: 'Сколько гостей?', en: 'How many guests?' },
    a: [
      [{ kg: '5 кишиге чейин', ru: 'До 5 человек', en: 'Up to 5' }, { cupcake: 1, chocolate: 1 }],
      [{ kg: '6-15 киши', ru: '6–15 человек', en: '6–15' }, { birthday: 2 }],
      [{ kg: '16 жана көп', ru: '16 и больше', en: '16 or more' }, { wedding: 2 }]
    ] }
]

export default function Quiz() {
  const { t, lang, loc } = useLang()
  const L = (o) => o[lang] || o.ru
  const [step, setStep] = useState(0)
  const [score, setScore] = useState({})
  const [cakes, setCakes] = useState([])
  useEffect(() => { api.getCakes().then(setCakes).catch(() => {}) }, [])

  const pick = (add) => {
    const s = { ...score }
    Object.entries(add).forEach(([k, v]) => { s[k] = (s[k] || 0) + v })
    setScore(s)
    setStep(step + 1)
  }
  const done = step >= Q.length
  const best = useMemo(() => Object.entries(score).sort((a, b) => b[1] - a[1])[0]?.[0], [score])
  const list = cakes.filter((c) => c.category === best).slice(0, 3)
  const reset = () => { setStep(0); setScore({}) }

  const TXT = {
    title: { kg: 'Кайсы торт сизге ылайык?', ru: 'Какой торт вам подходит?', en: 'Which cake suits you?' },
    lead: { kg: '3 суроого жооп бериңиз, биз торт сунуштайбыз.', ru: 'Ответьте на 3 вопроса, и мы подберём торт.', en: 'Answer 3 questions and we will pick a cake.' },
    res: { kg: 'Сизге ылайыктуу категория', ru: 'Вам подходит категория', en: 'Your category' },
    again: { kg: 'Кайра өтүү', ru: 'Пройти заново', en: 'Try again' },
    all: { kg: 'Бардык торттор', ru: 'Все торты', en: 'All cakes' }
  }

  return (
    <div className="container page">
      <h1>{L(TXT.title)}</h1>
      <p className="muted">{L(TXT.lead)}</p>
      {!done ? (
        <div className="quiz-box">
          <div className="quiz-bar"><span style={{ width: `${(step / Q.length) * 100}%` }} /></div>
          <h2>{step + 1}/{Q.length}. {L(Q[step].q)}</h2>
          <div className="quiz-opts">
            {Q[step].a.map(([label, add], i) => (
              <button key={i} className="quiz-opt" onClick={() => pick(add)}>{L(label)}</button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="quiz-box">
            <Icon name="check" size={32} />
            <h2>{L(TXT.res)}: {best ? t(`cat_${best}`) : '—'}</h2>
            <div className="cta-row">
              <button className="btn ghost" onClick={reset}>{L(TXT.again)}</button>
              <Link className="btn" to={best ? `/catalog?cat=${best}` : '/catalog'}>{L(TXT.all)} <Icon name="arrowRight" size={16} /></Link>
            </div>
          </div>
          <div className="grid" style={{ marginTop: 20 }}>
            {list.map((c) => <CakeCard key={c.id} cake={c} />)}
          </div>
        </>
      )}
    </div>
  )
}
