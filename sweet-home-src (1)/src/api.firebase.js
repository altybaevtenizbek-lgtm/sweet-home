import {
  collection, doc, getDoc, getDocs, addDoc, setDoc, updateDoc, deleteDoc, query, where
} from 'firebase/firestore'
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup,
  signOut, updateProfile, onAuthStateChanged
} from 'firebase/auth'
import { auth, db, googleProvider } from './firebase.js'
import { SEED_CAKES, SEED_DRINKS } from './data/seed.js'

const withId = (d) => ({ ...d.data(), id: d.id })

function authError(e) {
  const map = {
    'auth/email-already-in-use': 'email_taken',
    'auth/invalid-credential': 'wrong_creds',
    'auth/wrong-password': 'wrong_creds',
    'auth/user-not-found': 'wrong_creds',
    'auth/invalid-email': 'wrong_creds',
    'auth/weak-password': 'password_short',
    'auth/popup-closed-by-user': '',
    'auth/cancelled-popup-request': ''
  }
  return new Error(map[e.code] ?? e.message)
}

/* ---------- Cakes ---------- */
export async function getCakes() {
  const snap = await getDocs(collection(db, 'cakes'))
  return snap.docs.map(withId).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
}

export async function getCake(id) {
  const snap = await getDoc(doc(db, 'cakes', id))
  return snap.exists() ? withId(snap) : null
}

export async function addCake(data) {
  const { id, ...rest } = data
  const ref = await addDoc(collection(db, 'cakes'), { ...rest, createdAt: Date.now() })
  return { ...rest, id: ref.id }
}

export async function updateCake(id, data) {
  const { id: _ignore, ...rest } = data
  await updateDoc(doc(db, 'cakes', id), rest)
  return { ...rest, id }
}

export async function deleteCake(id) {
  await deleteDoc(doc(db, 'cakes', id))
  return true
}

// Кофени гана кошот (бар болгон тортторго тийбейт)
export async function seedDrinks() {
  for (const c of SEED_DRINKS) {
    const ref = doc(db, 'cakes', c.id)
    if (!(await getDoc(ref)).exists()) await setDoc(ref, c)
  }
  return true
}

// Демо тортторду базага жүктөйт (админ гана жасай алат)
export async function seedDemo() {
  for (const c of SEED_CAKES) {
    await setDoc(doc(db, 'cakes', c.id), c)
  }
  return true
}

/* ---------- Reviews ---------- */
export async function getReviews(cakeId) {
  const snap = await getDocs(query(collection(db, 'reviews'), where('cakeId', '==', cakeId)))
  return snap.docs.map(withId).sort((a, b) => b.createdAt - a.createdAt)
}

export async function addReview({ cakeId, userName, rating, text }) {
  const review = { cakeId, userName, rating, text, createdAt: Date.now() }
  const ref = await addDoc(collection(db, 'reviews'), review)
  return { ...review, id: ref.id }
}

export async function getRatings() {
  const snap = await getDocs(collection(db, 'reviews'))
  const map = {}
  snap.docs.forEach((d) => {
    const r = d.data()
    const m = (map[r.cakeId] ||= { sum: 0, count: 0 })
    m.sum += r.rating
    m.count += 1
  })
  const out = {}
  for (const id in map) out[id] = { avg: map[id].sum / map[id].count, count: map[id].count }
  return out
}

/* ---------- Orders ---------- */
export async function createOrder(order) {
  const o = { ...order, status: 'new', createdAt: Date.now() }
  const ref = await addDoc(collection(db, 'orders'), o)
  return { ...o, id: ref.id }
}

export async function getOrders(userId) {
  const col = collection(db, 'orders')
  const snap = await getDocs(userId ? query(col, where('userId', '==', userId)) : col)
  return snap.docs.map(withId).sort((a, b) => b.createdAt - a.createdAt)
}

export async function updateOrderStatus(id, status) {
  await updateDoc(doc(db, 'orders', id), { status })
  return true
}

/* ---------- Auth ---------- */
async function loadUser(u) {
  const snap = await getDoc(doc(db, 'users', u.uid))
  const data = snap.exists() ? snap.data() : {}
  return {
    id: u.uid,
    name: data.name || u.displayName || u.email,
    email: u.email,
    role: data.role || 'user'
  }
}

export async function register({ name, email, password }) {
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(cred.user, { displayName: name })
    await setDoc(doc(db, 'users', cred.user.uid), { name, email, role: 'user' })
    return { id: cred.user.uid, name, email, role: 'user' }
  } catch (e) {
    throw authError(e)
  }
}

export async function login({ email, password }) {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password)
    return await loadUser(cred.user)
  } catch (e) {
    throw authError(e)
  }
}

export async function loginWithGoogle() {
  try {
    const { user } = await signInWithPopup(auth, googleProvider)
    const ref = doc(db, 'users', user.uid)
    if (!(await getDoc(ref)).exists()) {
      await setDoc(ref, { name: user.displayName || user.email, email: user.email, role: 'user' })
    }
    return await loadUser(user)
  } catch (e) {
    throw authError(e)
  }
}

export function logout() {
  signOut(auth)
}

// Колдонуучу кирсе/чыкса cb чакырылат
export function onAuthChange(cb) {
  return onAuthStateChanged(auth, async (u) => {
    if (!u) return cb(null)
    try {
      cb(await loadUser(u))
    } catch {
      cb({ id: u.uid, name: u.displayName || u.email, email: u.email, role: 'user' })
    }
  })
}

export async function getAllReviews() {
  const snap = await getDocs(collection(db, 'reviews'))
  return snap.docs.map(withId).sort((a, b) => b.createdAt - a.createdAt)
}
