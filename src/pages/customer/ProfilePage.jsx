import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ReservationList, InquiryList } from './History.jsx'
import ProfileDetails from './ProfileDetails.jsx'
import { EmptyState, PageHeader, Rating, Tabs, StatusBadge } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export default function ProfilePage() {
  const [tab, setTab] = useState('details')
  const { data, find, remove } = useMarket()
  const { user } = useAuth()
  const reviews = data.reviews.filter((r) => r.customer_id === user.id)
  const complaints = data.complaints.filter((c) => c.customer_id === user.id)

  return (
    <div className="container section">
      <PageHeader title="My profile" text={user.email} />
      <Tabs value={tab} onChange={setTab} tabs={[['details', 'Details and location'], ['reservations', 'Reservations'], ['enquiries', 'Enquiries'], ['reviews', 'Reviews'], ['complaints', 'Complaints']]} />
      {tab === 'details' && <ProfileDetails />}
      {tab === 'reservations' && <ReservationList />}
      {tab === 'enquiries' && <InquiryList />}
      {tab === 'reviews' && (reviews.length ? reviews.map((r) => (
        <article key={r.review_id} className="card list-item">
          <div className="price-row"><Link className="text-link" to={`/shops/${r.shop_id}`}>{find('shops', r.shop_id)?.shop_name}</Link><Rating value={r.rating} /></div>
          <p>{r.comment}</p>
          <button className="text-link link-button" onClick={() => window.confirm('Delete this review?') && remove('reviews', r.review_id)}>Delete review</button>
        </article>
      )) : <EmptyState title="No reviews yet">Open a shop page to write one.</EmptyState>)}
      {tab === 'complaints' && (complaints.length ? complaints.map((c) => (
        <article key={c.complaint_id} className="card list-item">
          <div className="price-row"><strong>{c.subject}</strong><StatusBadge status={c.status} /></div>
          <p>{c.message}</p>
          {c.resolution && <p className="reply"><strong>Admin response:</strong> {c.resolution}</p>}
        </article>
      )) : <EmptyState title="No complaints">You can report a problem from a shop page.</EmptyState>)}
    </div>
  )
}
