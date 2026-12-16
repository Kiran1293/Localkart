// Data model taken from the ER diagram. Field names match the diagram exactly.
export const PRIMARY_KEYS = {
  customers: 'customer_id',
  shopkeepers: 'shopkeeper_id',
  shops: 'shop_id',
  categories: 'category_id',
  products: 'product_id',
  inventory: 'inventory_id',
  inquiries: 'inquiry_id',
  reservations: 'reservation_id',
  reviews: 'review_id',
  // Not in the ER diagram but needed by the workflow diagram (see README, "Additions to the ER diagram")
  complaints: 'complaint_id',
  faqs: 'faq_id',
  chatLogs: 'log_id',
  searchLogs: 'search_id',
}
/*
ER diagram fields used by the screens:
  CUSTOMER     customer_id, name, email, phone, password, latitude, longitude
  SHOPKEEPER   shopkeeper_id, name, email, phone, password
  SHOP         shop_id, shopkeeper_id, shop_name, address, latitude, longitude, opening_hours
  CATEGORY     category_id, category_name
  PRODUCT      product_id, category_id, product_name, brand, description, image_url
  INVENTORY    inventory_id, shop_id, product_id, price, stock_quantity, last_updated
  INQUIRY      inquiry_id, customer_id, shop_id, product_id, message, status
  RESERVATION  reservation_id, customer_id, inventory_id, quantity, status, reservation_date
  REVIEW       review_id, customer_id, shop_id, rating, comment

Extra fields the screens need (not in the ER diagram):
  SHOPKEEPER.approval_status  admin approves or rejects registrations
  INQUIRY.response            shopkeeper replies to an enquiry
  CUSTOMER.status, SHOPKEEPER.status   admin can suspend an account (optional)
  SHOP.image_url              storefront photo (optional)
*/
