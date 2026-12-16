import { MapPin } from 'lucide-react'
import LocationPicker from '../../components/marketplace/LocationPicker.jsx'
import { Field } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useLocationArea } from '../../context/LocationContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'

export default function ProfileDetails() {
  const { find, update } = useMarket()
  const { user } = useAuth()
  const { area } = useLocationArea()
  const toast = useToast()
  const me = find('customers', user.id) || user
  const form = useForm({ name: me.name || '', phone: me.phone || '' }, { name: rules.required('your name'), phone: rules.phone })
  const save = async (v) => { if (await update('customers', user.id, v)) toast('Profile updated.') }
  const saveLocation = async () => {
    if (await update('customers', user.id, { latitude: area.latitude, longitude: area.longitude })) toast('Location saved to your profile.')
  }
  const hasSaved = me.latitude != null && me.longitude != null
  return (
    <div className="two-col">
      <form className="card panel" onSubmit={form.submit(save)} noValidate>
        <h2>Personal details</h2>
        <Field label="Full name" {...form.bind('name')} />
        <Field label="Phone" type="tel" {...form.bind('phone')} />
        <Field label="Email" value={me.email || ''} readOnly />
        <button className="btn btn-primary">Save changes</button>
      </form>
      <div className="card panel">
        <h2>Location</h2>
        <p className="muted">This location is used to find shops near you.</p>
        <LocationPicker showRadius />
        <p className="meta"><MapPin size={15} /> {hasSaved ? `Saved in your profile: ${Number(me.latitude).toFixed(4)}, ${Number(me.longitude).toFixed(4)}` : 'No location saved in your profile yet.'}</p>
        <button className="btn btn-outline" onClick={saveLocation}>Save current location to my profile</button>
      </div>
    </div>
  )
}
