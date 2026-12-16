import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Clock, MapPin, Phone } from 'lucide-react'
import ContactButtons from '../../components/marketplace/ContactButtons.jsx'
import ProductCard from '../../components/marketplace/ProductCard.jsx'
import RadiusMap from '../../components/marketplace/RadiusMap.jsx'
import ReviewForm from './ReviewForm.jsx'
import ComplaintForm from './ComplaintForm.jsx'
import { Badge, EmptyState, Modal, Rating } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useLocationArea } from '../../context/LocationContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatHours, isOpenNow } from '../../utils/helpers.js'
import NotFound from '../public/NotFound.jsx'

export default function ShopDetails() {
  const id = Number(useParams().shopId)
  const { data, find, ratingOf } = useMarket()
  const { shopsWithDistance, area } = useLocationArea()
  const { user } = useAuth()
  const { pathname } = useLocation()
  const [reporting, setReporting] = useState(false)
  const shop = shopsWithDistance.find((s) => s.shop_id === id)
  if (!shop) return <NotFound />

  const rating = ratingOf(id)
  const offers = data.inventory.filter((i) => i.shop_id === id)
    .flatMap((i) => (find('products', i.product_id) ? [{ ...i, shop, product: find('products', i.product_id) }] : []))
  const reviews = data.reviews.filter((r) => r.shop_id === id)
  const open = isOpenNow(shop)

  return (
    <div className="container section">
      <div className="shop-hero">
        <div>
          {shop.image_url && <img className="shop-photo" src={shop.image_url} alt={`${shop.shop_name} storefront`} />}
          <Badge tone={open ? 'green' : 'gray'}>{open === null ? 'See hours' : open ? 'Open now' : 'Closed'}</Badge>
          <h1>{shop.shop_name}</h1>
          <Rating value={rating.value} count={rating.count} />
          <p className="meta"><MapPin size={16} /> {shop.address} ({shop.distance.toFixed(1)} km away)</p>
          <p className="meta"><Clock size={16} /> {formatHours(shop.opening_hours)}</p>
          <p className="meta"><Phone size={16} /> {find('shopkeepers', shop.shopkeeper_id)?.phone || 'No phone listed'}</p>
          <ContactButtons shop={shop} />
          <a className="text-link" target="_blank" rel="noreferrer"
            href={`https://www.openstreetmap.org/?mlat=${shop.latitude}&mlon=${shop.longitude}#map=16/${shop.latitude}/${shop.longitude}`}>
            Open these coordinates in OpenStreetMap
          </a>
        </div>
        <RadiusMap shops={[shop]} area={area} radius={Math.max(5, Math.ceil(shop.distance))} />
      </div>

      <h2>Available products</h2>
      {offers.length
        ? <div className="grid">{offers.map((o) => <ProductCard key={o.inventory_id} offer={o} />)}</div>
        : <EmptyState title="No products listed yet" />}

      <h2>Reviews</h2>
      <div className="two-col">
        <div>
          {reviews.length ? reviews.map((r) => (
            <article key={r.review_id} className="card list-item">
              <div className="price-row"><strong>{find('customers', r.customer_id)?.name || 'Customer'}</strong><Rating value={r.rating} /></div>
              <p>{r.comment}</p>
            </article>
          )) : <EmptyState title="No reviews yet">Be the first to review this shop.</EmptyState>}
        </div>
        <div className="card panel">
          {user?.role === 'customer' ? (
            <>
              <ReviewForm key={`${id}-${user.id}`} shopId={id} />
              <button className="text-link link-button" onClick={() => setReporting(true)}>Report a problem with this shop</button>
            </>
          ) : <p><Link className="text-link" to="/login/customer" state={{ from: pathname }}>Log in as a customer</Link> to write a review or report a problem.</p>}
        </div>
      </div>
      {reporting && <Modal title="Report a problem" onClose={() => setReporting(false)}><ComplaintForm shopId={id} onDone={() => setReporting(false)} /></Modal>}
    </div>
  )
}
