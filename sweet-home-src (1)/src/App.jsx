import { Component } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Protected from './components/Protected.jsx'
import { useApp } from './context/AppContext.jsx'
import { useLang } from './i18n.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import CakeDetail from './pages/CakeDetail.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Favorites from './pages/Favorites.jsx'
import { Login, Register } from './pages/Auth.jsx'
import Profile from './pages/Profile.jsx'
import Admin from './pages/Admin.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Faq from './pages/Faq.jsx'
import Gallery from './pages/Gallery.jsx'
import MenuList from './pages/MenuList.jsx'
import Reviews from './pages/Reviews.jsx'
import Delivery from './pages/Delivery.jsx'
import Custom from './pages/Custom.jsx'
import Quiz from './pages/Quiz.jsx'
import Builder from './pages/Builder.jsx'
import Calculator from './pages/Calculator.jsx'
import Game from './pages/Game.jsx'

class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) {
    return { error }
  }
  render() {
    if (this.state.error) {
      return (
        <div className="container page center">
          <h2>Oops</h2>
          <p className="muted">{String(this.state.error.message || this.state.error)}</p>
          <button className="btn" onClick={() => location.assign('/')}>OK</button>
        </div>
      )
    }
    return this.props.children
  }
}

function NotFound() {
  const { t } = useLang()
  return (
    <div className="container page center">
      <h1>404</h1>
      <p className="muted">{t('not_found')}</p>
      <Link className="btn" to="/">{t('go_home')}</Link>
    </div>
  )
}

export default function App() {
  const { toast } = useApp()
  return (
    <>
      <Header />
      <main>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/drinks" element={<Navigate to="/catalog?cat=coffee" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/menu" element={<MenuList />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/custom" element={<Custom />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/builder" element={<Builder />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/game" element={<Game />} />
            <Route path="/cake/:id" element={<CakeDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Protected><Profile /></Protected>} />
            <Route path="/admin" element={<Protected role="admin"><Admin /></Protected>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <Footer />
      {toast && <div className="toast">{toast}</div>}
    </>
  )
}
