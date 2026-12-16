import { useState } from 'react'
import UserForm from './UserForm.jsx'
import { DataTable, Field, Modal, PageHeader, StatusBadge, Tabs } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

// Accounts are suspended instead of deleted, so their history and foreign keys stay valid
export default function UserManagement() {
  const { data, update } = useMarket()
  const toast = useToast()
  const [type, setType] = useState('customers')
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)
  const idKey = type === 'customers' ? 'customer_id' : 'shopkeeper_id'
  const users = data[type].filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase()))

  const toggle = async (u) => {
    const status = u.status === 'active' ? 'suspended' : 'active'
    if (await update(type, u[idKey], { status })) toast(`${u.name} is now ${status}.`)
  }

  return (
    <>
      <PageHeader title="User management" text="Manage customer and shopkeeper accounts" />
      <Tabs value={type} onChange={setType} tabs={[['customers', 'Customers'], ['shopkeepers', 'Shopkeepers']]} />
      <Field label="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
      <DataTable empty="No users match." columns={['Name', 'Email', 'Phone', 'Status', 'Actions']}
        rows={users.map((u) => ({
          key: u[idKey],
          cells: [u.name, u.email, u.phone, <StatusBadge status={u.status || 'active'} />,
            <div className="actions">
              <button className="btn btn-outline btn-sm" onClick={() => setEditing(u)}>Edit</button>
              <button className={`btn btn-sm ${u.status === 'active' ? 'btn-danger' : 'btn-primary'}`} onClick={() => toggle(u)}>{u.status === 'active' ? 'Suspend' : 'Reactivate'}</button>
            </div>],
        }))} />
      {editing && <Modal title="Edit user" onClose={() => setEditing(null)}><UserForm type={type} id={editing[idKey]} user={editing} onDone={() => setEditing(null)} /></Modal>}
    </>
  )
}
