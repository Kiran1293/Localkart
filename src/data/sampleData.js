// Fictional sample data. Phone numbers starting 00000 are placeholders and cannot be dialled.
// Field names follow the ER diagram (see schema.js).
import { BRAND_NAME } from './brand.js'

export const DEMO_PASSWORD = 'demo1234'

const customers = [
  { customer_id: 1, name: 'Aarav Kulkarni', email: 'aarav@example.com', phone: '0000010001', latitude: 18.5074, longitude: 73.8077 },
  { customer_id: 2, name: 'Meera Joshi', email: 'meera@example.com', phone: '0000010002', latitude: 18.4898, longitude: 73.8187 },
  { customer_id: 3, name: 'Sahil Shaikh', email: 'sahil@example.com', phone: '0000010003', latitude: 18.5158, longitude: 73.8402 },
].map((c) => ({ ...c, password: DEMO_PASSWORD, status: 'active' }))

const shopkeepers = [
  { shopkeeper_id: 1, name: 'Ramesh Patil', email: 'ramesh@example.com', phone: '0000020001', approval_status: 'approved' },
  { shopkeeper_id: 2, name: 'Farida Khan', email: 'farida@example.com', phone: '0000020002', approval_status: 'approved' },
  { shopkeeper_id: 3, name: 'Vikram Deshpande', email: 'vikram@example.com', phone: '0000020003', approval_status: 'approved' },
  { shopkeeper_id: 4, name: 'Sneha Pawar', email: 'sneha@example.com', phone: '0000020004', approval_status: 'pending' },
  { shopkeeper_id: 5, name: 'Imran Sayyed', email: 'imran@example.com', phone: '0000020005', approval_status: 'pending' },
].map((s) => ({ ...s, password: DEMO_PASSWORD, status: 'active' }))

const shop = (shop_id, shopkeeper_id, shop_name, address, latitude, longitude, opening_hours) => ({
  shop_id, shopkeeper_id, shop_name, address, latitude, longitude, opening_hours,
  image_url: `/shops/shop-${shop_id}.svg`,
})

const shops = [
  shop(1, 1, 'Patil Kirana Store', 'Paud Road, Kothrud, Pune', 18.5081, 73.8112, '07:00-22:00'),
  shop(2, 1, 'Patil Daily Fresh', 'Mayur Colony, Kothrud, Pune', 18.5035, 73.8188, '06:00-21:00'),
  shop(3, 2, 'Khan Electronics & Mobiles', 'Karve Road, Pune', 18.5012, 73.8245, '10:00-21:30'),
  shop(4, 3, 'Deshpande Super Bazaar', 'Karve Nagar, Pune', 18.4902, 73.8203, '08:00-23:00'),
  shop(5, 3, 'Deccan Book & Stationery', 'Deccan Gymkhana, Pune', 18.5167, 73.8414, '09:30-20:30'),
  shop(6, 4, 'Pawar Wellness Corner', 'Bavdhan, Pune', 18.5158, 73.7822, '08:00-22:00'),
]

const categories = ['Groceries', 'Dairy & Bakery', 'Fruits & Vegetables', 'Personal Care', 'Electronics', 'Stationery']
  .map((category_name, i) => ({ category_id: i + 1, category_name }))

// Original illustrations in public/products/. A product without image_url shows a category icon.
const PRODUCT_IMAGES = { 1: 'rice', 2: 'atta', 3: 'oil', 4: 'milk', 5: 'bread', 6: 'banana', 7: 'tomato', 8: 'shampoo', 9: 'soap', 10: 'charger', 11: 'bulb', 12: 'notebook', 13: 'pens' }

const products = [
  [1, 1, 'Basmati Rice 5 kg', 'Valley Gold', 'Long-grain aromatic basmati rice in a 5 kg pack.'],
  [2, 1, 'Whole Wheat Atta 5 kg', 'Farm Fresh', 'Stone-ground whole wheat flour, 5 kg pack.'],
  [3, 1, 'Sunflower Oil 1 L', 'SunDrop Farms', 'Refined sunflower cooking oil, 1 litre bottle.'],
  [4, 2, 'Toned Milk 1 L', 'Morning Dairy', 'Pasteurised toned milk, 1 litre carton.'],
  [5, 2, 'Brown Bread 400 g', 'Oven Story', 'Whole wheat sandwich loaf, 400 g.'],
  [6, 3, 'Bananas 1 dozen', 'Local Farm', 'Ripe yellow bananas, one dozen.'],
  [7, 3, 'Tomatoes 1 kg', 'Local Farm', 'Fresh red tomatoes, 1 kg.'],
  [8, 4, 'Herbal Shampoo 340 ml', 'Leafline', 'Mild herbal shampoo, 340 ml bottle.'],
  [9, 4, 'Bath Soap Pack 4 x 100 g', 'PureNest', 'Pack of four 100 g bath soaps.'],
  [10, 5, 'USB-C Charger 20 W', 'VoltEdge', '20 W fast wall charger with a USB-C port.'],
  [11, 5, 'LED Bulb 9 W', 'BrightLite', '9 W energy-saving LED bulb.'],
  [12, 6, 'Ruled Notebook Pack of 6', 'PaperTrail', 'Six ruled notebooks, 180 pages each.'],
  [13, 6, 'Gel Pens Pack of 10', 'InkWell', 'Ten smooth gel pens in assorted colours.'],
].map(([product_id, category_id, product_name, brand, description]) => ({
  product_id, category_id, product_name, brand, description, image_url: `/products/${PRODUCT_IMAGES[product_id]}.svg`,
}))

// [shop_id, product_id, price, stock_quantity]
const inventory = [
  [1, 1, 549, 24], [1, 2, 265, 18], [1, 3, 142, 4], [1, 4, 66, 30], [1, 9, 128, 0],
  [2, 4, 64, 12], [2, 5, 48, 3], [2, 6, 60, 20], [2, 7, 38, 25],
  [3, 10, 699, 9], [3, 11, 99, 40],
  [4, 1, 529, 10], [4, 2, 279, 0], [4, 3, 136, 22], [4, 5, 52, 15], [4, 8, 245, 11], [4, 9, 119, 26], [4, 11, 110, 5], [4, 12, 240, 14],
  [5, 12, 216, 35], [5, 13, 90, 2],
  [6, 8, 229, 8], [6, 9, 125, 12],
].map(([shop_id, product_id, price, stock_quantity], i) => ({
  inventory_id: i + 1, shop_id, product_id, price, stock_quantity, last_updated: '2026-11-25T18:00:00',
}))

const inquiries = [
  { inquiry_id: 1, customer_id: 1, shop_id: 1, product_id: 1, message: 'Is the 5 kg rice pack available this evening?', status: 'open', response: '' },
  { inquiry_id: 2, customer_id: 2, shop_id: 4, product_id: 2, message: 'When will wheat atta be back in stock?', status: 'answered', response: 'We expect new stock in two days.' },
  { inquiry_id: 3, customer_id: 3, shop_id: 3, product_id: 10, message: 'Does this charger come with a cable?', status: 'open', response: '' },
]

const reservations = [
  { reservation_id: 1, customer_id: 1, inventory_id: 1, quantity: 2, status: 'pending', reservation_date: '2026-11-26T08:30:00' },
  { reservation_id: 2, customer_id: 1, inventory_id: 20, quantity: 1, status: 'completed', reservation_date: '2026-11-20T15:00:00' },
  { reservation_id: 3, customer_id: 2, inventory_id: 6, quantity: 2, status: 'accepted', reservation_date: '2026-11-25T07:45:00' },
]

const reviews = [
  { review_id: 1, customer_id: 1, shop_id: 5, rating: 5, comment: 'Good notebook range and quick billing.' },
  { review_id: 2, customer_id: 2, shop_id: 1, rating: 4, comment: 'Fair prices. It gets busy in the evening.' },
  { review_id: 3, customer_id: 3, shop_id: 1, rating: 5, comment: 'Helpful owner who keeps items aside.' },
  { review_id: 4, customer_id: 2, shop_id: 4, rating: 4, comment: 'Wide choice under one roof.' },
  { review_id: 5, customer_id: 3, shop_id: 3, rating: 3, comment: 'Good products, short wait at the counter.' },
]

const complaints = [
  { complaint_id: 1, customer_id: 2, shop_id: 4, subject: 'Price mismatch', message: 'The shelf price was higher than the listed price.', status: 'open', resolution: '' },
  { complaint_id: 2, customer_id: 3, shop_id: 3, subject: 'No reply to call', message: 'I could not reach the shop during opening hours.', status: 'resolved', resolution: 'Shop confirmed its contact number.' },
]

const faqs = [
  { faq_id: 1, question: 'How do I register?', answer: 'Choose Sign up, enter your name, email, phone and a password. Shopkeepers are approved by an admin before their shop appears.', keywords: 'register,registration,signup,account,login' },
  { faq_id: 2, question: 'How do I reserve a product?', answer: 'Open a product or shop, choose Reserve, pick a quantity and submit. The shopkeeper then accepts or rejects the request.', keywords: 'reserve,reservation,book,hold' },
  { faq_id: 3, question: 'How do I check my order?', answer: `Orders on ${BRAND_NAME} are reservations. Open My requests to see the status of each one.`, keywords: 'order,orders,status,track' },
  { faq_id: 4, question: 'How do I send an enquiry?', answer: 'Open a shop page and choose Enquire. Replies appear under My requests.', keywords: 'enquiry,inquiry,ask,question,contact' },
  { faq_id: 5, question: 'How do I report a problem with a shop?', answer: 'Open the shop page and choose Report a problem. An admin will review it.', keywords: 'complaint,complain,problem,report,issue' },
  { faq_id: 6, question: 'How far away are the shops?', answer: `${BRAND_NAME} shows shops within 5 km of your selected location.`, keywords: 'distance,radius,far,km' },
  { faq_id: 7, question: 'Can I pay online?', answer: 'This version has no online payment. Arrange payment with the shop.', keywords: 'pay,payment,online,upi' },
]

const chatLogs = [
  ['availability', 18], ['nearby', 12], ['reservation', 9], ['enquiry', 6], ['faq', 7], ['unknown', 4],
].flatMap(([topic, n]) => Array.from({ length: n }, () => topic))
  .map((topic, i) => ({ log_id: i + 1, topic }))

const searchLogs = [
  ['rice', 6], ['milk', 5], ['charger', 4], ['bread', 3], ['notebook', 3], ['shampoo', 2],
].flatMap(([term, n]) => Array.from({ length: n }, () => term))
  .map((term, i) => ({ search_id: i + 1, term }))

export const sampleData = {
  customers, shopkeepers, shops, categories, products, inventory,
  inquiries, reservations, reviews, complaints, faqs, chatLogs, searchLogs,
}

export const AREAS = [
  { label: 'Kothrud, Pune', latitude: 18.5074, longitude: 73.8077 },
  { label: 'Karve Nagar, Pune', latitude: 18.4898, longitude: 73.8187 },
  { label: 'Deccan Gymkhana, Pune', latitude: 18.5158, longitude: 73.8402 },
  { label: 'Hinjawadi, Pune', latitude: 18.5913, longitude: 73.7389 },
]
export const RADIUS_KM = 5
export const LOW_STOCK = 5
