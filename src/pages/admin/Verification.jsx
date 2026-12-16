import { useState } from 'react'
import { formatHours } from '../../utils/helpers.js'
import { DataTable, Modal, PageHeader, StatusBadge, Tabs } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

// Approval is stored on the shopkeeper (approval_status); their shops follow it.
export default function Verification() {
  const { data, update } = useMarket()
  const toast = useToast()
  const [tab, setTab] = useState('pending')
  const [viewId, setViewId] = useState(null)
  const person = data.shopkeepers.find((k) => k.shopkeeper_id === viewId)
  const shopsOf = (id) => data.shops.filter((s) => s.shopkeeper_id === id)

  const decide = async (status) => {
    if (await update('shopkeepers', viewId, { approval_status: status })) {
      toast(`Registration ${status}.`)
      setViewId(null)
    }
  }

  return (
    <>
      <PageHeader title="Shopkeeper verification" text="Review registrations before shops appear to customers" />
      <Tabs value={tab} onChange={setTab} tabs={['pending', 'approved', 'rejected'].map((s) => [s, `${s[0].toUpperCase()}${s.slice(1)} (${data.shopkeepers.filter((k) => k.approval_status === s).length})`])} />
      <DataTable empty={`No ${tab} registrations.`} columns={['Name', 'Email', 'Shops', 'Status', 'Actions']}
        rows={data.shopkeepers.filter((k) => k.approval_status === tab).map((k) => ({
          key: k.shopkeeper_id,
          cells: [k.name, k.email, shopsOf(k.shopkeeper_id).length, <StatusBadge status={k.approval_status} />,
            <button className="btn btn-outline btn-sm" onClick={() => setViewId(k.shopkeeper_id)}>View details</button>],
        }))} />
      {person && (
        <Modal title="Registration details" onClose={() => setViewId(null)}>
          <dl className="details">
            <dt>Name</dt><dd>{person.name}</dd>
            <dt>Email</dt><dd>{person.email}</dd>
            <dt>Phone</dt><dd>{person.phone}</dd>
            <dt>Status</dt><dd><StatusBadge status={person.approval_status} /></dd>
          </dl>
          <h3>Shops</h3>
          {shopsOf(viewId).length ? shopsOf(viewId).map((s) => (
            <p key={s.shop_id}><strong>{s.shop_name}</strong><br />{s.address}<br /><small className="muted">{s.latitude}, {s.longitude}. Open {formatHours(s.opening_hours)}</small></p>
          )) : <p className="muted">No shop details submitted yet.</p>}
          <div className="actions">
            {person.approval_status !== 'approved' && <button className="btn btn-primary" onClick={() => decide('approved')}>Approve registration</button>}
            {person.approval_status !== 'rejected' && <button className="btn btn-danger" onClick={() => decide('rejected')}>Reject registration</button>}
          </div>
        </Modal>
      )}
    </>
  )
}
