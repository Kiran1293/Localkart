import { Field } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'

export default function UserForm({ type, id, user, onDone }) {
  const { update } = useMarket()
  const toast = useToast()
  const form = useForm({ name: user.name, phone: user.phone }, { name: rules.required('a name'), phone: rules.phone })
  const save = async (v) => { if (await update(type, id, v)) { toast('User updated.'); onDone() } }
  return (
    <form onSubmit={form.submit(save)} noValidate>
      <Field label="Name" {...form.bind('name')} />
      <Field label="Phone" {...form.bind('phone')} />
      <button className="btn btn-primary">Save changes</button>
    </form>
  )
}
