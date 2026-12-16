import { useState } from 'react'
import RecordForm from './RecordForm.jsx'
import { DataTable, Modal, PageHeader, StatusBadge, Tabs } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

export default function SupportManagement() {
  const { data, find, update } = useMarket()
  const toast = useToast()
  const [tab, setTab] = useState('complaints')
  const [active, setActive] = useState(null) // { kind, record }
  const complaint = tab === 'complaints'

  const save = async (values) => {
    const isComplaint = active.kind === 'complaints'
    const id = active.record[isComplaint ? 'complaint_id' : 'inquiry_id']
    const changes = { ...values, status: isComplaint ? 'resolved' : 'answered' }
    if (await update(active.kind, id, changes)) { toast(isComplaint ? 'Complaint resolved.' : 'Enquiry answered.'); setActive(null) }
  }

  return (
    <>
      <PageHeader title="Enquiries and complaints" />
      <Tabs value={tab} onChange={setTab} tabs={[['complaints', 'Complaints'], ['inquiries', 'Enquiries']]} />
      <DataTable empty="Nothing to handle." columns={['Customer', 'Shop', 'Message', 'Status', 'Actions']}
        rows={data[tab].map((r) => ({
          key: complaint ? r.complaint_id : r.inquiry_id,
          cells: [find('customers', r.customer_id)?.name, find('shops', r.shop_id)?.shop_name,
            <span>{complaint && <strong>{r.subject}: </strong>}{r.message}
              {(r.resolution || r.response) && <small className="reply">{r.resolution || r.response}</small>}</span>,
            <StatusBadge status={r.status} />,
            ['resolved', 'answered'].includes(r.status) ? <span className="muted small">Closed</span>
              : <button className="btn btn-primary btn-sm" onClick={() => setActive({ kind: tab, record: r })}>{complaint ? 'Resolve' : 'Respond'}</button>],
        }))} />
      {active && (
        <Modal title={active.kind === 'complaints' ? 'Resolve complaint' : 'Respond to enquiry'} onClose={() => setActive(null)}>
          <p>{active.record.message}</p>
          <RecordForm onSave={save} fields={[active.kind === 'complaints'
            ? { name: 'resolution', label: 'Resolution note', as: 'textarea' }
            : { name: 'response', label: 'Response', as: 'textarea' }]} />
        </Modal>
      )}
    </>
  )
}
