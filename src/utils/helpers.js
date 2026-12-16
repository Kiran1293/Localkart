import { LOW_STOCK } from '../data/sampleData.js'

export const money = (n) => `₹${Number(n).toLocaleString('en-IN')}`
export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

// Straight-line (haversine) distance in km, not road distance
export function distanceKm(a, b) {
  const rad = (d) => (d * Math.PI) / 180
  const h = Math.sin(rad(b.latitude - a.latitude) / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(rad(b.longitude - a.longitude) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(h))
}

// opening_hours is one text value such as "09:00-21:00" (as in the ER diagram)
export function parseHours(text) {
  const m = String(text || '').match(/(\d{1,2}):(\d{2})\D+(\d{1,2}):(\d{2})/)
  return m ? { open: `${m[1].padStart(2, '0')}:${m[2]}`, close: `${m[3].padStart(2, '0')}:${m[4]}` } : null
}
export const formatHours = (text) => {
  const h = parseHours(text)
  return h ? `${h.open} to ${h.close}` : text || 'Not set'
}
// true / false, or null when the hours text cannot be read
export function isOpenNow(shop, now = new Date()) {
  const h = parseHours(shop.opening_hours)
  if (!h) return null
  const time = now.toTimeString().slice(0, 5)
  return h.open <= h.close ? time >= h.open && time < h.close : time >= h.open || time < h.close
}

export const stockStatus = (qty) =>
  qty <= 0 ? { label: 'Out of stock', tone: 'red' }
    : qty <= LOW_STOCK ? { label: `Only ${qty} left`, tone: 'orange' }
      : { label: 'In stock', tone: 'green' }

export const average = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0)

export const isDemoPhone = (phone) => String(phone).startsWith('00000')
