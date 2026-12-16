import { LayoutDashboard, BadgeCheck, Users, Tags, MessagesSquare, Bot, ChartColumn, Store } from 'lucide-react'
import DashboardLayout from './DashboardLayout.jsx'

const LINKS = [
  ['/admin', 'Dashboard', LayoutDashboard], ['/admin/verification', 'Verification', BadgeCheck],
  ['/admin/users', 'Users', Users], ['/admin/catalogue', 'Catalogue', Tags],
  ['/admin/shops', 'Shops & inventory', Store], ['/admin/support', 'Enquiries & complaints', MessagesSquare],
  ['/admin/chatbot', 'Chatbot FAQs', Bot], ['/admin/reports', 'Reports', ChartColumn],
]

export default function AdminLayout() {
  return <DashboardLayout title="Administrator" links={LINKS} />
}
