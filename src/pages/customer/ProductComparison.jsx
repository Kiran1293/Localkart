import { Link, useParams } from 'react-router-dom'
import ProductArt from '../../components/marketplace/ProductArt.jsx'
import LocationPicker from '../../components/marketplace/LocationPicker.jsx'
import ContactButtons from '../../components/marketplace/ContactButtons.jsx'
import { useNearbyOffers } from '../../components/marketplace/useOffers.js'
import { Badge, DataTable } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { money, stockStatus } from '../../utils/helpers.js'
import NotFound from '../public/NotFound.jsx'

// Product details plus price comparison across nearby shops
export default function ProductComparison() {
  const id = Number(useParams().productId)
  const { find } = useMarket()
  const offers = useNearbyOffers().filter((o) => o.product_id === id).sort((a, b) => a.price - b.price)
  const product = find('products', id)
  if (!product) return <NotFound />

  const category = find('categories', product.category_id)
  const available = offers.filter((o) => o.stock_quantity > 0)
  const lowest = available.length ? available[0].price : null // lowest price you can actually buy

  return (
    <div className="container section">
      <div className="card product-detail">
        <ProductArt product={product} category={category} size={80} />
        <div>
          <h1>{product.product_name}</h1>
          <p className="muted">{product.brand}. {category?.category_name}</p>
          <p>{product.description}</p>
          {lowest !== null
            ? <p>Best available price nearby: <strong className="price">{money(lowest)}</strong></p>
            : <p>Not in stock at any shop in your radius.</p>}
        </div>
      </div>
      <h2>Compare shops</h2>
      <LocationPicker showRadius />
      <DataTable
        empty="No nearby shop lists this product."
        columns={['Shop', 'Distance', 'Price', 'Stock', 'Actions']}
        rows={offers.map((o) => {
          const status = stockStatus(o.stock_quantity)
          const best = o.stock_quantity > 0 && o.price === lowest
          return {
            key: o.inventory_id,
            cells: [
              <Link className="text-link" to={`/shops/${o.shop_id}`}>{o.shop.shop_name}</Link>,
              `${o.shop.distance.toFixed(1)} km`,
              <span className={best ? 'best-price' : ''}><strong>{money(o.price)}</strong>{best && <Badge tone="orange">Lowest price</Badge>}</span>,
              <><Badge tone={status.tone}>{status.label}</Badge> <small className="muted">{o.stock_quantity} units</small></>,
              <div className="actions">
                {o.stock_quantity > 0 && <Link className="btn btn-accent btn-sm" to={`/customer/requests?shop=${o.shop_id}&product=${id}&type=reservation`}>Reserve</Link>}
                <ContactButtons shop={o.shop} productId={id} />
              </div>,
            ],
          }
        })}
      />
    </div>
  )
}
