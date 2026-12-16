// Mock mode is a DEMO ONLY: it compares sample passwords in the browser and is not secure.
// Real authentication and role checks must be done by the Python backend.
import apiClient, { USE_MOCK, setAuthToken } from './apiClient.js'
import { DEMO_PASSWORD } from '../data/sampleData.js'

export const DEMO_ADMIN = { name: 'Demo Admin', email: 'admin@localloop.example' }
const COLLECTION = { customer: 'customers', shopkeeper: 'shopkeepers' }
const KEY = { customer: 'customer_id', shopkeeper: 'shopkeeper_id' }

export async function login(role, email, password, data) {
  if (!USE_MOCK) {
    // Expected response: { token, user: { id, name, email } }
    const res = await apiClient.post('/auth/login', { role, email, password })
    setAuthToken(res.data.token)
    return { role, ...res.data.user }
  }
  const wrong = new Error('Email or password is incorrect.')
  const mail = email.trim().toLowerCase()
  if (role === 'admin') {
    if (mail !== DEMO_ADMIN.email || password !== DEMO_PASSWORD) throw wrong
    return { role, id: 0, ...DEMO_ADMIN }
  }
  const user = data[COLLECTION[role]].find((u) => u.email.toLowerCase() === mail)
  if (!user || user.password !== password) throw wrong
  if (user.status === 'suspended') throw new Error('This account is suspended. Contact the administrator.')
  return { role, id: user[KEY[role]], name: user.name, email: user.email }
}

export async function register(role, body) {
  return (await apiClient.post('/auth/register', { role, ...body })).data
}

export const logout = () => setAuthToken(null)
