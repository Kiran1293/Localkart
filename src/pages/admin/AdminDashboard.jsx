import { Users, Store, BadgeCheck, Clock, Package, MessagesSquare } from 'lucide-react'
import StatCard from '../../components/dashboard/StatCard.jsx'
import { ChartCard, BarsChart, DonutChart } from '../../components/dashboard/Charts.jsx'
import { PageHeader } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'

export default function AdminDashboard() {
  const { data, find } = useMarket()
  const ownerStatus = (s) => find('shopkeepers', s.shopkeeper_id)?.approval_status
  const countShops = (status) => data.shops.filter((s) => ownerStatus(s) === status).length

  return (
    <>
      <PageHeader title="Admin dashboard" text="Platform overview" />
      <div className="stat-grid">
        <StatCard icon={Users} label="Registered users (customers and shopkeepers)" value={data.customers.length + data.shopkeepers.length} to="/admin/users" />
        <StatCard icon={Store} label="Total shops" value={data.shops.length} to="/admin/shops" />
        <StatCard icon={BadgeCheck} label="Approved shops" value={countShops('approved')} to="/admin/shops" />
        <StatCard icon={Clock} tone="orange" label="Pending shops" value={countShops('pending')} to="/admin/verification" />
        <StatCard icon={Package} label="Total products" value={data.products.length} to="/admin/catalogue" />
        <StatCard icon={MessagesSquare} tone="orange" label="Total enquiries" value={data.inquiries.length} to="/admin/support" />
      </div>
      <div className="two-col">
        <ChartCard title="Products by category">
          <BarsChart data={data.categories.map((c) => ({ name: c.category_name, count: data.products.filter((p) => p.category_id === c.category_id).length }))} bars={[['count', 'Products']]} />
        </ChartCard>
        <ChartCard title="Shopkeeper registrations">
          <DonutChart data={['approved', 'pending', 'rejected'].map((s) => ({ name: s, value: data.shopkeepers.filter((k) => k.approval_status === s).length })).filter((d) => d.value)} />
        </ChartCard>
      </div>
    </>
  )
}
