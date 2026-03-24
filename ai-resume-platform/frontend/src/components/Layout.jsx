// ─── App Layout — Sidebar + TopBar wrapper ────────────────────────────────────
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import useStore from '../store/useStore';
import {
  LayoutDashboard, FileText, Briefcase, Map, Mic2, Settings,
  LogOut, Bell, Search, Sun, Moon, Menu, X, ChevronDown,
  Zap, User, ChevronRight,
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/analysis', label: 'Analysis', icon: FileText },
  { path: '/jobs', label: 'Jobs', icon: Briefcase },
  { path: '/builder', label: 'Resume Builder', icon: FileText },
  { path: '/roadmap', label: 'Roadmap', icon: Map },
  { path: '/interview', label: 'Interview Prep', icon: Mic2 },
];

function Sidebar({ mobile, onClose }) {
  const location = useLocation();
  const { user, logout, theme } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Logged out successfully');
    if (onClose) onClose();
  };

  return (
    <aside className="sidebar" style={{ width: mobile ? '280px' : undefined }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        <span className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>Resume Genius</span>
        {mobile && (
          <button onClick={onClose} className="ml-auto btn-ghost btn p-1">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Nav links */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            onClick={onClose}
            className={`nav-item ${location.pathname === path || location.pathname.startsWith(path + '/') ? 'active' : ''}`}
          >
            <Icon size={18} className="nav-icon flex-shrink-0" />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="py-3 border-t" style={{ borderColor: 'var(--border)' }}>
        <Link to="/settings" onClick={onClose} className={`nav-item ${location.pathname === '/settings' ? 'active' : ''}`}>
          <Settings size={18} className="nav-icon" />
          <span>Settings</span>
        </Link>
        <button onClick={handleLogout} className="nav-item w-full text-left" style={{ color: '#f87171' }}>
          <LogOut size={18} className="nav-icon" />
          <span>Logout</span>
        </button>
      </div>

      {/* User card */}
      <div className="mx-3 mb-3 p-3 rounded-xl" style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            {user?.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'AC'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{user?.name || 'Alex Chen'}</p>
            <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>{user?.plan || 'Pro'} Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function TopBar({ onMenuClick }) {
  const { theme, toggleTheme, user } = useStore();
  const [showNotifs, setShowNotifs] = useState(false);
  const activities = useStore(s => s.activities);

  return (
    <header className="topbar">
      <button className="btn btn-ghost btn-icon lg:hidden" onClick={onMenuClick}>
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-md relative hidden md:block">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
        <input
          className="input pl-9 text-sm"
          style={{ background: 'var(--bg-secondary)', height: '38px' }}
          placeholder="Search jobs, skills, or analysis history..."
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-icon"
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            className="btn btn-ghost btn-icon relative"
            onClick={() => setShowNotifs(!showNotifs)}
          >
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
          </button>
          <AnimatePresence>
            {showNotifs && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-80 rounded-xl shadow-xl overflow-hidden z-50"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', top: '100%' }}
              >
                <div className="flex-between p-4 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Notifications</span>
                  <button className="text-xs text-blue-500 hover:underline">Mark all read</button>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {activities.slice(0, 5).map(a => (
                    <div key={a.id} className="p-3 hover:bg-[var(--bg-card-hover)] cursor-pointer border-b last:border-0 transition-colors" style={{ borderColor: 'var(--border)' }}>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{a.text}</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{a.time}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Avatar */}
        <Link to="/settings" className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
            {user?.name ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'AC'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium leading-none" style={{ color: 'var(--text-primary)' }}>{user?.name || 'Alex Chen'}</p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{user?.desiredRoles?.[0] || 'Product Designer'}</p>
          </div>
        </Link>
      </div>

      {/* Click outside to close notifs */}
      {showNotifs && (
        <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
      )}
    </header>
  );
}

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-layout">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-50 lg:hidden"
            >
              <Sidebar mobile onClose={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="main-content">
        <TopBar onMenuClick={() => setMobileOpen(true)} />
        <main className="page-content">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
