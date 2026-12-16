import { Link } from 'react-router-dom'
import { Package, MessagesSquare, TriangleAlert, CalendarClock, Store } from 'lucide-react'
import StatCard from '../../components/dashboard/StatCard.jsx'
import { ChartCard, BarsChart } from '../../components/dashboard/Charts.jsx'
import { DataTable, EmptyState, PageHeader, Badge } from '../../components/common/UI.jsx'
import { useMyShops } from './useMyShops.js'
import { useMarket } from '../../context/MarketContext.jsx'
import { formatDate, stockStatus } from '../../utils/helpers.js'
import { LOW_STOCK } from '../../data/sampleData.js'

export default function ShopkeeperDashboard() {
  const { data, find } = useMarket()
  const { shops } = useMyShops()
  const ids = new Set(shops.map((s) => s.shop_id))
  const listings = data.inventory.filter((i) => ids.has(i.shop_id))
  const inquiries = data.inquiries.filter((q) => ids.has(q.shop_id))
  const reservations = data.reservations.filter((r) => ids.has(find('inventory', r.inventory_id)?.shop_id))
  const low = listings.filter((i) => i.stock_quantity <= LOW_STOCK)

  // Enquiries have no date in the ER diagram, so show the newest of each kind
  const newestEnquiries = [...inquiries].sort((x, y) => y.inquiry_id - x.inquiry_id).slice(0, 3)
    .map((q) => ({ key: `q${q.inquiry_id}`, text: `Enquiry from ${find('customers', q.customer_id)?.name || 'a customer'}: ${q.message}` }))
  const newestReservations = [...reservations].sort((x, y) => y.reservation_date.localeCompare(x.reservation_date)).slice(0, 3)
    .map((r) => ({ key: `r${r.reservation_id}`, at: r.reservation_date, text: `Reservation (${r.status}) for ${r.quantity} × ${find('products', find('inventory', r.inventory_id)?.product_id)?.product_name}` }))
  const activity = [...newestReservations, ...newestEnquiries]

  return (
    <>
      <PageHeader title="Dashboard" text={`Across your ${shops.length} shop(s)`} />
      <div className="stat-grid">
        <StatCard icon={Package} label="Total products" value={new Set(listings.map((i) => i.product_id)).size} to="/shopkeeper/products" />
        <StatCard icon={MessagesSquare} label="Total enquiries" value={inquiries.length} to="/shopkeeper/enquiries" />
        <StatCard icon={TriangleAlert} tone="orange" label="Low or out of stock" value={low.length} to="/shopkeeper/inventory" />
        <StatCard icon={CalendarClock} tone="orange" label="Pending reservations" value={reservations.filter((r) => r.status === 'pending').length} to="/shopkeeper/enquiries" />
      </div>
      <h2>Your shops</h2>
      <div className="grid my-shops">
        {shops.map((s) => (
          <Link key={s.shop_id} to={`/shopkeeper/shop?shop=${s.shop_id}`} className="card my-shop">
            {s.image_url ? <img src={s.image_url} alt="" /> : <div className="my-shop-empty"><Store size={30} /></div>}
            <span><strong>{s.shop_name}</strong><small className="muted">{s.address}</small></span>
          </Link>
        ))}
      </div>
      <div className="two-col">
        <ChartCard title="Stock units by shop">
          <BarsChart data={shops.map((s) => ({ name: s.shop_name, units: listings.filter((i) => i.shop_id === s.shop_id).reduce((a, i) => a + i.stock_quantity, 0) }))} bars={[['units', 'Units in stock']]} />
        </ChartCard>
        <section className="card panel">
          <h2>Recent activities</h2>
          {activity.length
            ? <ul className="activity">{activity.map((a) => <li key={a.key}>{a.text}{a.at && <small>{formatDate(a.at)}</small>}</li>)}</ul>
            : <EmptyState title="No activity yet" />}
        </section>
      </div>
      <h2>Products that need restocking</h2>
      <DataTable empty="All stock levels are healthy." columns={['Product', 'Shop', 'Status']}
        rows={low.map((i) => {
          const s = stockStatus(i.stock_quantity)
          return { key: i.inventory_id, cells: [find('products', i.product_id)?.product_name, find('shops', i.shop_id)?.shop_name, <Badge tone={s.tone}>{s.label}</Badge>] }
        })} />
    </>
  )
}
