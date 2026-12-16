import { useState } from 'react'
import LocationPicker from '../../components/marketplace/LocationPicker.jsx'
import ShopCard from '../../components/marketplace/ShopCard.jsx'
import RadiusMap from '../../components/marketplace/RadiusMap.jsx'
import { EmptyState, PageHeader } from '../../components/common/UI.jsx'
import { useLocationArea } from '../../context/LocationContext.jsx'
import { isOpenNow } from '../../utils/helpers.js'

export default function NearbyShops() {
  const { nearbyShops, area, radius } = useLocationArea()
  const [openOnly, setOpenOnly] = useState(false)
  const shops = nearbyShops.filter((s) => !openOnly || isOpenNow(s) === true)
  return (
    <div className="container section">
      <PageHeader title="Nearby shops" text={`${shops.length} shop(s) within ${radius} km, nearest first. Distances are straight-line.`} />
      <LocationPicker showRadius />
      <label className="check"><input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} /> Open now only</label>
      <div className="shops-layout">
        {shops.length
          ? <div className="grid">{shops.map((s) => <ShopCard key={s.shop_id} shop={s} />)}</div>
          : <EmptyState title="No shops found">Change the radius or location. Sample shops are in Pune.</EmptyState>}
        <RadiusMap shops={shops} area={area} radius={radius} />
      </div>
    </div>
  )
}
