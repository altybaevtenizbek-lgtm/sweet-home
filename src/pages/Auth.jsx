import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { useApp } from '../context/AppContext.jsx'
import { googleEnabled } from '../api.js'

function AuthForm({ mode }) {
  const { t } = useLang()
  const { login, register, loginGoogle } = useApp()
  const navigate = useNavigate()
  const isReg = mode === 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const google = async () => {
    setError('')
    try {
      await loginGoogle()
      navigate('/')
    } catch (err) {
      if (err.message) setError(t(err.message) || err.message)
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.email.trim() || !form.password || (isReg && !form.name.trim())) return setError(t('required'))
    if (isReg && form.password.length < 6) return setError(t('password_short'))
    setBusy(true)
    try {
      if (isReg) await register({ name: form.name.trim(), email: form.email.trim(), password: form.password })
      else await login({ email: form.email.trim(), password: form.password })
      navigate('/')
    } catch (err) {
      setError(t(err.message) || err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="container page narrow">
      <h1>{t(isReg ? 'register_title' : 'login_title')}</h1>
      <form className="form" onSubmit={submit}>
        {isReg && <input className="input" placeholder={t('name')} value={form.name} onChange={set('name')} />}
        <input className="input" type="email" placeholder={t('email')} value={form.email} onChange={set('email')} />
        <input className="input" type="password" placeholder={t('password')} value={form.password} onChange={set('password')} />
        {error && <p className="error">{error}</p>}
        <button className="btn big" disabled={busy}>{t(isReg ? 'nav_register' : 'nav_login')}</button>
        {googleEnabled && (
          <button type="button" className="btn big ghost" onClick={google}>
            G · {t('google_login')}
          </button>
        )}
        <p className="muted center">
          {t(isReg ? 'have_account' : 'no_account')}{' '}
          <Link to={isReg ? '/login' : '/register'}>{t(isReg ? 'nav_login' : 'nav_register')}</Link>
        </p>
      </form>
    </div>
  )
}

export const Login = () => <AuthForm mode="login" />
export const Register = () => <AuthForm mode="register" />
