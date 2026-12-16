// Demo mode keeps the login in sessionStorage (cleared when the tab closes). API mode keeps it in memory only.
import { createContext, useContext, useState } from 'react'
import * as authService from '../services/authService.js'
import { USE_MOCK } from '../services/apiClient.js'
import { useMarket } from './MarketContext.jsx'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

const SESSION_KEY = 'localloop-demo-session'
const readSession = () => {
  if (!USE_MOCK) return null
  try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)) } catch { return null }
}
const writeSession = (value) => {
  if (!USE_MOCK) return
  try { value ? sessionStorage.setItem(SESSION_KEY, JSON.stringify(value)) : sessionStorage.removeItem(SESSION_KEY) } catch { /* storage unavailable */ }
}

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(readSession)
  const setUser = (value) => { writeSession(value); setUserState(value) }
  const { data, add, reload } = useMarket()

  const login = async (role, email, password) => {
    const session = await authService.login(role, email, password, data)
    setUser(session)
    if (!USE_MOCK) await reload()
    return session
  }

  const register = async (role, values) => {
    const body = {
      name: values.name.trim(), email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(), password: values.password,
    }
    const name = role === 'customer' ? 'customers' : 'shopkeepers'
    if (!USE_MOCK) {
      await authService.register(role, body)
      return login(role, body.email, body.password)
    }
    if (data[name].some((u) => u.email.toLowerCase() === body.email)) {
      throw new Error('An account with this email already exists.')
    }
    const record = await add(name, {
      ...body, status: 'active',
      ...(role === 'customer' ? { latitude: null, longitude: null } : { approval_status: 'pending' }),
    })
    const session = { role, id: record[`${role}_id`], name: record.name, email: record.email }
    setUser(session)
    return session
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    reload() // API mode: drop data fetched for the signed-in user
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}
