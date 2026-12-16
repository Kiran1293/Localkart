import { useMarket } from '../../context/MarketContext.jsx'
import { useLocationArea } from '../../context/LocationContext.jsx'

// Inventory rows from shops inside the radius, joined with product and shop
export function useNearbyOffers() {
  const { data, find } = useMarket()
  const { nearbyShops } = useLocationArea()
  return data.inventory.flatMap((item) => {
    const shop = nearbyShops.find((s) => s.shop_id === item.shop_id)
    const product = find('products', item.product_id)
    return shop && product ? [{ ...item, shop, product }] : []
  })
}

// "Popular" = most reservations and enquiries; returns the cheapest in-stock offer of each
export function usePopularOffers(limit = 4) {
  const { data, find } = useMarket()
  const offers = useNearbyOffers().filter((o) => o.stock_quantity > 0).sort((a, b) => a.price - b.price)
  const unique = [...new Map([...offers].reverse().map((o) => [o.product_id, o])).values()]
  const score = (id) =>
    data.reservations.filter((r) => find('inventory', r.inventory_id)?.product_id === id).length +
    data.inquiries.filter((q) => q.product_id === id).length
  return unique.sort((a, b) => score(b.product_id) - score(a.product_id) || a.product_id - b.product_id).slice(0, limit)
}
