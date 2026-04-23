import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import { LangProvider } from './context/LangContext'

// Public pages
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Notices from './pages/Notices'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Schemes from './pages/Schemes'
import Staff from './pages/Staff'
import TrackService from './pages/TrackService'
import TaxCheck from './pages/TaxCheck'

// Auth pages
import Login from './pages/Login'
import Register from './pages/Register'

// Citizen pages
import CitizenDashboard from './pages/citizen/Dashboard'
import SubmitComplaint from './pages/citizen/SubmitComplaint'
import ApplyCertificate from './pages/citizen/ApplyCertificate'
import MyComplaints from './pages/citizen/MyComplaints'
import MyCertificates from './pages/citizen/MyCertificates'

// Admin pages
import AdminLayout from './components/AdminLayout'
import AdminDashboard from './pages/admin/Dashboard'
import AdminComplaints from './pages/admin/Complaints'
import AdminCertificates from './pages/admin/Certificates'
import AdminNotices from './pages/admin/Notices'
import AdminStaff from './pages/admin/Staff'
import AdminUsers from './pages/admin/Users'
import AdminTax from './pages/admin/Tax'
import AdminGallery from './pages/admin/Gallery'

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-saffron-500 border-t-transparent" /></div>
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LangProvider>
          <Toaster position="top-right" toastOptions={{ duration: 4000, style: { fontFamily: 'Noto Sans Devanagari, Inter, sans-serif' } }} />
          <Routes>
            {/* Public */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="notices" element={<Notices />} />
              <Route path="gallery" element={<Gallery />} />
              <Route path="contact" element={<Contact />} />
              <Route path="schemes" element={<Schemes />} />
              <Route path="staff" element={<Staff />} />
              <Route path="track" element={<TrackService />} />
              <Route path="tax-check" element={<TaxCheck />} />
            </Route>

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Citizen */}
            <Route path="/citizen" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<CitizenDashboard />} />
              <Route path="complaint" element={<SubmitComplaint />} />
              <Route path="certificate" element={<ApplyCertificate />} />
              <Route path="my-complaints" element={<MyComplaints />} />
              <Route path="my-certificates" element={<MyCertificates />} />
            </Route>

            {/* Admin */}
            <Route path="/admin" element={<ProtectedRoute roles={['ADMIN','STAFF']}><AdminLayout /></ProtectedRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="complaints" element={<AdminComplaints />} />
              <Route path="certificates" element={<AdminCertificates />} />
              <Route path="notices" element={<AdminNotices />} />
              <Route path="staff" element={<AdminStaff />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="tax" element={<AdminTax />} />
              <Route path="gallery" element={<AdminGallery />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </LangProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
