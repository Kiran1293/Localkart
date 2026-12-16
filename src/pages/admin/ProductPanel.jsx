import CrudTable from './CrudTable.jsx'
import { useMarket } from '../../context/MarketContext.jsx'

export default function ProductPanel() {
  const { data, find } = useMarket()
  const listings = (id) => data.inventory.filter((i) => i.product_id === id).length
  return (
    <CrudTable collection="products" noun="product" columns={['Product', 'Brand', 'Category', 'Shop listings']}
      fields={[
        { name: 'product_name', label: 'Product name' }, { name: 'brand', label: 'Brand' },
        { name: 'category_id', label: 'Category', as: 'select', options: data.categories.map((c) => [c.category_id, c.category_name]) },
        { name: 'description', label: 'Description', as: 'textarea', optional: true },
      ]}
      prepare={(v) => ({ ...v, category_id: Number(v.category_id) })}
      toCells={(p) => [p.product_name, p.brand, find('categories', p.category_id)?.category_name, listings(p.product_id)]}
      blockDelete={(p) => (listings(p.product_id) || data.inquiries.some((q) => q.product_id === p.product_id)
        ? 'This product is used by a shop listing or enquiry, so it cannot be deleted.' : '')} />
  )
}
