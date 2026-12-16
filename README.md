# LocalLoop – Hyperlocal Shopping Marketplace (frontend)

React + Vite frontend. No Node.js backend: Node is only used to run and build the frontend.

## Run it
Requires Node.js 20.19+ or 22.12+.

    cd localloop-frontend
    npm install
    npm run dev          # open http://localhost:5173

    npm run build        # production files in dist/
    npm run preview      # serve the production build

Optional settings: copy `.env.example` to `.env` (Windows: `copy .env.example .env`, macOS/Linux: `cp .env.example .env`),
then restart `npm run dev`. Without `.env`, the app uses sample data.

## Demo accounts (password: demo1234)
| Role | Email |
|---|---|
| Customer | aarav@example.com |
| Shopkeeper (2 shops) | ramesh@example.com |
| Shopkeeper (pending approval) | sneha@example.com |
| Admin | admin@localloop.example |

## What is real and what is simulated
| Feature | In demo mode |
|---|---|
| Navigation, validation, search, filters, sorting | Work in the browser |
| Add / edit / delete, stock, requests, reviews | Saved in this browser (localStorage), so a refresh keeps them. Use **Reset demo data** in the top banner to go back to the original samples |
| Login and role protection | Simulated, not secure. The login lasts until the browser tab closes. Demo passwords are stored unprotected in the browser |
| Device location | Real browser permission and coordinates. Needs localhost or HTTPS |
| Distance and 5 km filter | Real straight-line calculation against sample shop coordinates (not road distance) |
| Map | Schematic placeholder |
| Image upload (product and shop photos) | Kept in the browser only, not sent to a server. Keep images small (1 MB limit each); browser storage is limited |
| Chatbot | Keyword rules, not AI |
| Chart figures | Sample data plus your session activity |
| Call / WhatsApp | Off for placeholder numbers (starting 00000); links work for other numbers |

Sample shops are in Pune. If your device is elsewhere, choose a demo area.

## Presentation flow (click Reset demo data first for a clean start)
1. Customer: search "rice", compare, reserve at Patil Kirana Store.
2. Log out. Shopkeeper (Ramesh): Enquiries > Reservation requests > Accept. Stock goes down.
3. Log out. Admin: Verification > approve a pending shopkeeper; open Reports.

## Images
All pictures are original illustrations (SVG) in `public/`: `hero.svg`, `auth-shop.svg`, `auth-admin.svg`, `products/`, `shops/`.
To use real photos, add them to those folders and change the file names in `src/data/sampleData.js`.

## Folders (inside `src/`)
- `pages/` one file per screen (public, auth, customer, shopkeeper, admin)
- `components/` common, marketplace, dashboard, chatbot
- `layouts/` public and dashboard layouts
- `context/` login, location and shared data
- `services/` all API calls
- `data/` sample data and the data model (`schema.js`)
- `routes/` routes and the route guard
- `styles/`, `utils/`, `assets/`

## Data model (from your ER diagram)
Field names match the ER diagram exactly (see `src/data/schema.js`):

| Table | Fields used |
|---|---|
| CUSTOMER | customer_id, name, email, phone, password, latitude, longitude |
| SHOPKEEPER | shopkeeper_id, name, email, phone, password |
| SHOP | shop_id, shopkeeper_id, shop_name, address, latitude, longitude, opening_hours (text like `09:00-21:00`) |
| CATEGORY | category_id, category_name |
| PRODUCT | product_id, category_id, product_name, brand, description, image_url |
| INVENTORY | inventory_id, shop_id, product_id, price, stock_quantity, last_updated |
| INQUIRY | inquiry_id, customer_id, shop_id, product_id, message, status |
| RESERVATION | reservation_id, customer_id, inventory_id, quantity, status, reservation_date |
| REVIEW | review_id, customer_id, shop_id, rating, comment |

How the diagram shapes the screens:
- The shop's Call and WhatsApp buttons use the **shopkeeper's** phone, because the diagram has no phone on SHOP.
- A customer's saved location is `latitude` and `longitude` on CUSTOMER. There is no address field.
- Pack size is part of `product_name` (for example "Basmati Rice 5 kg").
- Enquiries and reviews have no date in the diagram, so the screens show no date for them.
- Category pictures and icons are matched by `category_name` in the frontend, not stored in the database.

### Additions to the ER diagram (for the backend team to decide)
The workflow diagram needs these, but the ER diagram does not have them:

| Addition | Why |
|---|---|
| `SHOPKEEPER.approval_status` (pending / approved / rejected) | Admin approves or rejects registrations |
| `INQUIRY.response` | Shopkeepers respond to enquiries |
| ADMIN table | Admin login (the workflow lists Admin under Users) |
| COMPLAINT table (complaint_id, customer_id, shop_id, subject, message, status, resolution) | Admin handles complaints and reports on them |
| FAQ table (faq_id, question, answer, keywords) | Admin manages the chatbot knowledge base |
| CHAT_QUERY table (log_id, topic) | Chatbot usage analytics and chat history |
| SEARCH_LOG table (search_id, term) | "Most searched products" report |

Optional extras: `SHOP.image_url` (storefront photo) and `status` (active / suspended) on CUSTOMER and SHOPKEEPER.

Not built: the workflow diagram's arrow "Approve Shop / Products" could also mean admin approval of products. The ER diagram has no product status, so only shopkeeper registrations are approved.

## Product name
The workflow diagram is titled **LocalKart**, while the brief says **LocalLoop**. The name is set in `src/data/brand.js` and the `<title>` in `index.html`.

## Connecting the Python backend
Set `VITE_USE_MOCK=false` and `VITE_API_BASE_URL`. This mode has **not been tested** against a server.

Proposed contract (JSON, field names as in `sampleData.js`, numbers as numbers):

| Method and path | Purpose |
|---|---|
| `POST /auth/login` | body `{role,email,password}`, returns `{token,user:{id,name,email}}` |
| `POST /auth/register` | body `{role,name,email,phone,password}` |
| `GET, POST /<resource>` | list (plain array) and create (returns the new record) |
| `PATCH, DELETE /<resource>/<id>` | update (returns changed fields) and delete |
| `POST /chatbot/message` | body `{message}`, returns `{text,topic,links:[{label,to}]}` |

Resources: customers, shopkeepers, shops, categories, products, inventory, inquiries, reservations, reviews,
complaints, faqs, chat-logs, search-logs.

Django REST Framework: turn off trailing slashes or change the paths in `src/services/dataService.js`,
and return unpaginated lists.

The backend must:
- enable CORS for the frontend address
- hash passwords and never return them
- enforce roles and ownership on every request, and filter private records per user
- set IDs, owner IDs, statuses and timestamps itself rather than trusting the browser
- change stock in one transaction when a reservation is accepted or cancelled
- provide public-safe shop and shopkeeper approval data to visitors (the frontend hides shops whose owner it cannot see as approved)
- check one-review-per-customer, delete rules and image uploads

For larger data, replace the load-everything approach with server-side search, nearby-shop and report endpoints.
Add token persistence once real authentication exists. Hosting `dist/` needs a fallback to `index.html` for all routes.
