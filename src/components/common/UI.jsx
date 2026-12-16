// Small shared building blocks
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Star, X, Inbox } from 'lucide-react'

export function Field({ label, error, as = 'input', children, ...props }) {
  const Tag = as
  return (
    <label className="field">
      <span>{label}</span>
      <Tag {...props} aria-invalid={Boolean(error)}>{children}</Tag>
      {error && <small className="field-error" role="alert">{error}</small>}
    </label>
  )
}

export const Badge = ({ tone = 'gray', children }) => <span className={`badge badge-${tone}`}>{children}</span>

const TONES = {
  approved: 'green', accepted: 'green', answered: 'green', completed: 'green', active: 'green', resolved: 'green',
  pending: 'orange', open: 'orange', rejected: 'red', suspended: 'red', cancelled: 'gray',
}
export const StatusBadge = ({ status }) => (
  <Badge tone={TONES[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
)

export function Rating({ value, count }) {
  if (count === 0) return <span className="rating muted">No reviews yet</span>
  return (
    <span className="rating">
      <Star size={15} fill="currentColor" aria-hidden="true" /> {value.toFixed(1)}
      {count !== undefined && <span className="muted"> ({count})</span>}
    </span>
  )
}

export function EmptyState({ title, children }) {
  return (
    <div className="empty">
      <Inbox size={30} aria-hidden="true" />
      <h3>{title}</h3>
      <div className="muted">{children}</div>
    </div>
  )
}

export function Modal({ title, onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
  }, [])
  return (
    <dialog ref={ref} className="modal" onCancel={(e) => { e.preventDefault(); onClose() }}>
      <div className="modal-head">
        <h2>{title}</h2>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
      </div>
      {children}
    </dialog>
  )
}

export const PageHeader = ({ title, text, children }) => (
  <header className="page-header">
    <div>
      <h1>{title}</h1>
      {text && <p className="muted">{text}</p>}
    </div>
    {children && <div className="actions">{children}</div>}
  </header>
)

export const SectionHead = ({ title, to, linkText }) => (
  <div className="section-head">
    <h2>{title}</h2>
    {to && <Link to={to} className="text-link">{linkText}</Link>}
  </div>
)

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs">
      {tabs.map(([key, label]) => (
        <button key={key} className={value === key ? 'tab active' : 'tab'} aria-pressed={value === key} onClick={() => onChange(key)}>
          {label}
        </button>
      ))}
    </div>
  )
}

export function DataTable({ columns, rows, empty = 'Nothing to show.' }) {
  if (!rows.length) return <EmptyState title={empty} />
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              {row.cells.map((cell, i) => <td key={i} data-label={columns[i]}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
