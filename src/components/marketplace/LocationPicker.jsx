import { useState } from 'react'
import { LocateFixed, MapPin } from 'lucide-react'
import { useLocationArea } from '../../context/LocationContext.jsx'
import { AREAS, RADIUS_KM } from '../../data/sampleData.js'
import { Field, Modal } from '../common/UI.jsx'

export default function LocationPicker({ showRadius = false }) {
  const { area, setArea, radius, setRadius, detect } = useLocationArea()
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const [coords, setCoords] = useState({ latitude: '', longitude: '' })
  const [busy, setBusy] = useState(false)

  const close = () => { setOpen(false); setError('') }
  const useDevice = async () => {
    setBusy(true)
    try { await detect(); close() } catch (e) { setError(e.message) }
    setBusy(false)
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
            <LocateFixed size={18} /> {busy ? 'Waiting for permission…' : 'Use my device location'}
          </button>
          <Field as="select" label="Or choose a demo area (sample shops are in Pune)" value={AREAS.some((a) => a.label === area.label) ? area.label : ''}
            onChange={(e) => { setArea(AREAS.find((a) => a.label === e.target.value)); close() }}>
            <option value="" disabled>Select an area</option>
            {AREAS.map((a) => <option key={a.label}>{a.label}</option>)}
          </Field>
          <form onSubmit={useManual} noValidate>
            <p className="small muted">Or enter coordinates. Address search needs a geocoding service, which is not connected.</p>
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
