import { Link } from 'react-router-dom'
import { MapPin, Store } from 'lucide-react'
import ProductArt from './ProductArt.jsx'
import { Badge } from '../common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { money, stockStatus } from '../../utils/helpers.js'

// offer = { ...inventory row, product, shop (with distance) }
export default function ProductCard({ offer }) {
  const { find } = useMarket()
  const { product, shop } = offer
  const status = stockStatus(offer.stock_quantity)
  return (
    <article className="card product-card">
      <Link to={`/products/${product.product_id}`} aria-label={`Details for ${product.product_name}`}>
        <ProductArt product={product} category={find('categories', product.category_id)} />
      </Link>
      <div className="card-body">
        <p className="muted small">{product.brand}</p>
        <h3><Link to={`/products/${product.product_id}`}>{product.product_name}</Link></h3>
        <div className="price-row"><strong className="price">{money(offer.price)}</strong><Badge tone={status.tone}>{status.label}</Badge></div>
        <p className="meta"><Store size={14} /> <Link to={`/shops/${shop.shop_id}`}>{shop.shop_name}</Link></p>
        <p className="meta"><MapPin size={14} /> {shop.distance.toFixed(1)} km away</p>
        <Link className="btn btn-outline btn-block" to={`/products/${product.product_id}`}>Compare prices</Link>
      </div>
    </article>
  )
}
