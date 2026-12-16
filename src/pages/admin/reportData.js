// Report calculations. A real backend would normally return these already aggregated.
import { average } from '../../utils/helpers.js'
import { LOW_STOCK } from '../../data/sampleData.js'

export function buildReports(data) {
  const productOfReservation = (r) => data.inventory.find((i) => i.inventory_id === r.inventory_id)?.product_id
  const shopOfReservation = (r) => data.inventory.find((i) => i.inventory_id === r.inventory_id)?.shop_id

  const popular = data.products.map((p) => ({
    name: p.product_name,
    reservations: data.reservations.filter((r) => productOfReservation(r) === p.product_id).length,
    enquiries: data.inquiries.filter((q) => q.product_id === p.product_id).length,
  })).filter((p) => p.reservations + p.enquiries > 0)
    .sort((a, b) => b.reservations + b.enquiries - a.reservations - a.enquiries).slice(0, 6)

  const prices = data.products.flatMap((p) => {
    const list = data.inventory.filter((i) => i.product_id === p.product_id)
    if (list.length < 2) return []
    const values = list.map((i) => i.price)
    const low = Math.min(...values)
    const high = Math.max(...values)
    const cheapest = list.find((i) => i.price === low)
    return [{ id: p.product_id, name: p.product_name, shops: list.length, low, high, mean: Math.round(average(values)),
      spread: high - low, cheapest: data.shops.find((s) => s.shop_id === cheapest.shop_id)?.shop_name }]
  }).sort((a, b) => b.spread - a.spread)

  const availability = data.categories.map((c) => {
    const ids = new Set(data.products.filter((p) => p.category_id === c.category_id).map((p) => p.product_id))
    const list = data.inventory.filter((i) => ids.has(i.product_id))
    return {
      name: c.category_name,
      available: list.filter((i) => i.stock_quantity > LOW_STOCK).length,
      low: list.filter((i) => i.stock_quantity > 0 && i.stock_quantity <= LOW_STOCK).length,
      out: list.filter((i) => i.stock_quantity === 0).length,
    }
  })

  const shops = data.shops.map((s) => {
    const ratings = data.reviews.filter((r) => r.shop_id === s.shop_id).map((r) => r.rating)
    return {
      id: s.shop_id, name: s.shop_name, rating: ratings.length ? average(ratings).toFixed(1) : 'None', reviews: ratings.length,
      reservations: data.reservations.filter((r) => shopOfReservation(r) === s.shop_id).length,
      enquiries: data.inquiries.filter((q) => q.shop_id === s.shop_id).length,
    }
  })

  const TOPICS = { availability: 'Availability', nearby: 'Nearby shops', reservation: 'Reservations', enquiry: 'Enquiries', faq: 'Other FAQs', unknown: 'Unanswered' }
  const chat = Object.entries(TOPICS).map(([key, name]) => ({ name, count: data.chatLogs.filter((l) => l.topic === key).length }))

  const termCounts = data.searchLogs.reduce((acc, l) => ({ ...acc, [l.term]: (acc[l.term] || 0) + 1 }), {})
  const searched = Object.entries(termCounts).map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 6)

  const countBy = (list, status) => list.filter((x) => x.status === status).length
  const support = [
    { name: 'Enquiries', closed: countBy(data.inquiries, 'answered'), open: countBy(data.inquiries, 'open') },
    { name: 'Complaints', closed: countBy(data.complaints, 'resolved'), open: countBy(data.complaints, 'open') },
  ]

  return { popular, prices, availability, shops, chat, searched, support }
}
