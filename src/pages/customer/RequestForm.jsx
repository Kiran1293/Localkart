import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Field, Tabs } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useLocationArea } from '../../context/LocationContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { money } from '../../utils/helpers.js'

export default function RequestForm({ onSent }) {
  const [params] = useSearchParams()
  const { data, find, add } = useMarket()
  const { shopsWithDistance, radius } = useLocationArea()
  const { user } = useAuth()
  const toast = useToast()
  const [type, setType] = useState(params.get('type') === 'enquiry' ? 'enquiry' : 'reservation')
  const [shopId, setShopId] = useState(params.get('shop') || '')
  const [productId, setProductId] = useState(params.get('product') || '')
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)

  const listed = data.inventory.filter((i) => i.shop_id === Number(shopId))
  const item = listed.find((i) => i.product_id === Number(productId))
  const shops = shopsWithDistance.filter((s) => s.distance <= radius || s.shop_id === Number(shopId))
  const reserving = type === 'reservation'

  const submit = async (e) => {
    e.preventDefault()
    const found = {}
    if (!shops.some((s) => s.shop_id === Number(shopId))) found.shop = 'Choose a shop.'
    if (reserving) {
      if (!item) found.product = 'Choose a product.'
      else if (item.stock_quantity === 0) found.product = 'This product is out of stock.'
      else if (!Number.isInteger(Number(quantity)) || quantity < 1 || quantity > item.stock_quantity) {
        found.quantity = `Enter a whole number from 1 to ${item.stock_quantity}.`
      }
    } else if (message.trim().length < 5) found.message = 'Write at least 5 characters.'
    setErrors(found)
    if (Object.keys(found).length) return

    setBusy(true)
    const base = { customer_id: user.id }
    const saved = reserving
      ? await add('reservations', { ...base, inventory_id: item.inventory_id, quantity: Number(quantity), status: 'pending', reservation_date: new Date().toISOString() })
      : await add('inquiries', { ...base, shop_id: Number(shopId), product_id: item ? item.product_id : null, message: message.trim(), response: '', status: 'open' })
    setBusy(false)
    if (!saved) return
    toast(reserving ? 'Reservation request submitted.' : 'Enquiry sent.')
    setMessage(''); setQuantity(1)
    onSent(reserving ? 'reservations' : 'enquiries')
  }

  return (
    <form className="card panel" onSubmit={submit} noValidate>
      <Tabs value={type} onChange={(t) => { setType(t); setErrors({}) }} tabs={[['reservation', 'Reserve'], ['enquiry', 'Send enquiry']]} />
      <Field as="select" label="Shop" value={shopId} error={errors.shop} onChange={(e) => { setShopId(e.target.value); setProductId('') }}>
        <option value="">Select a shop</option>
        {shops.map((s) => <option key={s.shop_id} value={s.shop_id}>{s.shop_name}</option>)}
      </Field>
      <Field as="select" label={reserving ? 'Product' : 'Product (optional)'} value={productId} error={errors.product} onChange={(e) => setProductId(e.target.value)}>
        <option value="">{reserving ? 'Select a product' : 'General question'}</option>
        {listed.map((i) => (
          <option key={i.inventory_id} value={i.product_id} disabled={reserving && i.stock_quantity === 0}>
            {find('products', i.product_id)?.product_name} ({money(i.price)}{i.stock_quantity === 0 ? ', out of stock' : ''})
          </option>
        ))}
      </Field>
      {reserving ? (
        <>
          <Field label="Quantity" type="number" min="1" max={item?.stock_quantity} value={quantity} error={errors.quantity} onChange={(e) => setQuantity(e.target.value)} />
          {item && quantity > 0 && <p>Estimated total: <strong>{money(item.price * quantity)}</strong>. No online payment.</p>}
        </>
      ) : <Field as="textarea" rows="4" maxLength="500" label="Message" value={message} error={errors.message} onChange={(e) => setMessage(e.target.value)} />}
      <button className="btn btn-accent btn-block" disabled={busy}>{reserving ? 'Submit reservation' : 'Send enquiry'}</button>
    </form>
  )
}
