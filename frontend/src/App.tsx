import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/authStore'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'

// Admin Pages
import AdminLayout from './layouts/AdminLayout'
import DashboardPage from './pages/admin/DashboardPage'
import PropertiesPage from './pages/admin/PropertiesPage'
import PropertyDetailPage from './pages/admin/PropertyDetailPage'
import KnowledgeBasePage from './pages/admin/KnowledgeBasePage'
import ServicesPage from './pages/admin/ServicesPage'
import IssuesPage from './pages/admin/IssuesPage'
import AnalyticsPage from './pages/admin/AnalyticsPage'

// Client Pages
import GuestChatPage from './pages/guest/GuestChatPage'

function App() {
  const { token } = useAuthStore()

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Guest Routes (accès via QR code) */}
      <Route path="/guest/:uniqueId" element={<GuestChatPage />} />

      {/* Protected Admin Routes */}
      <Route
        path="/admin"
        element={token ? <AdminLayout /> : <Navigate to="/login" />}
      >
        <Route index element={<DashboardPage />} />
        <Route path="properties" element={<PropertiesPage />} />
        <Route path="properties/:id" element={<PropertyDetailPage />} />
        <Route path="properties/:id/knowledge" element={<KnowledgeBasePage />} />
        <Route path="properties/:id/services" element={<ServicesPage />} />
        <Route path="properties/:id/issues" element={<IssuesPage />} />
        <Route path="properties/:id/analytics" element={<AnalyticsPage />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<div>404 - Page non trouvée</div>} />
    </Routes>
  )
}

export default App
