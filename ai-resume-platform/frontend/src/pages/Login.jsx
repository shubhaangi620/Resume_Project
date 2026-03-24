import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Eye, EyeOff, Zap, ArrowRight, Sun, Moon } from "lucide-react";
import useStore from "../store/useStore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login, initTheme, theme, toggleTheme } = useStore();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!email) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Invalid email address";
    if (!password) e.password = "Password is required";
    else if (password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login(email, password);
      
      // Save credentials for browser autofill
      if (remember && 'credentials' in navigator) {
        const cred = new PasswordCredential({
          id: email,
          password: password,
          name: email
        });
        navigator.credentials.store(cred).catch(() => {});
      }
      
      initTheme();
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.error || 'Invalid email or password.';
      toast.error(msg);
      setErrors({ password: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", position: "relative" }}>
      {/* Theme Toggle */}
      <button onClick={toggleTheme} style={{ position: "fixed", top: 18, right: 18, width: 38, height: 38, borderRadius: 10, background: "var(--bg-card)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-secondary)", zIndex: 100 }}>
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: "100%", maxWidth: "420px" }}>
        {/* Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "36px", textDecoration: "none", justifyContent: "center" }}>
          <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{ fontWeight: "800", fontSize: "22px", color: "var(--text-primary)" }}>Resume Genius</span>
        </Link>

        <div className="card auth-card" style={{ padding: "36px" }}>
          <h1 style={{ fontSize: "24px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "6px" }}>Welcome back</h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "28px" }}>Sign in to your account to continue</p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label className="input-label">Email Address</label>
              <input className="input" type="email" placeholder="alex.chen@example.com" value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" style={errors.email ? { borderColor: "#f87171" } : {}} />
              {errors.email && <p style={{ fontSize: "12px", color: "#f87171", marginTop: "4px" }}>{errors.email}</p>}
            </div>
            <div>
              <label className="input-label">Password</label>
              <div style={{ position: "relative" }}>
                <input className="input" type={showPw ? "text" : "password"} placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" style={errors.password ? { borderColor: "#f87171", paddingRight: "44px" } : { paddingRight: "44px" }} />
                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p style={{ fontSize: "12px", color: "#f87171", marginTop: "4px" }}>{errors.password}</p>}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "14px", color: "var(--text-secondary)" }}>
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} style={{ width: "16px", height: "16px", accentColor: "#3b82f6" }} />
                Remember me
              </label>
              <Link to="/forgot-password" style={{ fontSize: "13px", color: "#3b82f6", textDecoration: "none" }}>Forgot password?</Link>
            </div>

            <motion.button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "12px", marginTop: "4px" }} disabled={loading} whileTap={{ scale: 0.98 }}>
              {loading ? <div className="animate-spin" style={{ width: "18px", height: "18px", border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%" }} /> : <><span>Sign In</span><ArrowRight size={16} /></>}
            </motion.button>
          </form>

          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
              Don`t have an account?{" "}
              <Link to="/register" style={{ color: "#3b82f6", textDecoration: "none", fontWeight: "600" }}>Create account</Link>
            </p>
          </div>

          <div style={{ marginTop: "20px", padding: "12px", borderRadius: "8px", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)" }}>
            <p style={{ fontSize: "12px", color: "var(--text-secondary)", textAlign: "center" }}>
              <strong style={{ color: "#60a5fa" }}>Demo:</strong> Use any email + password (6+ chars) to sign in
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
