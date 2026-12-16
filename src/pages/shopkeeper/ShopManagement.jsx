import { useState } from 'react'
import { Plus } from 'lucide-react'
import ShopForm from './ShopForm.jsx'
import ShopSelect from './ShopSelect.jsx'
import { useMyShops } from './useMyShops.js'
import { PageHeader } from '../../components/common/UI.jsx'

export default function ShopManagement() {
  const { shops, shop, selectShop } = useMyShops()
  const [adding, setAdding] = useState(false)
  const isNew = adding || !shop
  return (
    <>
      <PageHeader title="My shops" text="Shop details, location and opening hours">
        {!isNew && <button className="btn btn-accent" onClick={() => setAdding(true)}><Plus size={17} /> Add another shop</button>}
        {adding && shop && <button className="btn btn-outline" onClick={() => setAdding(false)}>Cancel</button>}
      </PageHeader>
      {!isNew && <ShopSelect shops={shops} shop={shop} onChange={selectShop} />}
      <ShopForm key={isNew ? 'new' : shop.shop_id} shop={isNew ? null : shop}
        onSaved={(id) => { setAdding(false); selectShop(id) }} />
    </>
  )
}
