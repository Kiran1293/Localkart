import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute.jsx'
import PublicLayout from '../layouts/PublicLayout.jsx'
import LandingPage from '../pages/public/LandingPage.jsx'
import NotFound from '../pages/public/NotFound.jsx'
import LoginPage from '../pages/auth/LoginPage.jsx'
import RegisterPage from '../pages/auth/RegisterPage.jsx'
import CustomerHome from '../pages/customer/CustomerHome.jsx'
import SearchResults from '../pages/customer/SearchResults.jsx'
import NearbyShops from '../pages/customer/NearbyShops.jsx'
import ProductComparison from '../pages/customer/ProductComparison.jsx'
import ShopDetails from '../pages/customer/ShopDetails.jsx'
import RequestsPage from '../pages/customer/RequestsPage.jsx'
import ProfilePage from '../pages/customer/ProfilePage.jsx'

// Dashboards (and the chart library) load only when needed
const ShopkeeperLayout = lazy(() => import('../layouts/ShopkeeperLayout.jsx'))
const ShopkeeperDashboard = lazy(() => import('../pages/shopkeeper/ShopkeeperDashboard.jsx'))
const ShopManagement = lazy(() => import('../pages/shopkeeper/ShopManagement.jsx'))
const ProductManagement = lazy(() => import('../pages/shopkeeper/ProductManagement.jsx'))
const InventoryManagement = lazy(() => import('../pages/shopkeeper/InventoryManagement.jsx'))
const EnquiriesPage = lazy(() => import('../pages/shopkeeper/EnquiriesPage.jsx'))
const AdminLayout = lazy(() => import('../layouts/AdminLayout.jsx'))
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard.jsx'))
const Verification = lazy(() => import('../pages/admin/Verification.jsx'))
const UserManagement = lazy(() => import('../pages/admin/UserManagement.jsx'))
const CatalogueManagement = lazy(() => import('../pages/admin/CatalogueManagement.jsx'))
const ShopMonitoring = lazy(() => import('../pages/admin/ShopMonitoring.jsx'))
const SupportManagement = lazy(() => import('../pages/admin/SupportManagement.jsx'))
const ChatbotFaqs = lazy(() => import('../pages/admin/ChatbotFaqs.jsx'))
const Reports = lazy(() => import('../pages/admin/Reports.jsx'))

export default function AppRoutes() {
  return (
    <Suspense fallback={<p className="loading">Loading…</p>}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="login/:role" element={<LoginPage />} />
          <Route path="register/:role" element={<RegisterPage />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="shops" element={<NearbyShops />} />
          <Route path="shops/:shopId" element={<ShopDetails />} />
          <Route path="products/:productId" element={<ProductComparison />} />
          <Route path="customer" element={<ProtectedRoute role="customer" />}>
            <Route index element={<CustomerHome />} />
            <Route path="requests" element={<RequestsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="shopkeeper" element={<ProtectedRoute role="shopkeeper" />}>
          <Route element={<ShopkeeperLayout />}>
            <Route index element={<ShopkeeperDashboard />} />
            <Route path="shop" element={<ShopManagement />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="inventory" element={<InventoryManagement />} />
            <Route path="enquiries" element={<EnquiriesPage />} />
          </Route>
        </Route>

        <Route path="admin" element={<ProtectedRoute role="admin" />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="verification" element={<Verification />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="catalogue" element={<CatalogueManagement />} />
            <Route path="shops" element={<ShopMonitoring />} />
            <Route path="support" element={<SupportManagement />} />
            <Route path="chatbot" element={<ChatbotFaqs />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  )
}
