import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react'
import * as api from '../api.js'

const Ctx = createContext(null)

function useLS(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const s = localStorage.getItem(key)
      return s ? JSON.parse(s) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
  }, [key, value])
  return [value, setValue]
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useLS('sh_theme', null)
  const [cart, setCart] = useLS('sh_cart', []) // [{ id, qty }]
  const [favs, setFavs] = useLS('sh_favs', []) // [cakeId]
  const [user, setUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  const [toast, setToast] = useState('')
  const timer = useRef(null)

  // Кирген/чыккан колдонуучуну угуп турат (Firebase же localStorage)
  useEffect(() => {
    return api.onAuthChange((u) => {
      setUser(u)
      setAuthReady(true)
    })
  }, [])

  const activeTheme =
    theme || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme)
  }, [activeTheme])

  const toggleTheme = () => setTheme(activeTheme === 'dark' ? 'light' : 'dark')

  const notify = useCallback((msg) => {
    setToast(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 2200)
  }, [])

  const addToCart = (id, qty = 1) =>
    setCart((c) => {
      const found = c.find((i) => i.id === id)
      return found ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) : [...c, { id, qty }]
    })
  const changeQty = (id, qty) =>
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)))
  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id))
  const clearCart = () => setCart([])
  const toggleFav = (id) =>
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  const login = async (data) => setUser(await api.login(data))
  const register = async (data) => setUser(await api.register(data))
  const loginGoogle = async () => setUser(await api.loginWithGoogle())
  const logout = () => {
    api.logout()
    setUser(null)
  }

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <Ctx.Provider
      value={{
        theme: activeTheme, toggleTheme,
        cart, cartCount, addToCart, changeQty, removeFromCart, clearCart,
        favs, toggleFav,
        user, authReady, login, register, loginGoogle, logout,
        toast, notify
      }}
    >
      {children}
    </Ctx.Provider>
  )
}

export const useApp = () => useContext(Ctx)
