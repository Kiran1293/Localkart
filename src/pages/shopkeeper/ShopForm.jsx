import { useState } from 'react'
import { LocateFixed, Search } from 'lucide-react'
import ImageUpload from './ImageUpload.jsx'
import { Field } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'
import { parseHours } from '../../utils/helpers.js'

const range = (limit, label) => (v) =>
  String(v).trim() !== '' && Math.abs(Number(v)) <= limit ? '' : `Enter a ${label} from -${limit} to ${limit}.`

export default function ShopForm({ shop, onSaved }) {
  const { find, add, update } = useMarket()
  const { user } = useAuth()
  const toast = useToast()
  const [locationError, setLocationError] = useState('')
  const [searching, setSearching] = useState(false)
  const imageState = useState(shop?.image_url || '')
  const image = imageState.at(0)
  const setImage = imageState.at(1)
  const hours = parseHours(shop?.opening_hours)
  const form = useForm(
    {
      shop_name: shop?.shop_name || '', address: shop?.address || '',
      latitude: shop?.latitude ?? '', longitude: shop?.longitude ?? '',
      open: hours?.open || '09:00', close: hours?.close || '21:00',
    },
    {
      shop_name: rules.required('the shop name'), address: rules.required('the address'),
      latitude: range(90, 'latitude'), longitude: range(180, 'longitude'),
      open: rules.required('an opening time'), close: rules.required('a closing time'),
    },
  )

  const useDevice = () => {
    if (!navigator.geolocation) return setLocationError('This browser does not support location.')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocationError('')
        form.setValues((v) => ({ ...v, latitude: coords.latitude.toFixed(6), longitude: coords.longitude.toFixed(6) }))
      },
      () => setLocationError('Location was not shared. Enter the coordinates instead.'),
    )
  }

  const geocodeAddress = async () => {
    const query = form.values.address.trim()
    if (!query) {
      setLocationError('Type your shop address first, then click Find coordinates.')
      return
    }
    setSearching(true)
    setLocationError('')
    try {
      const endpoint = new URL('https://' + 'nominatim.openstreetmap.org/search')
      endpoint.searchParams.set('format', 'json')
      endpoint.searchParams.set('limit', '1')
      endpoint.searchParams.set('q', query)

      const res = await fetch(endpoint.toString())
      const data = await res.json()
      const first = data.at(0)
      if (!first) {
        setLocationError('Could not find that address. Try adding your area or city name (e.g., Shastri Nagar, Meerut).')
      } else {
        form.setValues((v) => ({
          ...v,
          latitude: Number(first.lat).toFixed(6),
          longitude: Number(first.lon).toFixed(6),
        }))
        toast('Coordinates found from address.')
      }
    } catch {
      setLocationError('Unable to reach geocoding service. Check your internet connection.')
    }
    setSearching(false)
  }

  const save = async (v) => {
    const body = {
      shop_name: v.shop_name.trim(), address: v.address.trim(),
      latitude: Number(v.latitude), longitude: Number(v.longitude),
      opening_hours: `${v.open}-${v.close}`, image_url: image,
    }
    if (shop) {
      if (await update('shops', shop.shop_id, body)) { toast('Shop details updated.'); onSaved(shop.shop_id) }
    } else {
      const created = await add('shops', { ...body, shopkeeper_id: user.id })
      if (created) { toast('Shop added.'); onSaved(created.shop_id) }
    }
  }

  return (
    <form className="card panel" onSubmit={form.submit(save)} noValidate>
      <h2>{shop ? 'Edit shop details' : 'Add shop details'}</h2>
      <Field label="Shop name" {...form.bind('shop_name')} />
      <Field label="Address" {...form.bind('address')} />
      <p className="small muted">Customers call or WhatsApp you on {find('shopkeepers', user.id)?.phone || 'the phone number on your account'}.</p>
      <ImageUpload label="Shop photo" image={image} onChange={setImage} />
      <div className="form-grid">
        <Field label="Latitude" inputMode="decimal" {...form.bind('latitude')} />
        <Field label="Longitude" inputMode="decimal" {...form.bind('longitude')} />
        <Field label="Opens at" type="time" {...form.bind('open')} />
        <Field label="Closes at" type="time" {...form.bind('close')} />
      </div>
      <div className="actions">
        <button type="button" className="btn btn-outline" onClick={geocodeAddress} disabled={searching}>
          <Search size={17} /> {searching ? 'Finding coordinates…' : 'Find coordinates from address'}
        </button>
        <button type="button" className="btn btn-outline" onClick={useDevice}>
          <LocateFixed size={17} /> Use my device location
        </button>
        <button className="btn btn-primary">{shop ? 'Save changes' : 'Add shop'}</button>
      </div>
      {locationError && <p className="field-error" role="alert">{locationError}</p>}
    </form>
  )
}
