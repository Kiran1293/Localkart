// Rule-based sample replies. With VITE_USE_MOCK=false the message goes to POST /chatbot/message,
// where the Python backend (or an AI model) should return { text, topic, links }.
import apiClient, { USE_MOCK } from './apiClient.js'
import { RADIUS_KM } from '../data/sampleData.js'

export async function getBotReply(message, { data, nearbyShops, areaLabel }) {
  if (!USE_MOCK) return (await apiClient.post('/chatbot/message', { message })).data

  const text = message.toLowerCase()
  const words = text.match(/[a-z]+/g) || []

  const faq = data.faqs.find((f) => f.question.toLowerCase() === text.trim())
  if (faq) return { text: faq.answer, topic: 'faq', links: [] }

  // Product availability: match a word from the product name ("rice", "milk", "charger")
  const nearIds = new Set(nearbyShops.map((s) => s.shop_id))
  const matches = data.products.filter((p) =>
    p.product_name.toLowerCase().split(/[^a-z]+/).some((part) =>
      part.length > 2 && words.some((w) => w === part || w === `${part}s` || `${w}s` === part)))
  if (matches.length) {
    const lines = matches.slice(0, 3).map((p) => {
      const offers = data.inventory.filter(
        (i) => i.product_id === p.product_id && i.stock_quantity > 0 && nearIds.has(i.shop_id))
      return offers.length
        ? `${p.product_name}: in stock at ${offers.length} nearby shop(s), from ₹${Math.min(...offers.map((o) => o.price))}.`
        : `${p.product_name}: not in stock within ${RADIUS_KM} km right now.`
    })
    return {
      text: lines.join('\n'),
      topic: 'availability',
      links: matches.slice(0, 3).map((p) => ({ label: `Compare ${p.product_name}`, to: `/products/${p.product_id}` })),
    }
  }

  if (/near|shop|store|distance/.test(text)) {
    const list = nearbyShops.slice(0, 3)
    return {
      text: list.length
        ? `Closest shops to ${areaLabel}:\n${list.map((s) => `${s.shop_name} (${s.distance.toFixed(1)} km)`).join('\n')}`
        : `I found no shops within ${RADIUS_KM} km of ${areaLabel}.`,
      topic: 'nearby',
      links: [{ label: 'View nearby shops', to: '/shops' }],
    }
  }

  const keyword = data.faqs.find((f) =>
    f.keywords.split(',').some((k) => k.trim() && words.includes(k.trim().toLowerCase())))
  if (keyword) {
    const topic = /reserv|book|hold|order/.test(text) ? 'reservation' : /enquir|inquir|ask|contact/.test(text) ? 'enquiry' : 'faq'
    return {
      text: keyword.answer,
      topic,
      links: topic === 'faq' ? [] : [{ label: 'Open my requests', to: '/customer/requests' }],
    }
  }

  return { text: 'I do not have an answer for that yet. Try a product name such as "rice", or ask about nearby shops or reservations.', topic: 'unknown', links: [] }
}
