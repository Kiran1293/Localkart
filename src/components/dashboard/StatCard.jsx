import { Link } from 'react-router-dom'

export default function StatCard({ icon: Icon, label, value, to, tone = 'green' }) {
  const content = (
    <>
      <span className={`stat-icon stat-${tone}`}><Icon size={22} /></span>
      <span><span className="stat-value">{value}</span><span className="muted small">{label}</span></span>
    </>
  )
  return to ? <Link to={to} className="card stat-card">{content}</Link> : <div className="card stat-card">{content}</div>
}
