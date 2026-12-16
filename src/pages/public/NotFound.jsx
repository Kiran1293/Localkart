import { Link } from 'react-router-dom'
import { EmptyState } from '../../components/common/UI.jsx'

export default function NotFound() {
  return (
    <div className="container section">
      <EmptyState title="Page not found"><Link className="text-link" to="/">Go to the home page</Link></EmptyState>
    </div>
  )
}
