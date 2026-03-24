import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { BrainCircuit, LayoutDashboard, Upload, Briefcase, LogOut, Menu, X, ChevronRight } from 'lucide-react';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = isAuthenticated
    ? [
        { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/upload', label: 'Upload Resume', icon: Upload },
        { to: '/jobs', label: 'Find Jobs', icon: Briefcase },
      ]
    : [];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '0 24px',
          height: '70px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(10,10,15,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(99,102,241,0.1)' : '1px solid transparent',
          transition: 'all 0.3s ease',
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(99,102,241,0.4)'
          }}>
            <BrainCircuit size={20} color="white" />
          </div>
          <span style={{
            fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
            fontWeight: 800,
            fontSize: '1.2rem',
            color: '#f0f0ff',
            letterSpacing: '-0.02em'
          }}>
            Resume<span style={{ color: '#818cf8' }}>AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '8px 14px',
              borderRadius: 10,
              fontSize: '0.875rem',
              fontWeight: 500,
              color: isActive(to) ? '#818cf8' : '#a0a0c0',
              background: isActive(to) ? 'rgba(99,102,241,0.12)' : 'transparent',
              border: isActive(to) ? '1px solid rgba(99,102,241,0.25)' : '1px solid transparent',
              transition: 'all 0.2s',
              textDecoration: 'none',
            }}>
              <Icon size={15} />
              <span className="hide-mobile">{label}</span>
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {isAuthenticated ? (
            <>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 12px',
                background: 'rgba(99,102,241,0.08)',
                borderRadius: 8,
                border: '1px solid rgba(99,102,241,0.15)'
              }}>
                <div style={{
                  width: 28, height: 28,
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700, color: 'white',
                  fontFamily: 'Plus Jakarta Sans, Inter, sans-serif'
                }}>
                  {user?.name?.[0]?.toUpperCase()}
                </div>
                <span style={{ fontSize: '0.85rem', color: '#c0c0e0', fontWeight: 500 }} className="hide-mobile">
                  {user?.name?.split(' ')[0]}
                </span>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '8px 14px',
                  borderRadius: 8,
                  border: '1px solid rgba(244,63,94,0.25)',
                  background: 'rgba(244,63,94,0.08)',
                  color: '#fb7185',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontFamily: 'DM Sans, sans-serif',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(244,63,94,0.15)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(244,63,94,0.08)'}
              >
                <LogOut size={14} />
                <span className="hide-mobile">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{
                padding: '8px 16px', borderRadius: 8,
                color: '#a0a0c0', fontSize: '0.875rem', fontWeight: 500,
                transition: 'color 0.2s', textDecoration: 'none'
              }}>
                Login
              </Link>
              <Link to="/register" style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '8px 18px',
                borderRadius: 8,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: 600,
                fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
                textDecoration: 'none',
                boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
                transition: 'all 0.2s',
              }}>
                Get Started <ChevronRight size={14} />
              </Link>
            </>
          )}
        </div>
      </motion.nav>

      <style>{`
        @media (max-width: 640px) {
          .hide-mobile { display: none; }
        }
      `}</style>
    </>
  );
}
