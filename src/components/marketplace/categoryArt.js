// Pictures and icons for categories, matched by category_name (the ER diagram has no icon or image field)
import { Apple, Milk, ShoppingBasket, Sparkles, Plug, NotebookPen } from 'lucide-react'

export const CATEGORY_ART = {
  Groceries: { Icon: ShoppingBasket, tone: 'groceries', image: '/products/rice.svg' },
  'Dairy & Bakery': { Icon: Milk, tone: 'dairy', image: '/products/milk.svg' },
  'Fruits & Vegetables': { Icon: Apple, tone: 'produce', image: '/products/tomato.svg' },
  'Personal Care': { Icon: Sparkles, tone: 'care', image: '/products/shampoo.svg' },
  Electronics: { Icon: Plug, tone: 'electronics', image: '/products/charger.svg' },
  Stationery: { Icon: NotebookPen, tone: 'stationery', image: '/products/notebook.svg' },
}
