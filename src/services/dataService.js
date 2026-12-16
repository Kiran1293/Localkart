// Generic REST calls. In mock mode nothing is sent or saved: data lives in React state.
// Expected API: GET/POST /<resource>, PATCH/DELETE /<resource>/<id>
import apiClient, { USE_MOCK } from './apiClient.js'
import { sampleData } from '../data/sampleData.js'
import { PRIMARY_KEYS } from '../data/schema.js'

const PATHS = { inquiries: 'inquiries', chatLogs: 'chat-logs', searchLogs: 'search-logs' }
const path = (name) => `/${PATHS[name] || name}`

export const emptyData = Object.fromEntries(Object.keys(PRIMARY_KEYS).map((k) => [k, []]))
export const initialData = () => (USE_MOCK ? structuredClone(sampleData) : emptyData)

export async function fetchAll() {
  const names = Object.keys(PRIMARY_KEYS)
  // allSettled: one protected or missing endpoint should not blank the whole app
  const results = await Promise.allSettled(names.map((n) => apiClient.get(path(n))))
  const failed = names.filter((_, i) => results[i].status === 'rejected')
  const data = Object.fromEntries(names.map((n, i) => [n, results[i].value?.data ?? []]))
  return { data, failed }
}

let mockId = Date.now() // unique ids even after saved demo data is reloaded
export async function createRecord(name, body) {
  if (USE_MOCK) return { ...body, [PRIMARY_KEYS[name]]: ++mockId }
  return (await apiClient.post(path(name), body)).data
}
export async function updateRecord(name, id, changes) {
  if (USE_MOCK) return changes
  return (await apiClient.patch(`${path(name)}/${id}`, changes)).data
}
export async function deleteRecord(name, id) {
  if (!USE_MOCK) await apiClient.delete(`${path(name)}/${id}`)
}
