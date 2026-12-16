import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import RequestForm from './RequestForm.jsx'
import { ReservationList, InquiryList } from './History.jsx'
import { PageHeader, Tabs } from '../../components/common/UI.jsx'

export default function RequestsPage() {
  const [params] = useSearchParams()
  const [tab, setTab] = useState('reservations')
  return (
    <div className="container section">
      <PageHeader title="Reservations and enquiries" text="Reserve a product or ask a shop a question. The shopkeeper replies here." />
      <div className="two-col two-col-form">
        <RequestForm key={params.toString()} onSent={setTab} />
        <div>
          <Tabs value={tab} onChange={setTab} tabs={[['reservations', 'Reservation status'], ['enquiries', 'My enquiries']]} />
          {tab === 'reservations' ? <ReservationList /> : <InquiryList />}
        </div>
      </div>
    </div>
  )
}
