import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import useStore from "../store/useStore";
import { Upload, Briefcase, FileText, TrendingUp, Users, Eye, Edit3, Trash2, MoreHorizontal, Star, Award, Plus, MessageSquare, X, Send } from "lucide-react";

const ScoreRing = ({ score, size = 48 }) => {
  const r = (size - 6) / 2;
  const c = 2 * Math.PI * r;
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";
  return (
    <svg width={size} height={size} style={{ position: "absolute", top: 0, right: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={3} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={3}
        strokeDasharray={c} strokeDashoffset={c - (score/100)*c}
        strokeLinecap="round" transform={`rotate(-90 ${size/2} ${size/2})`} />
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle"
        style={{ fontSize: size*0.24, fontWeight: 800, fill: color, fontFamily: "Inter,sans-serif" }}>{score}</text>
    </svg>
  );
};

const statusColor = { Pro: "#3b82f6", Send: "#10b981", Top: "#f59e0b", Draft: "#6b7280", Sent: "#8b5cf6" };

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, resumes, deleteResume, activities, toggleCareerTask } = useStore();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: "ai", text: "Hi! I'm your AI Career Consultant. Ask me anything about your resume or career path." }
  ]);
  const [filterType, setFilterType] = useState("All");
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const firstName = user?.name?.split(" ")[0] || "Alex";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const avgScore = resumes.length > 0 ? Math.round(resumes.reduce((a, r) => a + r.score, 0) / resumes.length) : 0;

  const stats = [
    { label: "Total Resumes", value: resumes.length, icon: FileText, delta: "+12%", color: "#3b82f6" },
    { label: "Avg ATS Score", value: avgScore, icon: TrendingUp, delta: "+5%", color: "#10b981" },
    { label: "Jobs Matched", value: 158, icon: Briefcase, delta: "+28%", color: "#f59e0b" },
    { label: "Profile Views", value: "1.2k", icon: Eye, delta: "+18%", color: "#8b5cf6" },
  ];

  const filteredResumes = filterType === "All" ? resumes
    : filterType === "Recent" ? [...resumes].sort((a,b) => a.id < b.id ? 1 : -1).slice(0,3)
    : [...resumes].sort((a,b) => b.score - a.score);

  const handleDelete = (id, title) => {
    if (confirm(`Delete "${title}"?`)) {
      deleteResume(id);
      toast.success("Resume deleted");
    }
  };

  const aiReplies = [
    "Great question! To improve your ATS score, focus on matching keywords from the job description.",
    "Based on your profile, I recommend highlighting your quantifiable achievements more prominently.",
    "Consider adding specific metrics to your experience bullets � numbers boost recruiter attention by 40%.",
    "Your skills section looks strong! Adding TypeScript and GraphQL could open more senior roles.",
    "I'd suggest tailoring your summary for each application to pass ATS filters more effectively.",
  ];

  const sendChat = () => {
    if (!chatMsg.trim()) return;
    const userMsg = chatMsg;
    setChatMsg("");
    setChatHistory(h => [...h, { role: "user", text: userMsg }]);
    setTimeout(() => {
      setChatHistory(h => [...h, { role: "ai", text: aiReplies[Math.floor(Math.random() * aiReplies.length)] }]);
    }, 800);
  };

  return (
    <div style={{ padding: isMobile ? "16px 16px 80px" : "28px 28px 60px", maxWidth: 1200 }}>
      {/* Welcome banner */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        style={{
          background: "linear-gradient(135deg,#1d4ed8,#4f46e5,#7c3aed)",
          borderRadius: isMobile ? 16 : 20, 
          padding: isMobile ? "20px 20px" : "28px 32px", 
          marginBottom: isMobile ? 20 : 28,
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
          position: "relative", overflow: "hidden",
        }}>
        <div className="hide-on-mobile" style={{ position: "absolute", right: 40, top: -20, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
        <div style={{ flex: 1, minWidth: isMobile ? "100%" : "auto" }}>
          <h1 style={{ color: "white", fontWeight: 800, fontSize: isMobile ? "1.4rem" : "clamp(1.3rem,2.5vw,1.7rem)", marginBottom: 6 }}>
            {greeting}, {firstName}! 👋
          </h1>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: isMobile ? 13 : 14 }}>
            You have <strong style={{ color: "white" }}>3 new job matches</strong> for your Senior Product Designer profile.
          </p>
          <p className="hide-on-mobile" style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 4 }}>
            Profile Strength: <strong style={{ color: "#86efac" }}>85%</strong> &mdash; Add your portfolio to reach 100%
          </p>
        </div>
        <div className="dash-welcome-actions" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link to="/upload" style={{ padding: isMobile ? "10px 16px" : "10px 20px", background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 10, color: "white", textDecoration: "none", fontSize: 13, fontWeight: 600, backdropFilter: "blur(4px)", display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
            <Upload size={15} /> Upload Resume
          </Link>
          <Link to="/jobs" style={{ padding: isMobile ? "10px 16px" : "10px 20px", background: "white", borderRadius: 10, color: "#3b82f6", textDecoration: "none", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
            <Briefcase size={15} /> View Matches
          </Link>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="responsive-stats" style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(auto-fit,minmax(200px,1fr))", gap: isMobile ? 12 : 16, marginBottom: isMobile ? 20 : 28 }}>
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -5, scale: 1.02, transition: { type: 'spring', stiffness: 400, damping: 18 } }}
            whileTap={{ scale: 0.97 }}
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px", cursor: 'default' }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${s.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <s.icon size={18} color={s.color} />
              </div>
              <span style={{ fontSize: 12, color: "#10b981", fontWeight: 600, background: "rgba(16,185,129,0.1)", padding: "2px 8px", borderRadius: 20 }}>? {s.delta}</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr minmax(280px,320px)", gap: isMobile ? 20 : 24, alignItems: "start" }}>
        {/* Resumes */}
        <div>
          <div style={{ display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", marginBottom: 16, flexDirection: isMobile ? "column" : "row", gap: isMobile ? 12 : 0 }}>
            <div>
              <h2 style={{ fontWeight: 700, fontSize: isMobile ? 16 : 18, color: "var(--text-primary)" }}>Your Resumes</h2>
              <p style={{ fontSize: isMobile ? 12 : 13, color: "var(--text-muted)" }}>Manage, analyze, and optimize your career documents.</p>
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["All", "Recent", "High Score"].map(f => (
                <button key={f} onClick={() => setFilterType(f)}
                  style={{ padding: isMobile ? "5px 10px" : "5px 12px", borderRadius: 8, border: "1px solid var(--border)", background: filterType === f ? "#3b82f6" : "var(--bg-card)", color: filterType === f ? "white" : "var(--text-secondary)", fontSize: isMobile ? 11 : 12, cursor: "pointer", fontWeight: filterType === f ? 600 : 400 }}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(220px,1fr))", gap: isMobile ? 14 : 16 }}>
            {filteredResumes.map((res, i) => (
              <motion.div key={res.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.01, transition: { type: 'spring', stiffness: 380, damping: 18 } }}
                whileTap={{ scale: 0.98 }}
                style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", cursor: "pointer", transition: "border-color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#3b82f6"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                {/* Thumbnail */}
                <div style={{ height: 130, background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}
                  onClick={() => navigate(`/analysis/${res.id}`)}>
                  <FileText size={40} color="var(--text-muted)" strokeWidth={1} />
                  <div style={{ position: "absolute", top: 0, right: 0, width: 48, height: 48 }}>
                    <ScoreRing score={res.score} size={48} />
                  </div>
                  <span style={{
                    position: "absolute", top: 8, left: 8, padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700,
                    background: `${statusColor[res.status] || "#6b7280"}22`, color: statusColor[res.status] || "#6b7280",
                    border: `1px solid ${statusColor[res.status] || "#6b7280"}44`,
                  }}>{res.status}</span>
                </div>
                <div style={{ padding: "12px 14px" }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)", marginBottom: 2 }}>{res.title}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 12 }}>{res.category} � {res.updatedAt}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button onClick={() => navigate(`/builder/${res.id}`)}
                      style={{ flex: 1, padding: "6px 0", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      <Edit3 size={12} /> Edit
                    </button>
                    <button onClick={() => navigate(`/analysis/${res.id}`)}
                      style={{ flex: 1, padding: "6px 0", borderRadius: 8, border: "1px solid rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.08)", color: "#3b82f6", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      <Star size={12} /> Analyse
                    </button>
                    <button onClick={() => handleDelete(res.id, res.title)}
                      style={{ width: 30, height: 30, borderRadius: 8, border: "1px solid var(--border)", background: "transparent", color: "var(--text-muted)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              whileHover={{ y: -4, scale: 1.02, transition: { type: 'spring', stiffness: 380, damping: 18 } }}
              whileTap={{ scale: 0.97 }}
              style={{ background: "var(--bg-card)", border: "2px dashed var(--border)", borderRadius: 16, minHeight: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, cursor: "pointer" }}
              onClick={() => navigate("/upload")}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#3b82f6"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
              <Plus size={24} color="var(--text-muted)" />
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Add Resume</span>
            </motion.div>
          </div>

          <button onClick={() => navigate("/upload")} style={{ marginTop: 16, padding: "10px 20px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text-secondary)", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>
            View All {resumes.length} Resumes ?
          </button>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Activity Feed */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>Activity Feed</h3>
              <button style={{ background: "none", border: "none", color: "#3b82f6", fontSize: 12, cursor: "pointer" }}>Mark all read</button>
            </div>
            <div style={{ maxHeight: 300, overflowY: "auto" }}>
              {(activities || []).map((a, i) => (
                <div key={i} style={{ padding: "12px 20px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: a.type === "match" ? "rgba(16,185,129,0.1)" : a.type === "achievement" ? "rgba(245,158,11,0.1)" : "rgba(59,130,246,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    {a.type === "match" ? <TrendingUp size={14} color="#10b981" /> : a.type === "achievement" ? <Award size={14} color="#f59e0b" /> : <Star size={14} color="#3b82f6" />}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: "var(--text-primary)", lineHeight: 1.4 }}>{a.text}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Consultant */}
          <div style={{ background: "var(--bg-card)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 16, padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#3b82f6,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <MessageSquare size={16} color="white" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text-primary)" }}>AI CONSULTANT</div>
                <div style={{ fontSize: 11, color: "#10b981" }}>? Online</div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>Ask me anything about your career path or resume improvements.</p>
            <blockquote style={{ fontSize: 12, color: "var(--text-secondary)", fontStyle: "italic", padding: "8px 12px", background: "var(--bg-secondary)", borderRadius: 8, marginBottom: 12, borderLeft: "3px solid #3b82f6" }}>
              "How can I optimize my current resume for a FAANG engineering position?"
            </blockquote>
            <button onClick={() => setChatOpen(true)}
              style={{ width: "100%", padding: "10px", borderRadius: 10, background: "linear-gradient(135deg,#3b82f6,#6366f1)", border: "none", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Start AI Chat
            </button>
          </div>

          {/* Career Tasks */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)" }}>
              <h3 style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>Career Tasks</h3>
            </div>
            <div style={{ padding: "8px 0" }}>
              {(user?.careerTasks || []).map(task => (
                <label key={task.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", cursor: "pointer" }}>
                  <input type="checkbox" checked={task.done} onChange={() => toggleCareerTask(task.id)}
                    style={{ width: 16, height: 16, accentColor: "#3b82f6", cursor: "pointer" }} />
                  <span style={{ fontSize: 13, color: task.done ? "var(--text-muted)" : "var(--text-primary)", textDecoration: task.done ? "line-through" : "none" }}>{task.text}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chat Modal */}
      {chatOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: isMobile ? "0" : "24px", paddingBottom: isMobile ? 0 : 24 }}>
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            style={{ width: isMobile ? "100%" : 380, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: isMobile ? "20px 20px 0 0" : 20, overflow: "hidden", display: "flex", flexDirection: "column", maxHeight: isMobile ? "85vh" : "80vh" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "linear-gradient(135deg,rgba(59,130,246,0.1),rgba(99,102,241,0.05))" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#3b82f6,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageSquare size={14} color="white" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text-primary)" }}>Resume Coach</div>
                  <div style={{ fontSize: 11, color: "#10b981" }}>? AI Assistant Online</div>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
              {chatHistory.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "80%", padding: "10px 14px", borderRadius: m.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px", background: m.role === "user" ? "#3b82f6" : "var(--bg-secondary)", color: m.role === "user" ? "white" : "var(--text-primary)", fontSize: 13, lineHeight: 1.5 }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", display: "flex", gap: 8 }}>
              <input value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()}
                placeholder="Ask your career coach..."
                style={{ flex: 1, padding: "9px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 13, color: "var(--text-primary)", outline: "none" }} />
              <button onClick={sendChat}
                style={{ width: 38, height: 38, borderRadius: 10, background: "#3b82f6", border: "none", color: "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
