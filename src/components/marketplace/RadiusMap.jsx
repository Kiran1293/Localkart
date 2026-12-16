// Schematic placeholder, NOT a real map. Pins are placed by distance and direction from the user.
import { useNavigate } from 'react-router-dom'

export default function RadiusMap({ shops, area, radius }) {
  const navigate = useNavigate()
  const scale = 150 / radius // SVG units per km
  const points = shops.map((s) => ({
    ...s,
    x: 200 + (s.longitude - area.longitude) * 111.32 * Math.cos((area.latitude * Math.PI) / 180) * scale,
    y: 180 - (s.latitude - area.latitude) * 110.57 * scale,
  }))
  return (
    <figure className="radius-map">
      <svg viewBox="0 0 400 360" role="group" aria-label={`Schematic of ${shops.length} shops within ${radius} km`}>
        <circle cx="200" cy="180" r="150" className="ring-outer" />
        <circle cx="200" cy="180" r="100" className="ring" />
        <circle cx="200" cy="180" r="50" className="ring" />
        <text x="200" y="22" textAnchor="middle" className="map-label radius-label">{radius} km</text>
        {points.map((p, i) => (
          <g key={p.shop_id} className="pin" tabIndex="0" role="link" aria-label={`${p.shop_name}, ${p.distance.toFixed(1)} km`}
            onClick={() => navigate(`/shops/${p.shop_id}`)} onKeyDown={(e) => e.key === 'Enter' && navigate(`/shops/${p.shop_id}`)}>
            <title>{p.shop_name}</title>
            <circle cx={p.x} cy={p.y} r="13" />
            <text x={p.x} y={p.y + 4} textAnchor="middle">{i + 1}</text>
          </g>
        ))}
        <circle cx="200" cy="180" r="8" className="you" />
        <text x="200" y="202" textAnchor="middle" className="map-label">You</text>
      </svg>
      <figcaption>Map placeholder (schematic, north at top). Select a numbered pin to open the shop.</figcaption>
    </figure>
  )
}
