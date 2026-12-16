import { useState } from 'react'
import { StatusBadge } from '../../components/common/UI.jsx'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

export default function InquiryCard({ inquiry: q }) {
  const { find, update } = useMarket()
  const toast = useToast()
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  const send = async (e) => {
    e.preventDefault()
    if (reply.trim().length < 2) return setError('Write a reply before sending.')
    if (await update('inquiries', q.inquiry_id, { response: reply.trim(), status: 'answered' })) toast('Reply sent.')
  }
  return (
    <article className="card list-item">
      <div className="price-row"><strong>{find('customers', q.customer_id)?.name || 'Customer'}</strong><StatusBadge status={q.status} /></div>
      <small className="muted">{find('shops', q.shop_id)?.shop_name} · {find('products', q.product_id)?.product_name || 'General question'}</small>
      <p>{q.message}</p>
      {q.response ? <p className="reply"><strong>Your reply:</strong> {q.response}</p> : (
        <form onSubmit={send} noValidate>
          <label className="field"><span>Your reply</span><textarea rows="2" value={reply} onChange={(e) => { setReply(e.target.value); setError('') }} /></label>
          {error && <p className="field-error" role="alert">{error}</p>}
          <button className="btn btn-primary btn-sm">Send reply</button>
        </form>
      )}
    </article>
  )
}
