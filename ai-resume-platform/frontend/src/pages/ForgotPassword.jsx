import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ArrowLeft, Zap, Mail, ArrowRight, Sun, Moon } from "lucide-react";
import useStore from "../store/useStore";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const { theme, toggleTheme } = useStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { setError("Email is required"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Enter a valid email"); return; }
    setError("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setSent(true);
    toast.success("Reset link sent!");
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", position: "relative" }}>
      {/* Theme Toggle */}
      <button onClick={toggleTheme} style={{ position: "fixed", top: 18, right: 18, width: 38, height: 38, borderRadius: 10, background: "var(--bg-card)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--text-secondary)", zIndex: 100 }}>
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ width: "100%", maxWidth: "420px" }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "36px", textDecoration: "none", justifyContent: "center" }}>
          <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg,#3b82f6,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{ fontWeight: "800", fontSize: "22px", color: "var(--text-primary)" }}>Resume<span style={{ color: "#3b82f6" }}>AI</span></span>
        </Link>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, padding: "36px" }}>
          {!sent ? (
            <>
              <div style={{ width: 52, height: 52, borderRadius: 16, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                <Mail size={24} color="#3b82f6" />
              </div>
              <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "6px" }}>Reset your password</h1>
              <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "28px" }}>Enter your email and we will send you a reset link.</p>
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", marginBottom: 6 }}>Email Address</label>
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="alex.chen@example.com"
                    style={{ width: "100%", padding: "10px 14px", background: "var(--bg-secondary)", border: `1px solid ${error ? "#f87171" : "var(--border)"}`, borderRadius: 10, fontSize: 14, color: "var(--text-primary)", outline: "none", boxSizing: "border-box" }}
                  />
                  {error && <p style={{ fontSize: "12px", color: "#f87171", marginTop: "4px" }}>{error}</p>}
                </div>
                <motion.button type="submit" whileTap={{ scale: 0.98 }} disabled={loading}
                  style={{ width: "100%", padding: "12px", borderRadius: 10, background: "#3b82f6", border: "none", color: "white", fontSize: 14, fontWeight: 600, cursor: loading ? "wait" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  {loading ? <div style={{ width: 18, height: 18, border: "2px solid white", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.6s linear infinite" }} /> : <><span>Send Reset Link</span><ArrowRight size={16} /></>}
                </motion.button>
              </form>
            </>
          ) : (
            <div style={{ textAlign: "center" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 28 }}>?</div>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>Check your inbox!</h2>
              <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 24 }}>We sent a password reset link to <strong style={{ color: "var(--text-primary)" }}>{email}</strong>.</p>
              <p style={{ fontSize: 13, color: "var(--text-muted)" }}>Didn&#39;t receive it? <button onClick={() => { setSent(false); setEmail(""); }} style={{ background: "none", border: "none", color: "#3b82f6", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Try again</button></p>
            </div>
          )}
          <div style={{ textAlign: "center", marginTop: "24px" }}>
            <Link to="/login" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--text-muted)", fontSize: 13, textDecoration: "none" }}>
              <ArrowLeft size={14} /> Back to sign in
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
