import { DataTable, StatusBadge } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { formatDate } from '../../utils/helpers.js'

export default function ReservationRequests({ shopIds }) {
  const { data, find, setReservationStatus } = useMarket()
  const list = data.reservations.filter((r) => shopIds.has(find('inventory', r.inventory_id)?.shop_id)).sort((a, b) => b.reservation_date.localeCompare(a.reservation_date))
  const button = (r, status, label, style) => <button className={`btn btn-sm ${style}`} onClick={() => setReservationStatus(r, status)}>{label}</button>

  return (
    <DataTable empty="No reservation requests yet." columns={['Customer', 'Product', 'Quantity', 'Date', 'Status', 'Actions']}
      rows={list.map((r) => {
        const item = find('inventory', r.inventory_id)
        const customer = find('customers', r.customer_id)
        return {
          key: r.reservation_id,
          cells: [
            <span>{customer?.name}<br /><small className="muted">{customer?.phone}</small></span>,
            <span>{find('products', item?.product_id)?.product_name}<br /><small className="muted">{find('shops', item?.shop_id)?.shop_name}</small></span>,
            `${r.quantity} (stock: ${item?.stock_quantity})`, formatDate(r.reservation_date), <StatusBadge status={r.status} />,
            <div className="actions">
              {r.status === 'pending' && <>{button(r, 'accepted', 'Accept', 'btn-primary')}{button(r, 'rejected', 'Reject', 'btn-danger')}</>}
              {r.status === 'accepted' && <>{button(r, 'completed', 'Mark collected', 'btn-primary')}{button(r, 'cancelled', 'Cancel', 'btn-outline')}</>}
              {!['pending', 'accepted'].includes(r.status) && <span className="muted small">No action needed</span>}
            </div>,
          ],
        }
      })} />
  )
}
