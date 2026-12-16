import { useState } from 'react'
import ImageUpload from './ImageUpload.jsx'
import { Field } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'

export default function ProductForm({ shop, listing, onDone }) {
  const { data, find, add, update } = useMarket()
  const toast = useToast()
  const product = listing && find('products', listing.product_id)
  const [existingId, setExistingId] = useState('')
  const [image, setImage] = useState(product?.image_url || '')
  const [busy, setBusy] = useState(false)

  // Shared product details are locked when other shops list the same product
  const shared = Boolean(listing) && data.inventory.some((i) => i.product_id === listing.product_id && i.shop_id !== shop.shop_id)
  const locked = shared || Boolean(existingId)
  const available = data.products.filter((p) => !data.inventory.some((i) => i.shop_id === shop.shop_id && i.product_id === p.product_id))

  const needed = (label) => (v) => (locked ? '' : rules.required(label)(v))
  const form = useForm(
    {
      product_name: product?.product_name || '', brand: product?.brand || '', description: product?.description || '',
      category_id: product?.category_id || '', price: listing?.price ?? '', stock_quantity: listing?.stock_quantity ?? '',
    },
    { product_name: needed('the product name'), brand: needed('the brand'), category_id: needed('a category'), price: rules.price, stock_quantity: rules.stock },
  )

  const pickExisting = (id) => {
    setExistingId(id)
    const p = find('products', Number(id))
    form.setValues((v) => ({ ...v, product_name: p?.product_name || '', brand: p?.brand || '', description: p?.description || '', category_id: p?.category_id || '' }))
    setImage(p?.image_url || '')
    form.setErrors({})
  }

  const save = async (v) => {
    setBusy(true)
    const details = { product_name: v.product_name.trim(), brand: v.brand.trim(), description: v.description.trim(), category_id: Number(v.category_id), image_url: image }
    const stock = { price: Number(v.price), stock_quantity: Number(v.stock_quantity), last_updated: new Date().toISOString() }
    let ok
    if (listing) {
      ok = (shared || (await update('products', listing.product_id, details))) && (await update('inventory', listing.inventory_id, stock))
    } else {
      const productId = existingId ? Number(existingId) : (await add('products', details))?.product_id
      ok = productId && (await add('inventory', { ...stock, shop_id: shop.shop_id, product_id: productId }))
    }
    setBusy(false)
    if (ok) { toast(listing ? 'Product updated.' : 'Product added.'); onDone() }
  }

  return (
    <form onSubmit={form.submit(save)} noValidate>
      {!listing && (
        <Field as="select" label="Product source" value={existingId} onChange={(e) => pickExisting(e.target.value)}>
          <option value="">Create a new product</option>
          {available.map((p) => <option key={p.product_id} value={p.product_id}>{p.product_name} ({p.brand})</option>)}
        </Field>
      )}
      {locked && <p className="alert alert-warn">These product details come from the shared catalogue. You can set your own price and quantity.</p>}
      <div className="form-grid">
        <Field label="Product name" disabled={locked} {...form.bind('product_name')} />
        <Field label="Brand" disabled={locked} {...form.bind('brand')} />
        <Field as="select" label="Category" disabled={locked} {...form.bind('category_id')}>
          <option value="">Select a category</option>
          {data.categories.map((c) => <option key={c.category_id} value={c.category_id}>{c.category_name}</option>)}
        </Field>
        <Field label="Price (₹)" type="number" min="1" {...form.bind('price')} />
        <Field label="Quantity in stock" type="number" min="0" {...form.bind('stock_quantity')} />
      </div>
      {!locked && <p className="small muted">Include the pack size in the product name, for example “Basmati Rice 5 kg”.</p>}
      <Field as="textarea" rows="2" label="Description" disabled={locked} {...form.bind('description')} />
      {!locked && <ImageUpload image={image} onChange={setImage} />}
      <button className="btn btn-primary btn-block" disabled={busy}>{listing ? 'Save changes' : 'Add product'}</button>
    </form>
  )
}
