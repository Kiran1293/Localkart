import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'

export default function RadiusMap({ shops, area, radius }) {
  const navigate = useNavigate()
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const layerGroupRef = useRef(null)

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return

    const map = L.map(mapContainerRef.current).setView(L.latLng(area.latitude, area.longitude), 13)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)

    layerGroupRef.current = L.layerGroup().addTo(map)
    mapInstanceRef.current = map

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapInstanceRef.current
    const layerGroup = layerGroupRef.current
    if (!map || !layerGroup) return

    layerGroup.clearLayers()
    map.setView(L.latLng(area.latitude, area.longitude), radius <= 2 ? 14 : 13)

    // Radius circle in meters
    L.circle(L.latLng(area.latitude, area.longitude), {
      radius: radius * 1000,
      color: '#1b5e20',
      fillColor: '#2e7d32',
      fillOpacity: 0.1,
      weight: 2,
    }).addTo(layerGroup)

    // User location marker
    const youIcon = L.divIcon({
      className: 'custom-you-pin',
      html: `<div style="background:#1565c0;color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);">You</div>`,
      iconSize: L.point(28, 28),
      iconAnchor: L.point(14, 14),
    })
    L.marker(L.latLng(area.latitude, area.longitude), { icon: youIcon })
      .bindPopup(`<strong>Your Location</strong><br/>${area.label}`)
      .addTo(layerGroup)

    // Shop markers
    shops.forEach((shop, index) => {
      const shopIcon = L.divIcon({
        className: 'custom-shop-pin',
        html: `<div style="background:#1b5e20;color:#fff;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);cursor:pointer;">${index + 1}</div>`,
        iconSize: L.point(28, 28),
        iconAnchor: L.point(14, 14),
      })

      const marker = L.marker(L.latLng(shop.latitude, shop.longitude), { icon: shopIcon }).addTo(layerGroup)
      marker.bindTooltip(`${shop.shop_name} (${shop.distance.toFixed(1)} km)`)
      marker.on('click', () => navigate(`/shops/${shop.shop_id}`))
    })
  }, [shops, area, radius, navigate])

  return (
    <figure className="radius-map">
      <div
        ref={mapContainerRef}
        style={{ width: '100%', height: '360px', borderRadius: '12px', zIndex: 1 }}
        aria-label={`Interactive map of ${shops.length} shops within ${radius} km`}
      />
      <figcaption>
        Showing {shops.length} shop{shops.length === 1 ? '' : 's'} within {radius} km. Click any numbered pin to view the shop.
      </figcaption>
    </figure>
  )
}
