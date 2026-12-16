import { Link } from 'react-router-dom'
import { EmptyState, StatusBadge } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatDate } from '../../utils/helpers.js'

export function ReservationList() {
  const { data, find, setReservationStatus } = useMarket()
  const { user } = useAuth()
  const list = data.reservations.filter((r) => r.customer_id === user.id).sort((a, b) => b.reservation_date.localeCompare(a.reservation_date))
  if (!list.length) return <EmptyState title="No reservations yet">Reserve a product to see its status here.</EmptyState>
  return list.map((r) => {
    const item = find('inventory', r.inventory_id)
    return (
      <article key={r.reservation_id} className="card list-item">
        <div className="price-row"><strong>{find('products', item?.product_id)?.product_name || 'Listing removed'} × {r.quantity}</strong><StatusBadge status={r.status} /></div>
        <p className="muted">{find('shops', item?.shop_id)?.shop_name} · {formatDate(r.reservation_date)}</p>
        {['pending', 'accepted'].includes(r.status) && <button className="btn btn-outline btn-sm" onClick={() => setReservationStatus(r, 'cancelled')}>Cancel reservation</button>}
      </article>
    )
  })
}

// The ER diagram has no date on enquiries, so the newest (highest id) comes first
export function InquiryList() {
  const { data, find } = useMarket()
  const { user } = useAuth()
  const list = data.inquiries.filter((q) => q.customer_id === user.id).sort((a, b) => b.inquiry_id - a.inquiry_id)
  if (!list.length) return <EmptyState title="No enquiries yet">Send a shop a question to start.</EmptyState>
  return list.map((q) => (
    <article key={q.inquiry_id} className="card list-item">
      <div className="price-row">
        <Link className="text-link" to={`/shops/${q.shop_id}`}>{find('shops', q.shop_id)?.shop_name}</Link>
        <StatusBadge status={q.status} />
      </div>
      <small className="muted">{find('products', q.product_id)?.product_name || 'General question'}</small>
      <p>{q.message}</p>
      {q.response && <p className="reply"><strong>Shop reply:</strong> {q.response}</p>}
    </article>
  ))
}
