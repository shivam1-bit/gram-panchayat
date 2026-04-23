import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import {
  FiMenu, FiX, FiUser, FiLogOut, FiChevronDown,
  FiHome, FiInfo, FiSettings, FiBell, FiImage, FiPhone,
  FiFileText, FiUsers, FiStar, FiSearch
} from 'react-icons/fi'

const navLinks = [
  { key: 'home', href: '/', icon: FiHome },
  { key: 'about', href: '/about', icon: FiInfo },
  { key: 'services', href: '/services', icon: FiSettings },
  { key: 'schemes', href: '/schemes', icon: FiStar },
  { key: 'notices', href: '/notices', icon: FiBell },
  { key: 'staff', href: '/staff', icon: FiUsers },
  { key: 'gallery', href: '/gallery', icon: FiImage },
  { key: 'contact', href: '/contact', icon: FiPhone },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const { user, logout } = useAuth()
  const { t, lang, changeLang } = useLang()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Top government bar */}
      <div className="bg-gray-900 text-white text-xs py-1 px-4 flex items-center justify-between">
        <span className="font-devanagari">भारत सरकार | महाराष्ट्र शासन</span>
        <div className="flex items-center gap-4">
          <span className="hidden md:block">🏛️ ग्रामपंचायत नवरगाव (पू), ता. सेलू, जि. वर्धा</span>
          <div className="flex gap-1">
            {['mr','en','hi'].map(l => (
              <button key={l} onClick={() => changeLang(l)}
                className={`px-2 py-0.5 rounded text-xs font-medium transition-colors ${lang === l ? 'bg-saffron-500 text-white' : 'hover:bg-gray-700'}`}>
                {l === 'mr' ? 'म' : l === 'en' ? 'A' : 'ह'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tricolor bar */}
      <div className="tricolor-bar" />

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-saffron-500 to-saffron-600 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg font-devanagari">ग्रा</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-devanagari font-bold text-gray-900 text-sm leading-tight">ग्रामपंचायत नवरगाव (पू)</p>
              <p className="text-xs text-gray-500">ता. सेलू, जि. वर्धा</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ key, href }) => (
              <Link key={key} to={href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 font-devanagari ${
                  location.pathname === href
                    ? 'bg-saffron-50 text-saffron-600 font-semibold'
                    : 'text-gray-700 hover:text-saffron-600 hover:bg-saffron-50'
                }`}>
                {t(key)}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Link to="/track" className="hidden md:flex items-center gap-1.5 bg-saffron-500 hover:bg-saffron-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm">
              <FiSearch size={14} />
              <span className="font-devanagari">{t('trackComplaint')}</span>
            </Link>

            {user ? (
              <div className="relative">
                <button onClick={() => setUserMenu(!userMenu)}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg transition-colors">
                  <div className="w-7 h-7 bg-saffron-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{user.name[0]}</span>
                  </div>
                  <span className="text-sm font-medium hidden sm:block max-w-24 truncate">{user.name}</span>
                  <FiChevronDown size={14} className={`transition-transform ${userMenu ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {userMenu && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                      {['ADMIN','STAFF'].includes(user.role) && (
                        <Link to="/admin" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 font-medium text-gray-700">
                          <FiSettings size={15} /> {t('dashboard')}
                        </Link>
                      )}
                      <Link to="/citizen" onClick={() => setUserMenu(false)} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-50 text-gray-700">
                        <FiUser size={15} /> My Account
                      </Link>
                      <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-3 text-sm hover:bg-red-50 text-red-600 w-full text-left border-t border-gray-100">
                        <FiLogOut size={15} /> {t('logout')}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="text-sm font-semibold text-gray-700 hover:text-saffron-600 px-3 py-2">{t('login')}</Link>
                <Link to="/register" className="hidden sm:block text-sm font-semibold bg-saffron-500 hover:bg-saffron-600 text-white px-4 py-2 rounded-lg transition-colors">{t('register')}</Link>
              </div>
            )}

            {/* Mobile toggle */}
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
              {open ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(({ key, href, icon: Icon }) => (
                <Link key={key} to={href} onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-devanagari text-sm font-medium transition-colors ${location.pathname === href ? 'bg-saffron-50 text-saffron-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                  <Icon size={16} />
                  {t(key)}
                </Link>
              ))}
              <Link to="/track" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-saffron-600 bg-saffron-50">
                <FiSearch size={16} /> {t('trackComplaint')}
              </Link>
              {!user && (
                <div className="flex gap-2 pt-2">
                  <Link to="/login" onClick={() => setOpen(false)} className="flex-1 text-center py-2.5 border border-gray-200 rounded-xl text-sm font-semibold">{t('login')}</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="flex-1 text-center py-2.5 bg-saffron-500 text-white rounded-xl text-sm font-semibold">{t('register')}</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
