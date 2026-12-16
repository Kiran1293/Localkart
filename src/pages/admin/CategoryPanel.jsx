import CrudTable from './CrudTable.jsx'
import { useMarket } from '../../context/MarketContext.jsx'

export default function CategoryPanel() {
  const { data } = useMarket()
  const count = (id) => data.products.filter((p) => p.category_id === id).length
  return (
    <CrudTable collection="categories" noun="category" columns={['Category', 'Products']}
      fields={[{ name: 'category_name', label: 'Category name' }]}
      toCells={(c) => [c.category_name, count(c.category_id)]}
      blockDelete={(c) => (count(c.category_id) ? 'Move or delete this category’s products first.' : '')} />
  )
}
