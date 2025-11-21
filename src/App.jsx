import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/auth/ProtectedRoute'
import MainLayout from './components/layout/MainLayout'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/dashboard/Dashboard'
import MembershipList from './pages/memberships/MembershipList'
import MembershipPlans from './pages/memberships/MembershipPlans'
import MembershipTiers from './pages/memberships/MembershipTiers'
import ClassSchedule from './pages/classes/ClassSchedule'
import PTSchedule from './pages/pt/PTSchedule'
import CheckIn from './pages/checkin/CheckIn'
import Reports from './pages/reports/Reports'
import MyBookings from './pages/bookings/MyBookings'
import Products from './pages/products/Products'

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Membership Management */}
          <Route path="/memberships" element={<MembershipList />} />
          <Route path="/memberships/plans" element={<MembershipPlans />} />
          <Route path="/memberships/tiers" element={<MembershipTiers />} />
          
          {/* Classes & PT */}
          <Route path="/classes" element={<ClassSchedule />} />
          <Route path="/pt" element={<PTSchedule />} />
          <Route path="/bookings" element={<MyBookings />} />
          
          {/* Check-in */}
          <Route path="/checkin" element={<CheckIn />} />
          
          {/* Products */}
          <Route path="/products" element={<Products />} />
          
          {/* Reports */}
          <Route path="/reports" element={<Reports />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
