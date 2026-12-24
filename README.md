# LocalKart — Full-Stack Hyperlocal Shopping Marketplace

LocalKart combines your **Flask + SQLAlchemy backend** (`app/`) and **React + Vite + Tailwind frontend** (`frontend/`) into one ready-to-run full-stack application backed by a real SQL database (zero-config **SQLite** by default, or **MySQL** via `DATABASE_URL`).

## Features
- **Price Comparison Across Nearby Shops** — Compare exact items (e.g., Amul Gold Milk 1L, Aashirvaad Atta 5kg, India Gate Basmati Rice 1kg) by price, stock, MRP discount, and live Haversine distance.
- **Role-Based Dashboards** — Customer, Shopkeeper, and Admin dashboards with real Flask session authentication and RBAC authorization.
- **Complete Database Persistence** — Original 11 MySQL tables (`users`, `shops`, `categories`, `products`, `cart`, `cart_items`, `addresses`, `orders`, `order_items`, `payments`, `reviews`) preserved intact, plus additive companion tables for shop profiles, product comparison metadata, enquiries, complaints, FAQs, saved bookmarks, and analytics.
- **Rich Pre-Seeded Data** — Automatically seeds on first boot (11 users, 6 categories, 8 shops [6 approved, 2 pending], 27 product listings, 4 enquiries, 2 complaints, 4 FAQs, 5 addresses, 4 orders with payments, 10 reviews, starter cart, and search analytics).
- **Single-Command Run** — Flask serves both the REST API (`/api/*`) and the built React SPA (`frontend/dist/`).

## Demo Accounts
| Role | Email | Password |
| :--- | :--- | :--- |
| Customer | `ananya@localkart.in` | `password123` |
| Shopkeeper | `rajesh@sharmagrocers.in` | `password123` |
| Admin | `admin@localkart.in` | `admin123` |

## Quick Start (Linux / macOS)
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python run.py
```

## Quick Start (Windows PowerShell)
```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
py run.py
```

Open `http://127.0.0.1:5000/` in your browser (health check at `http://127.0.0.1:5000/health`).

## Using MySQL Instead of SQLite
1. Create the database in MySQL Workbench:
   ```sql
   CREATE DATABASE IF NOT EXISTS localkart
     CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Update `.env` (copy from `.env.example`):
   ```env
   DATABASE_URL=mysql+pymysql://root:YOUR_MYSQL_PASSWORD@127.0.0.1:3306/localkart
   SECRET_KEY=replace-with-a-long-random-secret-key
   ```
   *(URL-encode special characters like `@`, `#`, `:`, `/` in your password.)*
3. Run `python run.py` (or `python seed.py` to seed explicitly, or `python seed.py --reset` to wipe & re-seed).

## Frontend Development (Optional Hot Reload)
The pre-built frontend is already in `frontend/dist/`. To develop the React UI live with Vite proxy:
```bash
cd frontend
npm install
npm run dev     # http://localhost:3000 (proxies /api -> http://127.0.0.1:5000)
npm run build   # rebuilds frontend/dist/ served by Flask
```

## Running Tests
```bash
pytest -v
```
