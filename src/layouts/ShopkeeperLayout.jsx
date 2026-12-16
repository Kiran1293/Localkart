import { LayoutDashboard, Store, Package, Boxes, MessagesSquare } from 'lucide-react'
import DashboardLayout from './DashboardLayout.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useMarket } from '../context/MarketContext.jsx'

const LINKS = [
  ['/shopkeeper', 'Dashboard', LayoutDashboard], ['/shopkeeper/shop', 'My shops', Store],
  ['/shopkeeper/products', 'Products', Package], ['/shopkeeper/inventory', 'Inventory', Boxes],
  ['/shopkeeper/enquiries', 'Enquiries', MessagesSquare],
]

export default function ShopkeeperLayout() {
  const { user } = useAuth()
  const status = useMarket().find('shopkeepers', user.id)?.approval_status
  const notice = status && status !== 'approved' && (
    <p className="alert alert-warn">
      {status === 'pending'
        ? 'Your registration is waiting for admin approval. You can add shop details now; customers will see them after approval.'
        : 'Your registration was rejected. Your shops are hidden from customers. Contact the administrator.'}
    </p>
  )
  return <DashboardLayout title="Shopkeeper" links={LINKS} notice={notice} />
}
