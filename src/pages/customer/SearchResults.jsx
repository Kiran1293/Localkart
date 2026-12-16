import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchBar from '../../components/marketplace/SearchBar.jsx'
import LocationPicker from '../../components/marketplace/LocationPicker.jsx'
import ProductCard from '../../components/marketplace/ProductCard.jsx'
import { useNearbyOffers } from '../../components/marketplace/useOffers.js'
import { EmptyState, Field, PageHeader } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'

export default function SearchResults() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const category = params.get('category') || ''
  const [maxPrice, setMaxPrice] = useState('')
  const [inStock, setInStock] = useState(false)
  const [sort, setSort] = useState('price')
  const { data, find, add } = useMarket()
  const offers = useNearbyOffers()

  // Record each new search word so the admin report can show the most searched terms
  const logged = useRef('')
  useEffect(() => {
    const term = query.trim().toLowerCase()
    if (term && logged.current !== term) { logged.current = term; add('searchLogs', { term }) }
  }, [query, add])

  const results = offers
    .filter((o) => {
      const text = `${o.product.product_name} ${o.product.brand} ${find('categories', o.product.category_id)?.category_name}`.toLowerCase()
      return text.includes(query.toLowerCase()) &&
        (!category || o.product.category_id === Number(category)) &&
        (!maxPrice || o.price <= Number(maxPrice)) &&
        (!inStock || o.stock_quantity > 0)
    })
    .sort((a, b) => (sort === 'price' ? a.price - b.price : a.shop.distance - b.shop.distance || a.price - b.price))

  const setCategory = (value) => {
    const next = new URLSearchParams(params)
    value ? next.set('category', value) : next.delete('category')
    setParams(next, { replace: true })
  }
  const clear = () => { setParams({}); setMaxPrice(''); setInStock(false) }

  return (
    <div className="container section">
      <PageHeader title={query ? `Results for “${query}”` : 'Products near you'} text={`${results.length} listing(s) found`} />
      <SearchBar key={query} initial={query} />
      <LocationPicker showRadius />
      <div className="with-filters">
        <aside className="card panel filters" aria-label="Filters">
          <Field as="select" label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {data.categories.map((c) => <option key={c.category_id} value={c.category_id}>{c.category_name}</option>)}
          </Field>
          <Field label="Maximum price (₹)" type="number" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          <Field as="select" label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="price">Lowest price</option>
            <option value="distance">Nearest shop</option>
          </Field>
          <label className="check"><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> In stock only</label>
          <button className="btn btn-outline btn-sm" onClick={clear}>Clear search and filters</button>
        </aside>
        {results.length
          ? <div className="grid">{results.map((o) => <ProductCard key={o.inventory_id} offer={o} />)}</div>
          : <EmptyState title="No matching products">Try another word, clear the filters, or change your location.</EmptyState>}
      </div>
    </div>
  )
}
