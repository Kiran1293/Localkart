// Table with add, edit and delete, shared by categories, products and FAQs
import { useState } from 'react'
import { Plus } from 'lucide-react'
import RecordForm from './RecordForm.jsx'
import { DataTable, Modal } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { PRIMARY_KEYS } from '../../data/schema.js'

export default function CrudTable({ collection, noun, fields, columns, toCells, blockDelete, prepare = (v) => v }) {
  const { data, add, update, remove } = useMarket()
  const toast = useToast()
  const [editing, setEditing] = useState(null)
  const key = PRIMARY_KEYS[collection]

  const save = async (values) => {
    const body = prepare(values)
    const ok = editing === 'new' ? await add(collection, body) : await update(collection, editing[key], body)
    if (ok) { toast(`Saved ${noun}.`); setEditing(null) }
  }
  const destroy = async (record) => {
    const reason = blockDelete?.(record)
    if (reason) return toast(reason)
    if (window.confirm(`Delete this ${noun}?`) && (await remove(collection, record[key]))) toast(`Deleted ${noun}.`)
  }

  return (
    <>
      <button className="btn btn-accent add-btn" onClick={() => setEditing('new')}><Plus size={17} /> Add {noun}</button>
      <DataTable empty={`No ${noun} records yet.`} columns={[...columns, 'Actions']}
        rows={data[collection].map((r) => ({
          key: r[key],
          cells: [...toCells(r),
            <div className="actions">
              <button className="btn btn-outline btn-sm" onClick={() => setEditing(r)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => destroy(r)}>Delete</button>
            </div>],
        }))} />
      {editing && (
        <Modal title={`${editing === 'new' ? 'Add' : 'Edit'} ${noun}`} onClose={() => setEditing(null)}>
          <RecordForm fields={fields} record={editing === 'new' ? null : editing} onSave={save} />
        </Modal>
      )}
    </>
  )
}
