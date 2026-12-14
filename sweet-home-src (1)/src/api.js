// Бардык беттер ушул файлдан гана маалымат алат.
// .env'де Firebase ачкычтары болсо — Firebase, болбосо — убактылуу localStorage.
import { configured } from './firebase.js'
import * as local from './api.local.js'
import * as remote from './api.firebase.js'

const impl = configured ? remote : local

export const googleEnabled = configured
export const usingFirebase = configured

export const getCakes = () => impl.getCakes()
export const getCake = (id) => impl.getCake(id)
export const addCake = (data) => impl.addCake(data)
export const updateCake = (id, data) => impl.updateCake(id, data)
export const deleteCake = (id) => impl.deleteCake(id)
export const seedDemo = () => impl.seedDemo()
export const seedDrinks = () => impl.seedDrinks()

export const getReviews = (cakeId) => impl.getReviews(cakeId)
export const getAllReviews = () => impl.getAllReviews()
export const addReview = (data) => impl.addReview(data)
export const getRatings = () => impl.getRatings()

export const createOrder = (order) => impl.createOrder(order)
export const getOrders = (userId) => impl.getOrders(userId)
export const updateOrderStatus = (id, status) => impl.updateOrderStatus(id, status)

export const register = (data) => impl.register(data)
export const login = (data) => impl.login(data)
export const loginWithGoogle = () => impl.loginWithGoogle()
export const logout = () => impl.logout()
export const onAuthChange = (cb) => impl.onAuthChange(cb)
