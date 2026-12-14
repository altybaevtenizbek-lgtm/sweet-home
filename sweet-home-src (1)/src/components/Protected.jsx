import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'

// Private route: кирбеген колдонуучу /login'ге кетет; role берилсе, ролду да текшерет
export default function Protected({ role, children }) {
  const { user, authReady } = useApp()
  if (!authReady) return <div className="container page center muted">...</div>
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}
