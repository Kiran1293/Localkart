// Shared marketplace data and every action that changes it.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as api from '../services/dataService.js'
import { USE_MOCK } from '../services/apiClient.js'
import { PRIMARY_KEYS } from '../data/schema.js'
import { useToast } from './ToastContext.jsx'

const STORAGE_KEY = 'localloop-demo-data-v1'
// Demo mode only: keep changes in this browser so a refresh does not lose them
const loadSaved = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) } catch { return null }
}
export const clearSavedDemo = () => {
  try { localStorage.removeItem(STORAGE_KEY) } catch { /* storage unavailable */ }
}

const MarketContext = createContext(null)
export const useMarket = () => useContext(MarketContext)

export function MarketProvider({ children }) {
  const [data, setData] = useState(() => (USE_MOCK && loadSaved()) || api.initialData())
  const toast = useToast()

  useEffect(() => {
    if (!USE_MOCK) return
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)) } catch {
      toast('Browser storage is full or blocked, so recent changes will be lost on refresh.')
    }
  }, [data, toast])
  const resetDemo = () => { clearSavedDemo(); setData(api.initialData()) }

  const reload = useCallback(async () => {
    if (USE_MOCK) return
    const result = await api.fetchAll()
    setData(result.data)
    if (result.failed.length) toast(`Could not load: ${result.failed.join(', ')}`)
  }, [toast])

  useEffect(() => { reload() }, [reload])

  const actions = useMemo(() => {
    const fail = (error) => {
      toast(error.response?.data?.message || 'The request failed. Check the API connection.')
      return null
    }
    return {
      async add(name, body) {
        try {
          const record = await api.createRecord(name, body)
          setData((d) => ({ ...d, [name]: [...d[name], record] }))
          return record
        } catch (e) { return fail(e) }
      },
      async update(name, id, changes) {
        try {
          const saved = await api.updateRecord(name, id, changes)
          const key = PRIMARY_KEYS[name]
          setData((d) => ({ ...d, [name]: d[name].map((r) => (r[key] === id ? { ...r, ...saved } : r)) }))
          return true
        } catch (e) { return fail(e) }
      },
      async remove(name, id) {
        try {
          await api.deleteRecord(name, id)
          const key = PRIMARY_KEYS[name]
          setData((d) => ({ ...d, [name]: d[name].filter((r) => r[key] !== id) }))
          return true
        } catch (e) { return fail(e) }
      },
    }
  }, [toast])

  // Lookups and joins used across pages
  const value = useMemo(() => {
    const find = (name, id) => data[name].find((r) => r[PRIMARY_KEYS[name]] === id)
    // A shop is public only when its shopkeeper is approved and active
    const publicShops = data.shops.filter((s) => {
      const owner = find('shopkeepers', s.shopkeeper_id)
      return owner?.approval_status === 'approved' && owner.status === 'active'
    })
    const ratingOf = (shopId) => {
      const list = data.reviews.filter((r) => r.shop_id === shopId)
      return { count: list.length, value: list.length ? list.reduce((a, r) => a + r.rating, 0) / list.length : 0 }
    }
    return { data, find, publicShops, ratingOf, reload, ...actions }
  }, [data, actions, reload])

  // Reservation status changes also move stock (the real backend should do this in one transaction)
  const setReservationStatus = async (reservation, status) => {
    const item = value.find('inventory', reservation.inventory_id)
    let change = 0
    if (status === 'accepted') change = -reservation.quantity
    if (reservation.status === 'accepted' && ['cancelled', 'rejected'].includes(status)) change = reservation.quantity
    if (change < 0 && (!item || item.stock_quantity < reservation.quantity)) {
      toast('Not enough stock to accept this reservation.')
      return
    }
    if (!(await actions.update('reservations', reservation.reservation_id, { status }))) return
    if (change && item && USE_MOCK) {
      await actions.update('inventory', item.inventory_id, {
        stock_quantity: item.stock_quantity + change, last_updated: new Date().toISOString(),
      })
    }
    if (!USE_MOCK) await reload()
    toast(`Reservation ${status}.`)
  }

  return <MarketContext.Provider value={{ ...value, setReservationStatus, resetDemo }}>{children}</MarketContext.Provider>
}
