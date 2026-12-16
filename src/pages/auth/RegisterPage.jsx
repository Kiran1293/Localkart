import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import AuthShell from './AuthShell.jsx'
import { Field } from '../../components/common/UI.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'
import { USE_MOCK } from '../../services/apiClient.js'

function RegisterForm({ role }) {
  const { register } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()
  const [failure, setFailure] = useState('')
  const form = useForm(
    { name: '', email: '', phone: '', password: '', confirm: '' },
    {
      name: rules.required('your full name'), email: rules.email, phone: rules.phone, password: rules.password,
      confirm: (v, all) => (v && v === all.password ? '' : 'Passwords do not match.'),
    },
  )

  const onRegister = async (values) => {
    try {
      await register(role, values)
      toast(role === 'customer' ? 'Account created.' : 'Registration submitted for admin approval.')
      navigate(role === 'customer' ? '/customer' : '/shopkeeper/shop')
    } catch (e) {
      setFailure(e.response?.data?.message || (e.response || e.request ? 'Registration failed. Check the API connection.' : e.message))
    }
  }

  return (
    <AuthShell image={role === 'customer' ? '/hero.svg' : '/auth-shop.svg'} title={role === 'customer' ? 'Create your account' : 'Register as a shopkeeper'}
      text={role === 'customer' ? 'Reserve products and contact shops near you.' : 'An admin reviews each registration. Add your shop details next.'}>
      <form onSubmit={form.submit(onRegister)} noValidate>
        <Field label="Full name" autoComplete="name" {...form.bind('name')} />
        <Field label="Email" type="email" autoComplete="email" {...form.bind('email')} />
        <Field label="Phone (10 digits)" type="tel" inputMode="numeric" autoComplete="tel-national" {...form.bind('phone')} />
        <Field label="Password" type="password" autoComplete="new-password" {...form.bind('password')} />
        <Field label="Confirm password" type="password" autoComplete="new-password" {...form.bind('confirm')} />
        {USE_MOCK && <p className="small muted">Demo only: use a made-up password. It is stored unprotected in this browser.</p>}
        {failure && <p className="alert alert-error" role="alert">{failure}</p>}
        <button className="btn btn-primary btn-block">Create account</button>
      </form>
      <p className="center">Already registered? <Link className="text-link" to={`/login/${role}`}>Log in</Link></p>
    </AuthShell>
  )
}

export default function RegisterPage() {
  const { role } = useParams()
  if (!['customer', 'shopkeeper'].includes(role)) return <Navigate to="/register/customer" replace />
  return <RegisterForm key={role} role={role} />
}
