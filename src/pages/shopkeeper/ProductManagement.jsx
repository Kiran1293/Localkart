import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import ProductForm from './ProductForm.jsx'
import ShopSelect from './ShopSelect.jsx'
import NoShop from './NoShop.jsx'
import { useMyShops } from './useMyShops.js'
import ProductArt from '../../components/marketplace/ProductArt.jsx'
import { DataTable, Modal, PageHeader } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { money } from '../../utils/helpers.js'

export default function ProductManagement() {
  const { data, find, remove } = useMarket()
  const { shops, shop, selectShop } = useMyShops()
  const toast = useToast()
  const [editing, setEditing] = useState(null) // null = closed, 'new', or an inventory row
  if (!shop) return <NoShop />
  const listings = data.inventory.filter((i) => i.shop_id === shop.shop_id)

  // Delete removes only this shop's listing. The shared product stays in the catalogue.
  const deleteListing = async (item) => {
    if (data.reservations.some((r) => r.inventory_id === item.inventory_id && ['pending', 'accepted'].includes(r.status))) {
      return toast('Complete or reject the active reservations for this product first.')
    }
    if (data.reservations.some((r) => r.inventory_id === item.inventory_id)) {
      return toast('This listing has reservation history. Set its stock to 0 instead.')
    }
    if (window.confirm('Delete this product from the shop?') && (await remove('inventory', item.inventory_id))) toast('Product removed from this shop.')
  }

  return (
    <>
      <PageHeader title="Products" text="Products listed in the selected shop">
        <button className="btn btn-accent" onClick={() => setEditing('new')}><Plus size={17} /> Add product</button>
      </PageHeader>
      <ShopSelect shops={shops} shop={shop} onChange={selectShop} />
      <DataTable empty="No products yet. Select Add product to create the first one."
        columns={['Image', 'Product', 'Category', 'Price', 'Quantity', 'Actions']}
        rows={listings.map((i) => {
          const p = find('products', i.product_id)
          const c = find('categories', p?.category_id)
          return {
            key: i.inventory_id,
            cells: [
              <div className="thumb"><ProductArt product={p || {}} category={c} size={22} /></div>,
              <span><strong>{p?.product_name}</strong><br /><small className="muted">{p?.brand}</small></span>,
              c?.category_name, money(i.price), i.stock_quantity,
              <div className="actions">
                <button className="btn btn-outline btn-sm" onClick={() => setEditing(i)}><Pencil size={14} /> Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteListing(i)}><Trash2 size={14} /> Delete</button>
              </div>,
            ],
          }
        })} />
      {editing && (
        <Modal title={editing === 'new' ? 'Add product' : 'Edit product'} onClose={() => setEditing(null)}>
          <ProductForm shop={shop} listing={editing === 'new' ? null : editing} onDone={() => setEditing(null)} />
        </Modal>
      )}
    </>
  )
}
