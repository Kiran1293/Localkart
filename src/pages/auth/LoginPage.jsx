import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import AuthShell from './AuthShell.jsx'
import { Field } from '../../components/common/UI.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'
import { USE_MOCK } from '../../services/apiClient.js'
import { DEMO_PASSWORD } from '../../data/sampleData.js'
import { DEMO_ADMIN } from '../../services/authService.js'

const ROLES = { customer: 'Customer', shopkeeper: 'Shopkeeper', admin: 'Admin' }
const ART = { customer: '/hero.svg', shopkeeper: '/auth-shop.svg', admin: '/auth-admin.svg' }
const DEMO_EMAIL = { customer: 'aarav@example.com', shopkeeper: 'ramesh@example.com', admin: DEMO_ADMIN.email }

function LoginForm({ role }) {
  const { login } = useAuth()
  const navigate = useNavigate()
  const from = useLocation().state?.from
  const [failure, setFailure] = useState('')
  const form = useForm({ email: '', password: '' }, { email: rules.email, password: rules.required('your password') })

  const onLogin = async ({ email, password }) => {
    try {
      await login(role, email, password)
      navigate(from || `/${role}`, { replace: true })
    } catch (e) {
      setFailure(e.response?.data?.message || (e.response || e.request ? 'Login failed. Check the API connection.' : e.message))
    }
  }

  return (
    <AuthShell title={`${ROLES[role]} login`} text="Enter your account details to continue." image={ART[role]}>
      <nav className="tabs" aria-label="Account type">
        {Object.entries(ROLES).map(([key, label]) => (
          <Link key={key} to={`/login/${key}`} className={key === role ? 'tab active' : 'tab'}>{label}</Link>
        ))}
      </nav>
      <form onSubmit={form.submit(onLogin)} noValidate>
        <Field label="Email" type="email" autoComplete="email" {...form.bind('email')} />
        <Field label="Password" type="password" autoComplete="current-password" {...form.bind('password')} />
        {failure && <p className="alert alert-error" role="alert">{failure}</p>}
        <button className="btn btn-primary btn-block">Log in</button>
      </form>
      {USE_MOCK && (
        <button className="btn btn-outline btn-block" onClick={() => { form.setValues({ email: DEMO_EMAIL[role], password: DEMO_PASSWORD }); form.setErrors({}); setFailure('') }}>
          Fill in demo {ROLES[role].toLowerCase()} details
        </button>
      )}
      {role !== 'admin' && <p className="center">New here? <Link className="text-link" to={`/register/${role}`}>Create a {role} account</Link></p>}
    </AuthShell>
  )
}

export default function LoginPage() {
  const { role } = useParams()
  if (!ROLES[role]) return <Navigate to="/login/customer" replace />
  return <LoginForm key={role} role={role} />
}
