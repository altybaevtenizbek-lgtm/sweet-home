import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import { useLang, LANGS } from '../i18n.jsx'
import { BRAND } from '../config.js'
import Icon from './Icon.jsx'

export default function Header() {
  const { t, lang, setLang } = useLang()
  const { theme, toggleTheme, cartCount, favs, user, logout } = useApp()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const close = () => setOpen(false)

  const search = (e) => {
    e.preventDefault()
    navigate(`/catalog?q=${encodeURIComponent(q.trim())}`)
    close()
  }

  const goMore = (e) => {
    close()
    e.currentTarget.closest('details')?.removeAttribute('open')
  }
  const item = (to, key) => <NavLink key={to} to={to} onClick={goMore}>{t(key)}</NavLink>
  const moreLinks = (
    <>
      <span className="more-label">{t('nav_pages')}</span>
      {item('/about', 'nav_about')}
      {item('/menu', 'nav_menu')}
      {item('/reviews', 'nav_reviews')}
      {item('/custom', 'nav_custom')}
      {item('/delivery', 'nav_delivery')}
      {item('/gallery', 'nav_gallery')}
      {item('/faq', 'nav_faq')}
      {item('/contact', 'contact')}
      <span className="more-label">{t('nav_tools')}</span>
      {item('/quiz', 'nav_quiz')}
      {item('/builder', 'nav_builder')}
      {item('/calculator', 'nav_calc')}
      {item('/game', 'nav_game')}
    </>
  )

  const buildLinks = (mobile) => (
    <>
      <NavLink to="/" end onClick={close}>{t('nav_home')}</NavLink>
      <NavLink to="/catalog" onClick={close}>{t('nav_catalog')}</NavLink>
      <NavLink to="/favorites" onClick={close}>{t('nav_favorites')}</NavLink>
      {mobile ? moreLinks : (
        <details className="more">
          <summary>{t('nav_more')}</summary>
          <div className="more-list">{moreLinks}</div>
        </details>
      )}
      {user?.role === 'admin' && <NavLink to="/admin" onClick={close}>{t('nav_admin')}</NavLink>}
      {user ? (
        <>
          <NavLink to="/profile" onClick={close}>{t('nav_profile')}</NavLink>
          <a href="#logout" onClick={(e) => { e.preventDefault(); logout(); close(); navigate('/') }}>
            {t('nav_logout')}
          </a>
        </>
      ) : (
        <>
          <NavLink to="/login" onClick={close}>{t('nav_login')}</NavLink>
          <NavLink to="/register" onClick={close}>{t('nav_register')}</NavLink>
        </>
      )}
    </>
  )

  return (
    <header className="header">
      <div className="promo"><span>{t('promo')}</span></div>
      <div className="container header-in">
        <button className="icon-btn burger" onClick={() => setOpen(!open)} aria-label="menu">
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <Link to="/" className="logo" onClick={close}>{BRAND}</Link>

        <nav className="nav desktop-only">{buildLinks(false)}</nav>

        <form className="search desktop-only" onSubmit={search}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search_ph')} />
        </form>

        <div className="actions">
          <select className="lang" value={lang} onChange={(e) => setLang(e.target.value)} aria-label="language">
            {LANGS.map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
          </select>
          <button className="icon-btn" onClick={toggleTheme} aria-label={t('theme')}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <Link to="/favorites" className="icon-btn badge-wrap" aria-label="favorites">
            <Icon name="heart" />{favs.length > 0 && <span className="badge">{favs.length}</span>}
          </Link>
          <Link to="/cart" className="icon-btn badge-wrap" aria-label="cart">
            <Icon name="bag" />{cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          <form className="search" onSubmit={search}>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search_ph')} />
          </form>
          <nav>{buildLinks(true)}</nav>
        </div>
      )}
    </header>
  )
}
