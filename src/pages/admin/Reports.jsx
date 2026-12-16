import { ChartCard, BarsChart } from '../../components/dashboard/Charts.jsx'
import { DataTable, EmptyState, PageHeader } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { buildReports } from './reportData.js'
import { money } from '../../utils/helpers.js'
import { USE_MOCK } from '../../services/apiClient.js'

export default function Reports() {
  const { data } = useMarket()
  const r = buildReports(data)
  const questions = r.chat.reduce((a, c) => a + c.count, 0)

  return (
    <>
      <PageHeader title="Reports and analytics" text={USE_MOCK ? 'Calculated from sample data and your activity in this session' : undefined} />
      <div className="two-col">
        <ChartCard title="Popular products" note="Number of reservations and enquiries">
          {r.popular.length ? <BarsChart data={r.popular} bars={[['reservations', 'Reservations'], ['enquiries', 'Enquiries']]} stacked /> : <EmptyState title="No activity yet" />}
        </ChartCard>
        <ChartCard title="Product availability" note="Shop listings by category">
          <BarsChart data={r.availability} bars={[['available', 'Available'], ['low', 'Low stock'], ['out', 'Out of stock']]} stacked />
        </ChartCard>
      </div>
      <div className="two-col">
        <ChartCard title="Most searched" note="Search words typed by customers">
          {r.searched.length ? <BarsChart data={r.searched} bars={[['count', 'Searches']]} /> : <EmptyState title="No searches yet" />}
        </ChartCard>
        <ChartCard title="Enquiry and complaint report" note="Requests by status">
          <BarsChart data={r.support} bars={[['closed', 'Answered or resolved'], ['open', 'Open']]} stacked />
        </ChartCard>
      </div>
      <h2>Price comparison insights</h2>
      <DataTable empty="No product is listed in more than one shop." columns={['Product', 'Shops', 'Lowest', 'Average', 'Highest', 'Difference', 'Cheapest shop']}
        rows={r.prices.map((p) => ({ key: p.id, cells: [p.name, p.shops, money(p.low), money(p.mean), money(p.high), money(p.spread), p.cheapest] }))} />
      <h2>Shop performance and ratings</h2>
      <DataTable columns={['Shop', 'Average rating', 'Reviews', 'Reservations', 'Enquiries']}
        rows={r.shops.map((s) => ({ key: s.id, cells: [s.name, s.rating, s.reviews, s.reservations, s.enquiries] }))} />
      <ChartCard title="Chatbot usage" note={`${questions} questions by topic${USE_MOCK ? ' (includes sample figures)' : ''}`}>
        <BarsChart data={r.chat} bars={[['count', 'Questions']]} />
      </ChartCard>
    </>
  )
}
