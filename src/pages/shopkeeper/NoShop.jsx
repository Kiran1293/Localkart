import { Link } from 'react-router-dom'
import { EmptyState } from '../../components/common/UI.jsx'

export default function NoShop() {
  return <EmptyState title="Add your shop first"><Link className="text-link" to="/shopkeeper/shop">Add shop details</Link></EmptyState>
}
