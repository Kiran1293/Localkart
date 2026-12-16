import { Field } from '../../components/common/UI.jsx'
import { useForm } from '../../utils/useForm.js'
import { rules } from '../../utils/validation.js'
import { useMarket } from '../../context/MarketContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

export default function ComplaintForm({ shopId, onDone }) {
  const { add } = useMarket()
  const { user } = useAuth()
  const toast = useToast()
  const form = useForm({ subject: '', message: '' }, { subject: rules.required('a subject'), message: rules.required('what happened') })
  const send = async (v) => {
    const saved = await add('complaints', {
      ...v, customer_id: user.id, shop_id: shopId, status: 'open', resolution: '',
    })
    if (saved) { toast('Complaint submitted to the admin.'); onDone() }
  }
  return (
    <form onSubmit={form.submit(send)} noValidate>
      <Field label="Subject" {...form.bind('subject')} />
      <Field as="textarea" rows="4" label="What happened?" {...form.bind('message')} />
      <button className="btn btn-primary">Submit complaint</button>
    </form>
  )
}
