import { useState } from 'react'
import InventoryRow from './InventoryRow.jsx'
import ShopSelect from './ShopSelect.jsx'
import NoShop from './NoShop.jsx'
import { useMyShops } from './useMyShops.js'
import { EmptyState, PageHeader, Tabs } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { USE_MOCK } from '../../services/apiClient.js'

export default function InventoryManagement() {
  const { data } = useMarket()
  const { shops, shop, selectShop } = useMyShops()
  const [filter, setFilter] = useState('all')
  if (!shop) return <NoShop />
  const all = data.inventory.filter((i) => i.shop_id === shop.shop_id)
  const out = all.filter((i) => i.stock_quantity === 0)
  const list = filter === 'all' ? all : filter === 'out' ? out : all.filter((i) => i.stock_quantity > 0)

  return (
    <>
      <PageHeader title="Inventory" text={USE_MOCK ? 'Edit stock and price, then save. Updates are simulated and last until you refresh.' : 'Edit stock and price, then save.'} />
      <ShopSelect shops={shops} shop={shop} onChange={selectShop} />
      <Tabs value={filter} onChange={setFilter} tabs={[['all', `All (${all.length})`], ['available', `Available (${all.length - out.length})`], ['out', `Out of stock (${out.length})`]]} />
      {list.length
        ? <div className="inventory-list">{list.map((i) => <InventoryRow key={`${i.inventory_id}-${i.price}-${i.stock_quantity}`} item={i} />)}</div>
        : <EmptyState title="No products in this view" />}
    </>
  )
}
