import { useSearchParams } from 'react-router-dom'
import { useMarket } from '../../context/MarketContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

// A shopkeeper can own several shops. The selected one is kept in the URL (?shop=1).
export function useMyShops() {
  const { data } = useMarket()
  const { user } = useAuth()
  const [params, setParams] = useSearchParams()
  const shops = data.shops.filter((s) => s.shopkeeper_id === user.id)
  const shop = shops.find((s) => s.shop_id === Number(params.get('shop'))) || shops[0]
  const selectShop = (id) => setParams({ shop: id }, { replace: true })
  return { shops, shop, selectShop }
}
