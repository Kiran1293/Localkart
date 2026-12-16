import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { AREAS, RADIUS_KM } from '../data/sampleData.js'
import { distanceKm } from '../utils/helpers.js'
import { useMarket } from './MarketContext.jsx'
import { useAuth } from './AuthContext.jsx'

const LocationContext = createContext(null)
export const useLocationArea = () => useContext(LocationContext)

export function LocationProvider({ children }) {
  const [area, setArea] = useState(AREAS[0])
  const [radius, setRadius] = useState(RADIUS_KM)
  const { publicShops, find } = useMarket()
  const { user } = useAuth()

  // A customer who has saved a location (latitude and longitude on CUSTOMER) starts from it
  useEffect(() => {
    if (user?.role !== 'customer') return
    const me = find('customers', user.id)
    if (me?.latitude == null || me?.longitude == null) return
    const known = AREAS.find((a) => a.latitude === me.latitude && a.longitude === me.longitude)
    setArea({ label: known?.label || 'Saved location', latitude: me.latitude, longitude: me.longitude })
    // only when the signed-in customer changes, not on every data change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, user?.role])

  // All public shops with distance, and those inside the radius (nearest first)
  const shopsWithDistance = useMemo(
    () => publicShops.map((s) => ({ ...s, distance: distanceKm(area, s) })).sort((a, b) => a.distance - b.distance),
    [publicShops, area],
  )
  const nearbyShops = shopsWithDistance.filter((s) => s.distance <= radius)

  // Real browser geolocation. The user is asked for permission.
  const detect = () => new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('This browser does not support location. Choose an area instead.'))
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setArea({ label: 'Your device location', latitude: coords.latitude, longitude: coords.longitude })
        resolve()
      },
      () => reject(new Error('Location was not shared. Choose an area or enter coordinates.')),
      { timeout: 10000 },
    )
  })

  return (
    <LocationContext.Provider value={{ area, setArea, radius, setRadius, detect, nearbyShops, shopsWithDistance }}>
      {children}
    </LocationContext.Provider>
  )
}
