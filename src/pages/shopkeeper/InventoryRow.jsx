import { Badge, Field } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'
import { formatDate, stockStatus } from '../../utils/helpers.js'

export default function InventoryRow({ item }) {
  const { find, update } = useMarket()
  const toast = useToast()
  const product = find('products', item.product_id)
  const form = useForm({ price: item.price, stock_quantity: item.stock_quantity }, { price: rules.price, stock_quantity: rules.stock })
  const status = stockStatus(item.stock_quantity)
  const changed = Number(form.values.price) !== item.price || String(form.values.stock_quantity) !== String(item.stock_quantity)

  const save = async (v) => {
    const ok = await update('inventory', item.inventory_id, { price: Number(v.price), stock_quantity: Number(v.stock_quantity), last_updated: new Date().toISOString() })
    if (ok) toast(`${product?.product_name} updated.`)
  }

  return (
    <form className="card inventory-row" onSubmit={form.submit(save)} noValidate>
      <div>
        <strong>{product?.product_name}</strong>
        <small className="muted">Updated {formatDate(item.last_updated)}</small>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>
      <Field label="Price (₹)" type="number" {...form.bind('price')} />
      <Field label="Stock" type="number" min="0" {...form.bind('stock_quantity')} />
      <button className="btn btn-primary btn-sm" disabled={!changed}>Save</button>
    </form>
  )
}
