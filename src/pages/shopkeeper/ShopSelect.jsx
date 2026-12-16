import { Field } from '../../components/common/UI.jsx'

export default function ShopSelect({ shops, shop, onChange }) {
  return (
    <div className="shop-select">
      <Field as="select" label="Shop" value={shop.shop_id} onChange={(e) => onChange(e.target.value)}>
        {shops.map((s) => <option key={s.shop_id} value={s.shop_id}>{s.shop_name}</option>)}
      </Field>
    </div>
  )
}
