import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Eye, EyeOff, Zap, ArrowRight, Check, Sun, Moon } from 'lucide-react';
import useStore from '../store/useStore';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { register, initTheme, theme, toggleTheme } = useStore();
  const navigate = useNavigate();

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Min 6 characters';
    if (!form.confirm) e.confirm = 'Please confirm password';
    else if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      initTheme();
      toast.success('Account created! Welcome to Resume Genius');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.error || 'Registration failed. Please try again.';
      toast.error(msg);
      setErrors({ email: msg });
    } finally {
      setLoading(false);
    }
  };

  const pwStrength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
  const strengthLabels = ['', 'Weak', 'Good', 'Strong'];
  const strengthColors = ['', '#ef4444', '#f59e0b', '#10b981'];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', position: 'relative' }}>
      {/* Theme Toggle */}
      <button onClick={toggleTheme} style={{ position: 'fixed', top: 18, right: 18, width: 38, height: 38, borderRadius: 10, background: 'var(--bg-card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)', zIndex: 100 }}>
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: '100%', maxWidth: '440px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px', textDecoration: 'none', justifyContent: 'center' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{ fontWeight: '800', fontSize: '22px', color: 'var(--text-primary)' }}>Resume Genius</span>
        </Link>

        <div className="card auth-card" style={{ padding: "36px" }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>Create your account</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '28px' }}>Start your AI-powered career journey today</p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label className="input-label">Full Name</label>
              <input className="input" placeholder="Alex Chen" value={form.name} onChange={e => update('name', e.target.value)} style={errors.name ? { borderColor: '#f87171' } : {}} />
              {errors.name && <p style={{ fontSize: '12px', color: '#f87171', marginTop: '4px' }}>{errors.name}</p>}
            </div>
            <div>
              <label className="input-label">Email Address</label>
              <input className="input" type="email" placeholder="alex.chen@example.com" value={form.email} onChange={e => update('email', e.target.value)} style={errors.email ? { borderColor: '#f87171' } : {}} />
              {errors.email && <p style={{ fontSize: '12px', color: '#f87171', marginTop: '4px' }}>{errors.email}</p>}
            </div>
            <div>
              <label className="input-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input className="input" type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters" value={form.password} onChange={e => update('password', e.target.value)} style={{ paddingRight: '44px', ...(errors.password ? { borderColor: '#f87171' } : {}) }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password.length > 0 && (
                <div style={{ display: 'flex', gap: '6px', marginTop: '8px', alignItems: 'center' }}>
                  {[1,2,3].map(l => <div key={l} style={{ flex: 1, height: '4px', borderRadius: '2px', background: l <= pwStrength ? strengthColors[pwStrength] : 'var(--border)', transition: 'background 0.2s' }} />)}
                  <span style={{ fontSize: '11px', color: strengthColors[pwStrength], marginLeft: '4px' }}>{strengthLabels[pwStrength]}</span>
                </div>
              )}
              {errors.password && <p style={{ fontSize: '12px', color: '#f87171', marginTop: '4px' }}>{errors.password}</p>}
            </div>
            <div>
              <label className="input-label">Confirm Password</label>
              <input className="input" type="password" placeholder="Re-enter password" value={form.confirm} onChange={e => update('confirm', e.target.value)} style={errors.confirm ? { borderColor: '#f87171' } : {}} />
              {form.password && form.confirm && form.password === form.confirm && <p style={{ fontSize: '12px', color: '#34d399', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><Check size={12} /> Passwords match</p>}
              {errors.confirm && <p style={{ fontSize: '12px', color: '#f87171', marginTop: '4px' }}>{errors.confirm}</p>}
            </div>

            <motion.button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px', marginTop: '8px' }} disabled={loading} whileTap={{ scale: 0.98 }}>
              {loading ? <div className="animate-spin" style={{ width: '18px', height: '18px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%' }} /> : <><span>Create Account</span><ArrowRight size={16} /></>}
            </motion.button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#3b82f6', textDecoration: 'none', fontWeight: '600' }}>Sign in</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
