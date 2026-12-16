import SearchBar from '../../components/marketplace/SearchBar.jsx'
import LocationPicker from '../../components/marketplace/LocationPicker.jsx'
import CategoryGrid from '../../components/marketplace/CategoryGrid.jsx'
import ShopCard from '../../components/marketplace/ShopCard.jsx'
import ProductCard from '../../components/marketplace/ProductCard.jsx'
import { usePopularOffers } from '../../components/marketplace/useOffers.js'
import { SectionHead, EmptyState } from '../../components/common/UI.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useLocationArea } from '../../context/LocationContext.jsx'
import { useMarket } from '../../context/MarketContext.jsx'

export default function CustomerHome() {
  const { user } = useAuth()
  const { nearbyShops } = useLocationArea()
  const { ratingOf } = useMarket()
  const popular = usePopularOffers()
  // Recommended: best rated among nearby shops, then nearest
  const recommended = [...nearbyShops].sort((a, b) => ratingOf(b.shop_id).value - ratingOf(a.shop_id).value || a.distance - b.distance).slice(0, 4)

  return (
    <div className="container section">
      <div className="welcome">
        <div>
          <h1>Welcome, {user.name.split(' ')[0]}</h1>
          <p>What are you looking for today?</p>
          <SearchBar />
          <LocationPicker showRadius />
        </div>
        <img className="welcome-art" src="/hero.svg" alt="" />
      </div>
      <SectionHead title="Categories" />
      <CategoryGrid />
      <SectionHead title="Recommended nearby shops" to="/shops" linkText="See all shops" />
      {recommended.length
        ? <div className="grid">{recommended.map((s) => <ShopCard key={s.shop_id} shop={s} />)}</div>
        : <EmptyState title="No shops in this radius">Increase the radius or change your location.</EmptyState>}
      <SectionHead title="Popular products" to="/search" linkText="Browse all products" />
      <div className="grid">{popular.map((o) => <ProductCard key={o.inventory_id} offer={o} />)}</div>
    </div>
  )
}
