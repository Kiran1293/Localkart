import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'
import Logo from '../components/common/Logo.jsx'
import DemoBanner from '../components/common/DemoBanner.jsx'
import { useAuth } from '../context/AuthContext.jsx'

// links: [path, label, Icon]
export default function DashboardLayout({ title, links, notice }) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <DemoBanner />
      <div className="dashboard">
        <aside className={open ? 'sidebar open' : 'sidebar'}>
          <div className="sidebar-head">
            <Logo />
            <button className="icon-btn nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
          <div className="sidebar-body">
            <p className="sidebar-user"><strong>{user.name}</strong><small>{title}</small></p>
            <nav>
              {links.map(([to, label, Icon]) => <NavLink key={to} to={to} end><Icon size={18} /> {label}</NavLink>)}
            </nav>
            <button className="logout" onClick={() => { navigate('/'); logout() }}><LogOut size={18} /> Log out</button>
          </div>
        </aside>
        <main className="dashboard-main">
          {notice}
          <Outlet />
        </main>
      </div>
    </>
  )
}
