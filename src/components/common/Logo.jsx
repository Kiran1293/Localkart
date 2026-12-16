import { Link } from 'react-router-dom'
import { BRAND_NAME } from '../../data/brand.js'
import logo from '../../assets/logo.svg'

export default function Logo({ to = '/' }) {
  return <Link to={to} className="logo"><img src={logo} alt="" width="30" height="30" />{BRAND_NAME}</Link>
}
