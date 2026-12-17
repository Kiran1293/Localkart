import { useState } from 'react'
import { LocateFixed, MapPin, Search } from 'lucide-react'
import { useLocationArea } from '../../context/LocationContext.jsx'
import { AREAS, RADIUS_KM } from '../../data/sampleData.js'
import { Field, Modal } from '../common/UI.jsx'

export default function LocationPicker({ showRadius = false }) {
  const { area, setArea, radius, setRadius, detect } = useLocationArea()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const [addressQuery, setAddressQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [coords, setCoords] = useState({ latitude: '', longitude: '' })
  const [busy, setBusy] = useState(false)

  const close = () => {
    setOpen(false)
    setError('')
    setSearchResults([])
  }

  const useDevice = async () => {
    setBusy(true)
    setError('')
    try {
      await detect()
      close()
    } catch (e) {
      setError(e.message)
    }
    setBusy(false)
  }

  const searchAddress = async (e) => {
    e.preventDefault()
    if (!addressQuery.trim()) return
    setBusy(true)
    setError('')
    try {
      const endpoint = new URL('https://openstreetmap.org')
endpoint.searchParams.set('format', 'json')
endpoint.searchParams.set('limit', '5')
endpoint.searchParams.set('q', addressQuery)
const res = await fetch(endpoint.toString())

      const data = await res.json()
      if (!data.length) {
        setError('No matching address found. Try adding your city or area name.')
        setSearchResults([])
      } else {
        setSearchResults(data)
      }
    } catch {
      setError('Unable to reach address search service. Check your internet connection.')
    }
    setBusy(false)
  }

  const selectSearchResult = (item) => {
    const shortLabel = item.display_name.split(',').slice(0, 2).join(', ')
    setArea({
      label: shortLabel,
      latitude: Number(item.lat),
      longitude: Number(item.lon),
    })
    close()
  }

  const useManual = (e) => {
    e.preventDefault()
    const latitude = Number(coords.latitude)
    const longitude = Number(coords.longitude)
    if (!coords.latitude || !coords.longitude || !(Math.abs(latitude) <= 90) || !(Math.abs(longitude) <= 180)) {
      setError('Enter a latitude from -90 to 90 and a longitude from -180 to 180.')
      return
    }
    setArea({ label: `${latitude.toFixed(3)}, ${longitude.toFixed(3)}`, latitude, longitude })
    close()
  }

  return (
    <div className="location-row">
      <button type="button" className="location-btn" onClick={() => setOpen(true)}>
        <MapPin size={17} /> <span>{area.label}</span> <u>Change</u>
      </button>
      {showRadius && (
        <label className="radius-select">Radius
          <select value={radius} onChange={(e) => setRadius(Number(e.target.value))}>
            {[1, 2, 3, RADIUS_KM].map((r) => <option key={r} value={r}>{r} km</option>)}
          </select>
        </label>
      )}
      {open && (
        <Modal title="Set your location" onClose={close}>
          <button className="btn btn-primary btn-block" onClick={useDevice} disabled={busy}>
            <LocateFixed size={18} /> {busy ? 'Detecting location…' : 'Use my device location'}
          </button>

          <form onSubmit={searchAddress} style={{ marginTop: '1rem' }}>
            <div className="form-grid" style={{ alignItems: 'end' }}>
              <Field
                label="Search address or area"
                placeholder="e.g., Kothrud Pune or Shastri Nagar Meerut"
                value={addressQuery}
                onChange={(e) => setAddressQuery(e.target.value)}
              />
              <button type="submit" className="btn btn-outline" disabled={busy}>
                <Search size={16} /> Search
              </button>
            </div>
            {searchResults.length > 0 && (
              <ul style={{ listStyle: 'none', padding: 0, marginTop: '0.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
                {searchResults.map((item) => (
                  <li key={item.place_id} style={{ borderBottom: '1px solid #eee' }}>
                    <button
                      type="button"
                      onClick={() => selectSearchResult(item)}
                      style={{ width: '100%', textAlign: 'left', padding: '0.6rem 0.8rem', background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      {item.display_name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </form>

          <Field
            as="select"
            label="Or choose a demo area (sample shops are in Pune)"
            value={AREAS.some((a) => a.label === area.label) ? area.label : ''}
            onChange={(e) => { setArea(AREAS.find((a) => a.label === e.target.value)); close() }}
          >
            <option value="" disabled>Select an area</option>
            {AREAS.map((a) => <option key={a.label}>{a.label}</option>)}
          </Field>

          <form onSubmit={useManual} noValidate>
            <p className="small muted">Or enter exact coordinates manually.</p>
            <div className="form-grid">
              <Field label="Latitude" inputMode="decimal" value={coords.latitude} onChange={(e) => setCoords({ ...coords, latitude: e.target.value })} />
              <Field label="Longitude" inputMode="decimal" value={coords.longitude} onChange={(e) => setCoords({ ...coords, longitude: e.target.value })} />
            </div>
            <button className="btn btn-outline">Use coordinates</button>
          </form>
          {error && <p className="alert alert-error" role="alert">{error}</p>}
        </Modal>
      )}
    </div>
  )
}
