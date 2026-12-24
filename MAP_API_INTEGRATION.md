# LocalKart — Map, Integration & API Reference

## 1. What Was in the Uploaded `Localkart-main_(1).zip`
- **Location / Geolocation**: `src/utils/location.js` (Haversine distance calculation, preset neighborhoods, browser `navigator.geolocation`) and `src/components/LocationModal.jsx` (GPS detect + discovery radius slider 2–10 km).
- **Note**: The original archive did **not** contain a visual map component, a `server.js` backend, or live Gemini API calls (only `metadata.json` and `.env.example` placeholders).

## 2. Added & Upgraded Map, Integration & API Layer
### Map / Geolocation (`map/`)
- `frontend/src/components/ShopMap.jsx` — Interactive **Leaflet + OpenStreetMap** map (no API key required) with user GPS pin, adjustable radius circle, clickable approved shop markers, popups, and **Google Maps Directions** links.
- `frontend/src/components/LocationModal.jsx` — GPS detection modal with 2–10 km radius slider and preset neighborhoods.
- `frontend/src/utils/location.js` — `calculateDistanceKm()` (Haversine formula), `PRESET_LOCATIONS`, and `detectCurrentPosition()`.

### API Integration (`integration/`)
- `frontend/src/utils/api.js` — Unified `fetch` client (`credentials: 'include'`) with `apiRequest`, `fetchNearbyShops`, `fetchProductComparison`, `sendChatMessage`, and `getGoogleMapsDirectionsUrl`.
- `frontend/src/context/AuthContext.jsx` — React context hydrated from `GET /api/bootstrap` with session auth and live DB mutations.
- `frontend/src/components/Chatbot.jsx` — Calls `POST /api/chat` (server-side Gemini AI when `GEMINI_API_KEY` is set, with automatic live SQL + FAQ fallback).
- `frontend/vite.config.ts` — Dev proxy forwarding `/api`, `/static`, and `/health` to Flask (`http://127.0.0.1:5000`).

### Flask Backend API (`api/`)
- `app/__init__.py` — App factory with SQLite default / MySQL support, CORS headers (`FRONTEND_ORIGIN`), health check, and auto-seeding.
- `app/routes.py` — Full REST API including:
  - `GET /api/shops/nearby?lat=12.9719&lng=77.6412&radius_km=5` — Haversine-filtered approved shops sorted by distance + `directionsUrl`
  - `GET /api/compare/<group_key>?lat=...&lng=...&radius_km=10` — Multi-shop price & stock comparison sorted by availability, price, and distance
  - `POST /api/chat` — Live inventory/FAQ assistant with optional `GEMINI_API_KEY` integration
  - `GET /api/bootstrap`, `/api/register`, `/api/login`, `/api/logout`, `/api/me`, `/api/profile`
  - Full CRUD for `/api/shops`, `/api/products`, `/api/categories`, `/api/cart`, `/api/addresses`, `/api/orders`, `/api/products/<id>/reviews`, `/api/enquiries`, `/api/complaints`, `/api/faqs`, `/api/admin/users`, and `/api/analytics`.
- `app/auth.py` — Flask session & role decorators (`login_required`, `role_required`).
- `app/models.py` — All 11 original MySQL-compatible tables plus companion tables for profiles, comparison metadata, enquiries, complaints, FAQs, bookmarks, and analytics.
- `app/extensions.py` — SQLAlchemy instance.
