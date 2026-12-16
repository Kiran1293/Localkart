import { Link } from 'react-router-dom'
import { Phone, MessageCircle, Send } from 'lucide-react'
import { useMarket } from '../../context/MarketContext.jsx'
import { useToast } from '../../context/ToastContext.jsx'
import { isDemoPhone } from '../../utils/helpers.js'

// The ER diagram stores the phone number on the shopkeeper, so calls go to the shop's owner
export default function ContactButtons({ shop, productId }) {
  const toast = useToast()
  const { find } = useMarket()
  const digits = String(find('shopkeepers', shop.shopkeeper_id)?.phone || '').replace(/\D/g, '').slice(-10)
  const guard = (e) => {
    if (!digits || isDemoPhone(digits)) {
      e.preventDefault()
      toast(digits ? 'This is a placeholder number, so calls and WhatsApp are off for sample shops.' : 'No phone number is available for this shop.')
    }
  }
  const query = `?shop=${shop.shop_id}${productId ? `&product=${productId}` : ''}&type=enquiry`
  return (
    <div className="actions">
      <a className="btn btn-outline btn-sm" href={`tel:+91${digits}`} onClick={guard}><Phone size={15} /> Call</a>
      <a className="btn btn-outline btn-sm" href={`https://wa.me/91${digits}`} onClick={guard} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>
      <Link className="btn btn-outline btn-sm" to={`/customer/requests${query}`}><Send size={15} /> Enquire</Link>
    </div>
  )
}
