// Shows the product image, or a category icon when there is none
import { Package } from 'lucide-react'
import { CATEGORY_ART } from './categoryArt.js'

export default function ProductArt({ product, category, size = 54 }) {
  if (product.image_url) return <img className="product-art" src={product.image_url} alt={product.product_name || ''} />
  const art = CATEGORY_ART[category?.category_name]
  const Icon = art?.Icon || Package
  return (
    <div className={`product-art art-${art?.tone || 'other'}`} aria-hidden="true">
      <Icon size={size} strokeWidth={1.4} />
    </div>
  )
}
