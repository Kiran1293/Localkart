import { useState } from 'react'
import { Badge, DataTable, Field, PageHeader, StatusBadge, Tabs } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { money, stockStatus } from '../../utils/helpers.js'

export default function ShopMonitoring() {
  const { data, find } = useMarket()
  const [tab, setTab] = useState('shops')
  const [shopId, setShopId] = useState('')
  const inventory = data.inventory.filter((i) => !shopId || i.shop_id === Number(shopId))

  return (
    <>
      <PageHeader title="Shops and inventory" text="Read-only monitoring" />
      <Tabs value={tab} onChange={setTab} tabs={[['shops', 'Shops'], ['inventory', 'Inventory']]} />
      {tab === 'shops' ? (
        <DataTable columns={['Shop', 'Owner', 'Address', 'Listings', 'Approval']}
          rows={data.shops.map((s) => {
            const owner = find('shopkeepers', s.shopkeeper_id)
            return { key: s.shop_id, cells: [s.shop_name, owner?.name, s.address, data.inventory.filter((i) => i.shop_id === s.shop_id).length, <StatusBadge status={owner?.approval_status || 'pending'} />] }
          })} />
      ) : (
        <>
          <Field as="select" label="Filter by shop" value={shopId} onChange={(e) => setShopId(e.target.value)}>
            <option value="">All shops</option>
            {data.shops.map((s) => <option key={s.shop_id} value={s.shop_id}>{s.shop_name}</option>)}
          </Field>
          <DataTable columns={['Product', 'Shop', 'Price', 'Quantity', 'Status']}
            rows={inventory.map((i) => {
              const s = stockStatus(i.stock_quantity)
              return { key: i.inventory_id, cells: [find('products', i.product_id)?.product_name, find('shops', i.shop_id)?.shop_name, money(i.price), i.stock_quantity, <Badge tone={s.tone}>{s.label}</Badge>] }
            })} />
        </>
      )}
    </>
  )
}
