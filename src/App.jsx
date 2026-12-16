import { ToastProvider } from './context/ToastContext.jsx'
import { MarketProvider } from './context/MarketContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { LocationProvider } from './context/LocationContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

export default function App() {
  return (
    <ToastProvider>
      <MarketProvider>
        <AuthProvider>
          <LocationProvider>
            <AppRoutes />
          </LocationProvider>
        </AuthProvider>
      </MarketProvider>
    </ToastProvider>
  )
}
