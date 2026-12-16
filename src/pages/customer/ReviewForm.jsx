import { useState } from 'react'
import { Star } from 'lucide-react'
import { useMarket } from '../../context/MarketContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'

// One review per customer per shop; submitting again updates it
export default function ReviewForm({ shopId }) {
  const { data, add, update } = useMarket()
  const { user } = useAuth()
  const toast = useToast()
  const mine = data.reviews.find((r) => r.shop_id === shopId && r.customer_id === user.id)
  const [rating, setRating] = useState(mine?.rating || 0)
  const [comment, setComment] = useState(mine?.comment || '')
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    if (!rating || comment.trim().length < 5) return setError('Choose a star rating and write at least 5 characters.')
    setError('')
    const body = { rating, comment: comment.trim() }
    const saved = mine
      ? await update('reviews', mine.review_id, body)
      : await add('reviews', { ...body, customer_id: user.id, shop_id: shopId })
    if (saved) toast('Review saved.')
  }

  return (
    <form onSubmit={submit} noValidate>
      <h3>{mine ? 'Update your review' : 'Write a review'}</h3>
      <div className="stars" role="group" aria-label="Your rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} star`} aria-pressed={rating === n}>
            <Star fill={n <= rating ? 'currentColor' : 'none'} />
          </button>
        ))}
      </div>
      <label className="field"><span>Your review</span><textarea rows="3" maxLength="500" value={comment} onChange={(e) => setComment(e.target.value)} /></label>
      {error && <p className="field-error" role="alert">{error}</p>}
      <button className="btn btn-primary">{mine ? 'Update review' : 'Post review'}</button>
    </form>
  )
}
