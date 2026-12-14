import { useEffect, useMemo, useState } from 'react'
import { useLang } from '../i18n.jsx'
import Icon from '../components/Icons.jsx'

const ICONS = ['cake', 'coffee', 'cup', 'heart', 'star', 'flame']
const KEY = 'sh_game_top'
const shuffle = () => [...ICONS, ...ICONS].map((n, i) => ({ n, id: i, r: Math.random() })).sort((a, b) => a.r - b.r)
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }

export default function Game() {
  const { lang } = useLang()
  const L = (o) => o[lang] || o.ru
  const [cards, setCards] = useState(shuffle)
  const [open, setOpen] = useState([])
  const [done, setDone] = useState([])
  const [moves, setMoves] = useState(0)
  const [sec, setSec] = useState(0)
  const [name, setName] = useState('')
  const [saved, setSaved] = useState(false)
  const [top, setTop] = useState(load)
  const won = done.length === cards.length

  useEffect(() => {
    if (won || moves === 0) return
    const id = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [won, moves])

  useEffect(() => {
    if (open.length !== 2) return
    const [a, b] = open
    if (cards[a].n === cards[b].n) { setDone((d) => [...d, a, b]); setOpen([]); return }
    const id = setTimeout(() => setOpen([]), 700)
    return () => clearTimeout(id)
  }, [open, cards])

  const flip = (i) => {
    if (open.length === 2 || open.includes(i) || done.includes(i)) return
    if (open.length === 1) setMoves((m) => m + 1)
    else if (moves === 0) setMoves(0.5)
    setOpen([...open, i])
  }
  const reset = () => { setCards(shuffle()); setOpen([]); setDone([]); setMoves(0); setSec(0); setSaved(false) }
  const mv = Math.ceil(moves)
  const save = () => {
    const list = [...top, { name: name.trim() || '—', moves: mv, sec }].sort((a, b) => a.moves - b.moves || a.sec - b.sec).slice(0, 5)
    try { localStorage.setItem(KEY, JSON.stringify(list)) } catch {}
    setTop(list); setSaved(true)
  }

  const TT = {
    title: { kg: 'Эс тутум оюну', ru: 'Игра на память', en: 'Memory game' },
    lead: { kg: 'Бирдей сүрөттөрдү жупташтырыңыз. Кадам аз болсо, жыйынтык жакшы.', ru: 'Найдите одинаковые пары. Чем меньше ходов, тем лучше.', en: 'Match the pairs. Fewer moves is better.' },
    mv: { kg: 'Кадам', ru: 'Ходы', en: 'Moves' }, tm: { kg: 'Убакыт', ru: 'Время', en: 'Time' },
    win: { kg: 'Жеңдиңиз!', ru: 'Вы победили!', en: 'You won!' },
    nm: { kg: 'Атыңыз', ru: 'Ваше имя', en: 'Your name' }, sv: { kg: 'Сактоо', ru: 'Сохранить', en: 'Save' },
    nw: { kg: 'Кайра ойноо', ru: 'Играть снова', en: 'Play again' },
    lb: { kg: 'Мыкты 5 ойноочу', ru: 'Лучшие 5 игроков', en: 'Top 5 players' }
  }

  return (
    <div className="container page">
      <h1>{L(TT.title)}</h1>
      <p className="muted">{L(TT.lead)}</p>
      <div className="game-bar"><span>{L(TT.mv)}: <b>{mv}</b></span><span>{L(TT.tm)}: <b>{sec} с</b></span><button className="btn ghost small-btn" onClick={reset}>{L(TT.nw)}</button></div>
      <div className="game-grid">
        {cards.map((c, i) => {
          const on = open.includes(i) || done.includes(i)
          return (
            <button key={c.id} className={`mcard ${on ? 'on' : ''} ${done.includes(i) ? 'ok' : ''}`} onClick={() => flip(i)}>
              {on && <Icon name={c.n} size={38} />}
            </button>
          )
        })}
      </div>
      {won && (
        <div className="quiz-box">
          <h2>{L(TT.win)} {mv} / {sec} с</h2>
          {!saved && (
            <div className="cta-row">
              <input className="b-input" placeholder={L(TT.nm)} value={name} onChange={(e) => setName(e.target.value)} maxLength={20} />
              <button className="btn" onClick={save}>{L(TT.sv)}</button>
            </div>
          )}
        </div>
      )}
      {top.length > 0 && (
        <div className="top-box">
          <h3>{L(TT.lb)}</h3>
          <ol>{top.map((r, i) => <li key={i}><span>{r.name}</span><b>{r.moves} · {r.sec} с</b></li>)}</ol>
        </div>
      )}
    </div>
  )
}
