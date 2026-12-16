// Used for visitors and customers
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../components/common/Logo.jsx'
import DemoBanner from '../components/common/DemoBanner.jsx'
import Chatbot from '../components/chatbot/Chatbot.jsx'
import Footer from './Footer.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function PublicLayout() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])

  const isCustomer = user?.role === 'customer'
  const links = [
    [isCustomer ? '/customer' : '/', 'Home'], ['/search', 'Products'], ['/shops', 'Nearby shops'],
    ...(isCustomer ? [['/customer/requests', 'My requests'], ['/customer/profile', 'Profile']] : []),
  ]

  return (
    <>
      <DemoBanner />
      <header className="navbar">
        <div className="container nav-inner">
          <Logo to={isCustomer ? '/customer' : '/'} />
          <button className="icon-btn nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? 'nav-menu open' : 'nav-menu'}>
            {links.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
            <span className="nav-spacer" />
            {!user && (<><Link className="btn btn-outline btn-sm" to="/login/customer">Log in</Link><Link className="btn btn-accent btn-sm" to="/register/customer">Sign up</Link></>)}
            {user && !isCustomer && <Link className="btn btn-primary btn-sm" to={`/${user.role}`}>My dashboard</Link>}
            {user && <button className="btn btn-outline btn-sm" onClick={() => { navigate('/'); logout() }}>Log out</button>}
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <Footer />
      <Chatbot />
    </>
  )
}
