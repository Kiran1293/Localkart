import { useNavigate } from 'react-router-dom'
import { USE_MOCK } from '../../services/apiClient.js'
import { useMarket } from '../../context/MarketContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export default function DemoBanner() {
  const { resetDemo } = useMarket()
  const { logout } = useAuth()
  const navigate = useNavigate()
  if (!USE_MOCK) return null
  const reset = () => {
    if (!window.confirm('Reset all demo data to the original samples and log out?')) return
    resetDemo()
    logout()
    navigate('/')
  }
  return (
    <div className="demo-banner">
      Demo mode: sample data and simulated login, saved in this browser only.{' '}
      <button type="button" onClick={reset}>Reset demo data</button>
    </div>
  )
}
