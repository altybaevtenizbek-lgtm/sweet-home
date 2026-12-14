// Убактылуу "API" — маалымат браузердин localStorage'ында сакталат.
// Бардык функциялар async, ошондуктан кийин Firebase/Supabase/өз серверине
// которгондо бул файлды гана алмаштырсаңыз жетет.
import { SEED_CAKES, SEED_DRINKS, SEED_REVIEWS } from './data/seed.js'

const K = {
  cakes: 'sh_cakes',
  reviews: 'sh_reviews',
  orders: 'sh_orders',
  users: 'sh_users',
  session: 'sh_session'
}

const read = (k, fallback) => {
  try {
    const v = localStorage.getItem(k)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))
const wait = (v, ms = 250) => new Promise((res) => setTimeout(() => res(v), ms))
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

function init() {
  if (!localStorage.getItem(K.cakes)) write(K.cakes, SEED_CAKES)
  if (!localStorage.getItem(K.reviews)) write(K.reviews, SEED_REVIEWS)
  if (!localStorage.getItem(K.orders)) write(K.orders, [])
  if (!localStorage.getItem(K.users)) {
    write(K.users, [
      { id: 'u-admin', name: 'Admin', email: 'admin@cake.kg', password: 'admin123', role: 'admin' }
    ])
  }
}
init()

const publicUser = ({ password, ...u }) => u

/* ---------- Cakes ---------- */
export const getCakes = () => wait(read(K.cakes, []))

export const getCake = async (id) => wait(read(K.cakes, []).find((c) => c.id === id) || null)

export async function addCake(data) {
  const list = read(K.cakes, [])
  const cake = { ...data, id: uid(), createdAt: Date.now() }
  write(K.cakes, [cake, ...list])
  return wait(cake)
}

export async function updateCake(id, data) {
  const list = read(K.cakes, []).map((c) => (c.id === id ? { ...c, ...data } : c))
  write(K.cakes, list)
  return wait(list.find((c) => c.id === id))
}

export async function deleteCake(id) {
  write(K.cakes, read(K.cakes, []).filter((c) => c.id !== id))
  return wait(true)
}

/* ---------- Reviews ---------- */
export const getReviews = (cakeId) =>
  wait(read(K.reviews, []).filter((r) => r.cakeId === cakeId).sort((a, b) => b.createdAt - a.createdAt), 150)

export async function addReview({ cakeId, userName, rating, text }) {
  const list = read(K.reviews, [])
  const review = { id: uid(), cakeId, userName, rating, text, createdAt: Date.now() }
  write(K.reviews, [review, ...list])
  return wait(review, 150)
}

// { cakeId: { avg, count } }
export async function getRatings() {
  const map = {}
  for (const r of read(K.reviews, [])) {
    const m = (map[r.cakeId] ||= { sum: 0, count: 0 })
    m.sum += r.rating
    m.count += 1
  }
  const out = {}
  for (const id in map) out[id] = { avg: map[id].sum / map[id].count, count: map[id].count }
  return wait(out, 100)
}

/* ---------- Orders ---------- */
export async function createOrder(order) {
  const list = read(K.orders, [])
  const o = { ...order, id: uid(), status: 'new', createdAt: Date.now() }
  write(K.orders, [o, ...list])
  return wait(o)
}

export const getOrders = (userId) => {
  const all = read(K.orders, [])
  return wait(userId ? all.filter((o) => o.userId === userId) : all)
}

export async function updateOrderStatus(id, status) {
  write(K.orders, read(K.orders, []).map((o) => (o.id === id ? { ...o, status } : o)))
  return wait(true, 100)
}

/* ---------- Auth ---------- */
export const getSession = () => read(K.session, null)

export async function register({ name, email, password }) {
  const users = read(K.users, [])
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) throw new Error('email_taken')
  const user = { id: uid(), name, email, password, role: 'user' }
  write(K.users, [...users, user])
  write(K.session, publicUser(user))
  return wait(publicUser(user))
}

export async function login({ email, password }) {
  const user = read(K.users, []).find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  )
  if (!user) throw new Error('wrong_creds')
  write(K.session, publicUser(user))
  return wait(publicUser(user))
}

export function logout() {
  localStorage.removeItem(K.session)
}

export async function loginWithGoogle() {
  throw new Error('wrong_creds')
}

// Firebase нускасы менен бирдей интерфейс
export function onAuthChange(cb) {
  cb(getSession())
  return () => {}
}

export async function seedDrinks() {
  const cur = read(K.cakes, [])
  const have = new Set(cur.map((c) => c.id))
  write(K.cakes, [...cur, ...SEED_DRINKS.filter((d) => !have.has(d.id))])
  return true
}

export async function seedDemo() {
  write(K.cakes, SEED_CAKES)
  return true
}

export const getAllReviews = () =>
  wait(read(K.reviews, []).slice().sort((a, b) => b.createdAt - a.createdAt), 150)
