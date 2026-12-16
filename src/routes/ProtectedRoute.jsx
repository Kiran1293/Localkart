// UI-level guard only. The Python API must enforce permissions on every request.
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ role }) {
  const { user } = useAuth()
  const location = useLocation()
  if (user?.role !== role) {
    return <Navigate to={`/login/${role}`} replace state={{ from: location.pathname + location.search }} />
  }
  return <Outlet />
}
