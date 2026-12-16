import { Link } from 'react-router-dom'
import { Search, Scale, CalendarCheck } from 'lucide-react'
import SearchBar from '../../components/marketplace/SearchBar.jsx'
import LocationPicker from '../../components/marketplace/LocationPicker.jsx'
import CategoryGrid from '../../components/marketplace/CategoryGrid.jsx'
import ShopCard from '../../components/marketplace/ShopCard.jsx'
import ProductCard from '../../components/marketplace/ProductCard.jsx'
import { usePopularOffers } from '../../components/marketplace/useOffers.js'
import { SectionHead, EmptyState } from '../../components/common/UI.jsx'
import { useLocationArea } from '../../context/LocationContext.jsx'

const STEPS = [
  [Search, 'Search nearby', 'Set your location and find products at shops within 5 km.'],
  [Scale, 'Compare', 'Check price, stock and distance side by side.'],
  [CalendarCheck, 'Reserve or ask', 'Send a reservation or enquiry, then visit the shop.'],
]

export default function LandingPage() {
  const { nearbyShops, radius } = useLocationArea()
  const popular = usePopularOffers()
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Your neighbourhood shops, one search away</h1>
            <p>Compare prices and check stock within {radius} km before you step out.</p>
            <LocationPicker />
            <SearchBar />
            <p className="hero-links">Own a shop? <Link to="/register/shopkeeper">Register it on LocalLoop</Link></p>
          </div>
          <img className="hero-art" src="/hero.svg" alt="A shopper with a basket walking past three neighbourhood shops" />
        </div>
      </section>

      <section className="container section">
        <SectionHead title="Shop by category" />
        <CategoryGrid />
      </section>

      <section className="container section">
        <SectionHead title="Nearby shops" to="/shops" linkText="See all shops" />
        {nearbyShops.length
          ? <div className="grid">{nearbyShops.slice(0, 4).map((s) => <ShopCard key={s.shop_id} shop={s} />)}</div>
          : <EmptyState title="No shops in this radius">Change your location. Sample shops are in Pune.</EmptyState>}
      </section>

      <section className="container section">
        <SectionHead title="Popular products" to="/search" linkText="Browse all products" />
        {popular.length
          ? <div className="grid">{popular.map((o) => <ProductCard key={o.inventory_id} offer={o} />)}</div>
          : <EmptyState title="No products nearby">Choose a demo area to see sample products.</EmptyState>}
      </section>

      <section className="container section">
        <div className="cta-band">
          <div>
            <h2>Run a shop nearby?</h2>
            <p>List your products, set your prices and answer customer enquiries from one dashboard. New shops are checked by an admin before they appear.</p>
            <div className="actions">
              <Link className="btn btn-accent" to="/register/shopkeeper">Register your shop</Link>
              <Link className="btn btn-outline" to="/login/shopkeeper">Shopkeeper login</Link>
            </div>
          </div>
          <img src="/auth-shop.svg" alt="" />
        </div>
      </section>

      <section className="how">
        <div className="container">
          <h2>How it works</h2>
          <ol className="steps">
            {STEPS.map(([Icon, title, text], i) => (
              <li key={title}><span className="step-icon"><Icon /></span><h3>{i + 1}. {title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
