import { useState } from 'react'
import InquiryCard from './InquiryCard.jsx'
import ReservationRequests from './ReservationRequests.jsx'
import { useMyShops } from './useMyShops.js'
import { EmptyState, PageHeader, Tabs } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'

export default function EnquiriesPage() {
  const { data } = useMarket()
  const { shops } = useMyShops()
  const [tab, setTab] = useState('enquiries')
  const ids = new Set(shops.map((s) => s.shop_id))
  const inquiries = data.inquiries.filter((q) => ids.has(q.shop_id)).sort((a, b) => b.inquiry_id - a.inquiry_id)

  return (
    <>
      <PageHeader title="Enquiries and reservations" text="Requests from customers across your shops" />
      <Tabs value={tab} onChange={setTab} tabs={[['enquiries', 'Customer enquiries'], ['reservations', 'Reservation requests']]} />
      {tab === 'reservations' ? <ReservationRequests shopIds={ids} />
        : inquiries.length ? inquiries.map((q) => <InquiryCard key={q.inquiry_id} inquiry={q} />)
          : <EmptyState title="No enquiries yet" />}
    </>
  )
}
