import { Link } from 'react-router-dom'
import { useMarket } from '../../context/MarketContext.jsx'
import ProductArt from './ProductArt.jsx'
import { CATEGORY_ART } from './categoryArt.js'

export default function CategoryGrid() {
  const { data } = useMarket()
  return (
    <div className="category-grid">
      {data.categories.map((c) => (
        <Link key={c.category_id} to={`/search?category=${c.category_id}`} className="category-tile">
          <ProductArt product={{ image_url: CATEGORY_ART[c.category_name]?.image }} category={c} size={30} />
          <span>{c.category_name}</span>
        </Link>
      ))}
    </div>
  )
}
