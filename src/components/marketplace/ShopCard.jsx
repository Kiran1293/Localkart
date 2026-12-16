import { Link } from 'react-router-dom'
import { MapPin, Store } from 'lucide-react'
import { Badge, Rating } from '../common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { isOpenNow } from '../../utils/helpers.js'

export default function ShopCard({ shop }) {
  const { ratingOf } = useMarket()
  const open = isOpenNow(shop)
  const rating = ratingOf(shop.shop_id)
  return (
    <article className="card shop-card">
      {shop.image_url && <img className="shop-img" src={shop.image_url} alt={`${shop.shop_name} storefront`} />}
      <div className="shop-top">
        {!shop.image_url && <span className="shop-icon"><Store size={22} /></span>}
        <Badge tone={open ? 'green' : 'gray'}>{open === null ? 'See hours' : open ? 'Open now' : 'Closed'}</Badge>
      </div>
      <h3>{shop.shop_name}</h3>
      <p className="meta"><MapPin size={14} /> {shop.address}</p>
      <div className="price-row">
        <strong>{shop.distance.toFixed(1)} km</strong>
        <Rating value={rating.value} count={rating.count} />
      </div>
      <Link className="btn btn-primary btn-block" to={`/shops/${shop.shop_id}`}>View shop</Link>
    </article>
  )
}
