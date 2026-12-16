import { Link } from 'react-router-dom'
import { BRAND_NAME, TAGLINE } from '../data/brand.js'
import Logo from '../components/common/Logo.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Logo /><p>{TAGLINE}</p></div>
        <div><h3>Shop</h3><Link to="/search">Products</Link><Link to="/shops">Nearby shops</Link><Link to="/register/customer">Create account</Link></div>
        <div><h3>For shops</h3><Link to="/register/shopkeeper">Register your shop</Link><Link to="/login/shopkeeper">Shopkeeper login</Link></div>
        <div><h3>Platform</h3><Link to="/login/admin">Admin login</Link></div>
      </div>
      <p className="container footer-note">{BRAND_NAME} college project, 2026. All shops and products shown are fictional samples.</p>
    </footer>
  )
}
