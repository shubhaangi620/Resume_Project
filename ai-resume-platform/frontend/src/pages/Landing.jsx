import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ChevronRight, Play, Star, Check, ChevronDown, Sparkles, Shield, Target, Brain, Clipboard, Eye, Sun, Moon, Menu, X } from "lucide-react";
import useStore from "../store/useStore";

const FEATURES = [
  { icon: Target, label: "ATS Optimization", color: "#3b82f6", desc: "Score your resume against 50k+ popular ATS platforms to ensure your data is parsed perfectly every time." },
  { icon: Sparkles, label: "Keyword Injection", color: "#8b5cf6", desc: "Our NLP engine identifies missing high-impact keywords and seamlessly integrates them into your bullet points." },
  { icon: Brain, label: "Semantic Analysis", color: "#06b6d4", desc: "Understand how recruiters view your content and skills through our advanced AI-driven roadmaps." },
  { icon: Shield, label: "Privacy Shield", color: "#10b981", desc: "Your data is encrypted and never sold. We remove identifying markers to prevent leakage during screening." },
  { icon: Clipboard, label: "Tailored Bullet Points", color: "#f59e0b", desc: "Our AI generates high-impact bullet points based on your input, perfectly matched to job descriptions." },
  { icon: Eye, label: "Visual Polish", color: "#f43f5e", desc: "12+ designer-crafted templates that balance aesthetic beauty with the functional logic required by recruiters." },
];

const TESTIMONIALS = [
  { name: "Sarah Johnson", role: "Product Manager", text: "I applied to 20+ jobs in 2 months and got 5 offers. After using ResumeAI, my callback rate jumped from 8% to 67%. Total game-changer!" },
  { name: "Daniel Chen", role: "Software Engineer", text: "I had no idea my resume wasn`t hitting ATS. After using ResumeAI, it showed me exactly what keywords I was missing. Got my dream job at Google!" },
  { name: "Elena Rodriguez", role: "Marketing Lead", text: "The templates are beautiful! ResumeAI identified missing skills. I`ve never felt more confident walking into an interview." },
];

const PRICING = [
  { name: "Starter", price: "$0", features: ["5 Resume Analyses /mo", "1 Basic Template", "3 Download Slots", "Email Support"], cta: "Get Started", style: "btn-secondary" },
  { name: "Pro", price: "$19", badge: "Most Popular", features: ["Unlimited Analysis", "All Job-Matched Prompts", "Advanced NLP Keyword Injection", "Cover Letter Generation", "LinkedIn Optimization Suite", "Priority Support"], cta: "Get Started", style: "btn-primary" },
  { name: "Enterprise", price: "$49", features: ["Multi-User Dashboard", "Custom Branding / Workflows", "API Access for Team Scale", "Dedicated Career Coach Support", "Bulk Job Application", "White-label Reports"], cta: "Contact Sales", style: "btn-secondary" },
];

const FAQS = [
  { q: "How does the ATS scoring work?", a: "Our system simulates popular ATS platforms (Workday, Greenhouse, Lever). We check keyword density, formatting compatibility, and section labeling for perfect parsing." },
  { q: "Is my data safe with ResumeAI?", a: "Your resume data is encrypted at rest and in transit. We never sell your data and you can delete your account at any time." },
  { q: "Can I cancel my subscription?", a: "Yes, cancel anytime from settings. Your Pro features remain active until end of current billing cycle." },
  { q: "What makes ResumeAI different from ChatGPT?", a: "ResumeAI is purpose-built for career optimization, trained on millions of successful resumes and ATS patterns. We provide real ATS scores and job-specific keyword matching." },
];

export default function Landing() {
  const { isAuthenticated, theme, toggleTheme } = useStore();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);
  const [navOpen, setNavOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => { if (isAuthenticated) navigate("/dashboard"); }, [isAuthenticated]);

  return (
    <div className="min-h-screen" style={{ background: "#0a0d14", color: "white" }}>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b backdrop-blur-md" style={{ background: "rgba(10,13,20,0.9)", borderColor: "rgba(255,255,255,0.1)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 16px", height: "64px", display: "flex", alignItems: "center", gap: "16px" }}>
          <Link to="/" style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", fontSize: "18px", flexShrink: 0 }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Zap size={16} color="white" />
            </div>
            <span style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>ResumeAI</span>
          </Link>

          {/* Desktop nav links */}
          <div className="landing-nav-links" style={{ gap: "24px", marginLeft: "16px" }}>
            {["Features", "Pricing", "FAQ"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} style={{ fontSize: "14px", color: "#9ca3af", textDecoration: "none" }}>{item}</a>
            ))}
          </div>

          {/* Desktop auth buttons */}
          <div className="landing-nav-cta" style={{ marginLeft: "auto", gap: "12px", alignItems: "center" }}>
            <button onClick={toggleTheme} style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#d1d5db", flexShrink: 0 }}>
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <Link to="/login" style={{ fontSize: "14px", color: "#d1d5db", textDecoration: "none", padding: "8px 12px" }}>Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Get Started Free</Link>
          </div>

          {/* Mobile right side */}
          <div className="landing-mob-btn" style={{ marginLeft: "auto", alignItems: "center", gap: 8 }}>
            <button onClick={toggleTheme} style={{ width: 34, height: 34, borderRadius: 8, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#d1d5db", flexShrink: 0 }}>
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button onClick={() => setNavOpen(true)} style={{ width: 34, height: 34, borderRadius: 8, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "white", flexShrink: 0 }}>
              <Menu size={18} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile nav overlay */}
      {navOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,13,20,0.97)", zIndex: 200, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "0 16px", height: 64, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <span style={{ fontWeight: 700, fontSize: 18, color: "white" }}>Menu</span>
            <button onClick={() => setNavOpen(false)} style={{ width: 34, height: 34, borderRadius: 8, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "white" }}>
              <X size={18} />
            </button>
          </div>
          <div style={{ padding: "24px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
            {["features", "pricing", "faq"].map(item => (
              <a key={item} href={`#${item}`} onClick={() => setNavOpen(false)}
                style={{ fontSize: 18, color: "#d1d5db", textDecoration: "none", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "block", fontWeight: 500, textTransform: "capitalize" }}>
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
            <Link to="/login" onClick={() => setNavOpen(false)}
              style={{ fontSize: 16, color: "#d1d5db", textDecoration: "none", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "block", fontWeight: 500 }}>
              Login
            </Link>
            <Link to="/register" onClick={() => setNavOpen(false)}
              className="btn btn-primary" style={{ marginTop: 8, justifyContent: "center", padding: "14px" }}>
              <Zap size={16} /> Get Started Free
            </Link>
          </div>
        </div>
      )}

      {/* Hero */}
      <section style={{ padding: "clamp(48px,8vw,96px) 16px", textAlign: "center", background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(59,130,246,0.15) 0%, transparent 70%)" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ maxWidth: "800px", margin: "0 auto" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: "600", marginBottom: "24px", border: "1px solid rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.1)", color: "#60a5fa" }}>
            <Sparkles size={12} /> AI-Powered Career Copilot
          </span>
          <h1 style={{ fontSize: "clamp(28px,6vw,68px)", fontWeight: "900", lineHeight: "1.1", marginBottom: "24px" }}>
            Land Your Dream Job with{" "}
            <span style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Precision-Engineered</span> Resumes
          </h1>
          <p style={{ fontSize: "clamp(15px,2vw,18px)", color: "#9ca3af", maxWidth: "600px", margin: "0 auto 40px" }}>
            Stop fighting with applicant tracking systems. Our AI analyzes job descriptions and transforms your experience into an ATS-crushing masterpiece in seconds.
          </p>
          <div className="hero-cta-row" style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/register" className="btn btn-primary btn-lg" style={{ justifyContent: "center" }}><Zap size={18} /> Analyse My Resume</Link>
            <button onClick={() => setVideoOpen(true)} className="btn btn-lg" style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "white", justifyContent: "center" }}>
              <Play size={16} /> Watch Demo
            </button>
          </div>
          <div className="hero-stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "32px", maxWidth: "400px", margin: "64px auto 0" }}>
            {[["10K+", "Global Users"], ["95%", "ATS Pass Rate"], ["24hr", "Interview Guarantee"]].map(([num, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <p style={{ fontSize: "clamp(20px,5vw,28px)", fontWeight: "900", color: "white" }}>{num}</p>
                <p style={{ fontSize: "12px", color: "#93c5fd", marginTop: "4px" }}>{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: "clamp(48px,6vw,80px) 16px", background: "#0d1117" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "16px" }}>Master Your Job Search</h2>
            <p style={{ color: "#9ca3af", maxWidth: "500px", margin: "0 auto", fontSize: "15px" }}>Cutting-edge tools to finally connect you to high-paying positions and give you an unfair advantage.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            {FEATURES.map((f, i) => (
              <motion.div key={f.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
                style={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "16px", padding: "28px", transition: "all 0.3s", cursor: "pointer" }}
                whileHover={{ y: -4, borderColor: `${f.color}66` }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px", background: `${f.color}20`, color: f.color }}>
                  <f.icon size={22} />
                </div>
                <h3 style={{ fontWeight: "600", fontSize: "15px", marginBottom: "8px", color: "white" }}>{f.label}</h3>
                <p style={{ fontSize: "13px", color: "#9ca3af", lineHeight: "1.6" }}>{f.desc}</p>
                <button style={{ marginTop: "16px", fontSize: "13px", fontWeight: "500", display: "flex", alignItems: "center", gap: "4px", background: "none", border: "none", cursor: "pointer", color: f.color }}>
                  Learn More <ChevronRight size={13} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "clamp(48px,6vw,80px) 16px", background: "#080c14" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <p style={{ color: "#9ca3af", fontSize: "14px", marginBottom: "8px" }}>Joined by 10,000+ Success Stories</p>
            <div style={{ display: "flex", justifyContent: "center", gap: "4px", marginBottom: "6px" }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={18} color="#fbbf24" fill="#fbbf24" />)}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            {TESTIMONIALS.map(t => (
              <motion.div key={t.name} whileHover={{ y: -4 }} style={{ padding: "24px", borderRadius: "20px", border: "1px solid #30363d", background: "#161b22" }}>
                <p style={{ fontSize: "14px", color: "#d1d5db", lineHeight: "1.7", marginBottom: "20px" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "700", fontSize: "14px" }}>
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p style={{ fontSize: "14px", fontWeight: "600", color: "white" }}>{t.name}</p>
                    <p style={{ fontSize: "12px", color: "#9ca3af" }}>{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: "clamp(48px,6vw,80px) 16px", background: "#0d1117" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "12px" }}>Invest in Your Career</h2>
            <p style={{ color: "#9ca3af" }}>Choose the plan that matches your ambition. Pay for what you need.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            {PRICING.map((plan, i) => (
              <motion.div key={plan.name} whileHover={{ y: -4 }} style={{ borderRadius: "20px", padding: "32px", border: `1px solid ${i === 1 ? "#3b82f6" : "#30363d"}`, background: i === 1 ? "linear-gradient(135deg,#1d4ed8,#4338ca)" : "#161b22", position: "relative", boxShadow: i === 1 ? "0 0 40px rgba(59,130,246,0.3)" : "none" }}>
                {plan.badge && <span style={{ position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)", fontSize: "11px", fontWeight: "700", background: "#60a5fa", color: "white", padding: "4px 12px", borderRadius: "20px" }}>{plan.badge}</span>}
                <h3 style={{ fontSize: "18px", fontWeight: "700", color: "white", marginBottom: "8px" }}>{plan.name}</h3>
                <div style={{ fontSize: "40px", fontWeight: "900", color: "white", marginBottom: "24px" }}>{plan.price}<span style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)" }}>/month</span></div>
                <ul style={{ listStyle: "none", padding: 0, marginBottom: "32px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: i === 1 ? "rgba(255,255,255,0.9)" : "#9ca3af" }}>
                      <Check size={13} color="#4ade80" style={{ flexShrink: 0 }} />{f}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className={`btn ${plan.style} w-full justify-center`} style={i === 1 ? { background: "white", color: "#1d4ed8" } : {}}>{plan.cta}</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ padding: "clamp(48px,6vw,80px) 16px", background: "#080c14" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "12px" }}>Got Questions?</h2>
            <p style={{ color: "#9ca3af" }}>Everything you need to know about ResumeAI and ATS systems.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderRadius: "12px", border: `1px solid ${openFaq === i ? "#3b82f6" : "#30363d"}`, background: "#161b22", overflow: "hidden" }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 20px", background: "none", border: "none", cursor: "pointer", color: "white", textAlign: "left" }}>
                  <span style={{ fontSize: "14px", fontWeight: "500" }}>{faq.q}</span>
                  <ChevronDown size={16} color="#9ca3af" style={{ transform: openFaq === i ? "rotate(180deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }} />
                </button>
                {openFaq === i && <div style={{ padding: "0 20px 18px", fontSize: "14px", color: "#9ca3af", lineHeight: "1.7", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px" }}>{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "48px 24px", borderTop: "1px solid rgba(255,255,255,0.08)", background: "#0a0d14" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: "700", color: "white" }}>
            <div style={{ width: "28px", height: "28px", borderRadius: "7px", background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center" }}><Zap size={13} color="white" /></div>
            ResumeAI
          </div>
          <p style={{ fontSize: "13px", color: "#4b5563" }}>� 2024 ResumeAI Inc. All rights reserved.</p>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => <a key={l} href="#" style={{ fontSize: "12px", color: "#4b5563", textDecoration: "none" }}>{l}</a>)}
          </div>
        </div>
      </footer>

      {/*Demo Video Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoOpen(false)}
            style={{
              position: "fixed", inset: 0,
              background: "rgba(0,0,0,0.9)",
              backdropFilter: "blur(8px)",
              zIndex: 1000,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              cursor: "pointer"
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "900px",
                aspectRatio: "16/9",
                background: "#000",
                borderRadius: "16px",
                overflow: "hidden",
                cursor: "default",
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)"
              }}
            >
              <button
                onClick={() => setVideoOpen(false)}
                style={{
                  position: "absolute",
                  top: "16px",
                  right: "16px",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "white",
                  zIndex: 10,
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
              >
                <X size={20} />
              </button>
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="ResumeAI Demo Walkthrough"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ display: "block" }}
              />
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "16px 20px",
                background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                color: "white"
              }}>
                <p style={{ fontSize: "14px", fontWeight: "600", marginBottom: "4px" }}>ResumeAI Platform Walkthrough</p>
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>Learn how to analyze your resume and get personalized recommendations</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
