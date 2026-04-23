import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  FiGrid, FiMessageSquare, FiFileText, FiBell, FiUsers,
  FiDollarSign, FiImage, FiLogOut, FiMenu, FiX, FiHome, FiUser
} from 'react-icons/fi'

const adminLinks = [
  { href: '/admin', label: 'डॅशबोर्ड', icon: FiGrid, exact: true },
  { href: '/admin/complaints', label: 'तक्रारी', icon: FiMessageSquare },
  { href: '/admin/certificates', label: 'प्रमाणपत्रे', icon: FiFileText },
  { href: '/admin/notices', label: 'सूचना', icon: FiBell },
  { href: '/admin/staff', label: 'कर्मचारी', icon: FiUser },
  { href: '/admin/users', label: 'वापरकर्ते', icon: FiUsers },
  { href: '/admin/tax', label: 'कर व्यवस्थापन', icon: FiDollarSign },
  { href: '/admin/gallery', label: 'गॅलरी', icon: FiImage },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  const isActive = (href, exact) =>
    exact ? location.pathname === href : location.pathname.startsWith(href) && href !== '/admin'
      ? true : location.pathname === href

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-gray-900 text-white transition-all duration-300 flex flex-col flex-shrink-0`}>
        {/* Logo */}
        <div className="flex items-center gap-3 p-4 border-b border-gray-700">
          <div className="w-9 h-9 bg-saffron-500 rounded-full flex-shrink-0 flex items-center justify-center">
            <span className="text-white font-bold text-sm font-devanagari">ग्रा</span>
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white font-devanagari truncate">ग्रामपंचायत नवरगाव</p>
              <p className="text-xs text-gray-400">Admin Panel</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {adminLinks.map(({ href, label, icon: Icon, exact }) => (
            <Link key={href} to={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                isActive(href, exact) ? 'bg-saffron-500 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}>
              <Icon size={18} className="flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-devanagari font-medium truncate">{label}</span>}
            </Link>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-gray-700 space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-300 hover:bg-gray-800 hover:text-white transition-all">
            <FiHome size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">Public Site</span>}
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-all">
            <FiLogOut size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900 font-devanagari">प्रशासन डॅशबोर्ड</h1>
              <p className="text-xs text-gray-500">ग्रामपंचायत नवरगाव (पू)</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
              <p className="text-xs text-saffron-600 font-medium">{user?.role}</p>
            </div>
            <div className="w-9 h-9 bg-saffron-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">{user?.name?.[0]}</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
