import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import useStore from "../store/useStore";
import { Play, X, ChevronRight, Download, Calendar, Building2, Filter, Search, Clock, TrendingUp, Award } from "lucide-react";

const QUESTIONS = {
  DSA: [
    { id: "dsa1", title: "Implement an LRU Cache", difficulty: "Medium", topic: "DSA", hints: ["Use a HashMap + Doubly Linked List", "O(1) time for get/put operations", "Evict least recently used when capacity exceeded"] },
    { id: "dsa2", title: "Design a Trie (Prefix Tree)", difficulty: "Medium", topic: "DSA", hints: ["Use array or HashMap for children nodes", "Support insert, search, startsWith"] },
    { id: "dsa3", title: "Find Median from Data Stream", difficulty: "Hard", topic: "DSA", hints: ["Use two heaps: max-heap and min-heap", "Balance the heaps to maintain median"] },
    { id: "dsa4", title: "Valid Parentheses", difficulty: "Easy", topic: "DSA", hints: ["Use a stack", "Match opening with closing brackets"] },
  ],
  "System Design": [
    { id: "sd1", title: "Design a Distributed Rate Limiter", difficulty: "Hard", topic: "System Design", hints: ["Token bucket or sliding window algorithm", "Redis for distributed state", "Consider edge cases: burst traffic, clock skew"] },
    { id: "sd2", title: "Design a URL Shortener", difficulty: "Medium", topic: "System Design", hints: ["Base62 encoding", "Hash collisions handling", "Caching strategy"] },
    { id: "sd3", title: "Design Netflix", difficulty: "Hard", topic: "System Design", hints: ["CDN for video delivery", "Microservices architecture", "Recommendation system"] },
  ],
  Behavioral: [
    { id: "beh1", title: "Tell me about a time you handled a difficult situation", difficulty: "Easy", topic: "Behavioral" },
    { id: "beh2", title: "Describe a conflict with a coworker and how you resolved it", difficulty: "Easy", topic: "Behavioral" },
    { id: "beh3", title: "How do you handle disagreements with your manager?", difficulty: "Medium", topic: "Behavioral" },
    { id: "beh4", title: "Tell me about your greatest professional failure", difficulty: "Medium", topic: "Behavioral" },
  ],
};

const ALL_QUESTIONS = Object.values(QUESTIONS).flat();

const COMPANY_TIPS = {
  Google: ["Focus on scalability in system design (handle 10x scale)", "STAR format for behavioral answers", "Data structures & algorithms: graphs, trees, dynamic programming", "Emphasize Googleyness: curiosity, comfort with ambiguity"],
  Meta: ["Speed and impact are paramount — quantify everything", "Product sense questions are common", "System design focus: real-time systems, news feed algorithms", "Emphasize collaboration and ownership"],
  Amazon: ["Leadership Principles are central to every interview", "Prepare 2-3 STAR stories per LP", "System design with AWS context preferred", "Think customer-first in every answer"],
};

const diffColor = { Easy: "#10b981", Medium: "#f59e0b", Hard: "#ef4444" };
const topicColor = { DSA: "#3b82f6", "System Design": "#8b5cf6", Behavioral: "#10b981" };

export default function InterviewPrep() {
  const { interviewSessions, addSession } = useStore();
  const [activeTab, setActiveTab] = useState("All Topics");
  const [mockOpen, setMockOpen] = useState(false);
  const [mockQuestion, setMockQuestion] = useState(null);
  const [mockAnswer, setMockAnswer] = useState("");
  const [mockIdx, setMockIdx] = useState(0);
  const [timer, setTimer] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState([]);
  const [feedbackOpen, setFeedbackOpen] = useState(null);
  const [companyOpen, setCompanyOpen] = useState(null);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [scheduleDate, setScheduleDate] = useState("");
  const [detailQuestion, setDetailQuestion] = useState(null);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const timerRef = useRef(null);
  const readiness = 78;

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const tabQuestions = activeTab === "All Topics" ? ALL_QUESTIONS : (QUESTIONS[activeTab] || []);

  useEffect(() => {
    if (mockOpen) {
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
      setTimer(0);
    }
    return () => clearInterval(timerRef.current);
  }, [mockOpen]);

  const startMock = (question = null) => {
    const qList = question ? [question] : ALL_QUESTIONS;
    setMockQuestion(qList[0]);
    setMockIdx(0);
    setMockAnswer("");
    setSessionAnswers([]);
    setMockOpen(true);
  };

  const nextQuestion = () => {
    setSessionAnswers(a => [...a, { question: mockQuestion, answer: mockAnswer }]);
    setMockAnswer("");
    const next = ALL_QUESTIONS[mockIdx + 1];
    if (next) {
      setMockQuestion(next);
      setMockIdx(i => i + 1);
    } else {
      endSession();
    }
  };

  const endSession = () => {
    const score = Math.floor(Math.random() * 25) + 70;
    const labels = ["Above Average", "Needs Improvement", "Mastered", "Good Progress"];
    const status = score >= 90 ? "Mastered" : score >= 70 ? "Above Average" : "Needs Improvement";
    const newSession = {
      id: `sess_${Date.now()}`,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      topic: mockQuestion?.topic || "Mixed",
      score, status,
      questions: sessionAnswers.map(a => a.question.title),
      feedback: "Session completed. Review your answers to identify improvement areas.",
    };
    addSession(newSession);
    setMockOpen(false);
    toast.success(`Session complete! Score: ${score}%`);
  };

  const formatTime = (s) => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  const topicStats = {
    Algorithms: 88, "System Design": 62, Communication: 94
  };

  const downloadAnalytics = () => {
    const text = `Interview Analytics Report\n${"=".repeat(40)}\nInterview Readiness: ${readiness}%\n\nTopic Breakdown:\n${Object.entries(topicStats).map(([k,v]) => `  ${k}: ${v}%`).join("\n")}\n\nRecent Sessions:\n${interviewSessions.map(s => `  ${s.date} - ${s.topic}: ${s.score}% (${s.status})`).join("\n")}`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "interview_analytics.txt"; a.click();
    toast.success("Analytics PDF downloaded!");
  };

  return (
    <div style={{ padding: isMobile ? "12px 12px 80px" : "clamp(16px, 4vw, 28px) clamp(16px, 4vw, 28px) 80px", maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ marginBottom: isMobile ? 16 : 24 }}>
        <h1 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: "var(--text-primary)", marginBottom: 4 }}>Interview Prep Hub</h1>
        <p style={{ fontSize: isMobile ? 13 : 14, color: "var(--text-muted)" }}>Master your communication and technical skills with AI-powered simulations.</p>
      </div>

      {/* Readiness card */}
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr auto", gap: 16, marginBottom: isMobile ? 16 : 24 }}>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 24px", display: "flex", alignItems: "center", gap: 24 }}>
          <div>
            <div style={{ fontSize: 36, fontWeight: 800, color: "var(--text-primary)" }}>{readiness}%</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#3b82f6" }}>Interview Readiness</div>
            <div style={{ fontSize: 12, color: "#10b981", display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
              <TrendingUp size={12} /> +12% from last week
            </div>
          </div>
          <div style={{ height: 60, width: 1, background: "var(--border)" }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#f59e0b" }}>⭐ Top 5% User</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>You're ready for FAANG.</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
          <button onClick={() => setScheduleOpen(true)}
            style={{ padding: "16px 20px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, color: "var(--text-secondary)", fontSize: 13, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, fontWeight: 500 }}>
            <Calendar size={20} />Schedule
          </button>
          <button onClick={downloadAnalytics}
            style={{ padding: "16px 20px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, color: "var(--text-secondary)", fontSize: 13, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, fontWeight: 500 }}>
            <Download size={20} />Analytics
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24 }}>
        <div>
          {/* Mock Interview Arena */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, overflow: "hidden", marginBottom: 24 }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text-primary)" }}>AI Mock Interview Arena</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Practice with real-time communication feedback</div>
              </div>
              <span style={{ padding: "4px 12px", borderRadius: 20, background: "rgba(16,185,129,0.1)", color: "#10b981", fontSize: 12, fontWeight: 700 }}>READY</span>
            </div>
            <div style={{ padding: "32px 24px", textAlign: "center", background: "linear-gradient(180deg,var(--bg-secondary),var(--bg-card))" }}>
              <div style={{ width: 120, height: 120, borderRadius: "50%", background: "linear-gradient(135deg,#1d4ed8,#6d28d9)", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>
                🤖
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20 }}>
                <span style={{ padding: "4px 10px", borderRadius: 20, background: "rgba(59,130,246,0.15)", color: "#3b82f6", fontSize: 11, fontWeight: 600 }}>Keyword: Scalability</span>
                <span style={{ padding: "4px 10px", borderRadius: 20, background: "rgba(99,102,241,0.15)", color: "#6366f1", fontSize: 11, fontWeight: 600 }}>Keyword: Latency</span>
              </div>
              <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>Last session: 2 hours ago</p>
              <button onClick={() => startMock()}
                style={{ padding: "14px 32px", borderRadius: 14, background: "linear-gradient(135deg,#3b82f6,#6366f1)", border: "none", color: "white", fontWeight: 700, fontSize: 15, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8 }}>
                <Play size={16} fill="white" /> Start Mock Interview
              </button>
            </div>
          </div>

          {/* Question Bank */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text-primary)" }}>Question Bank</div>
              <span style={{ fontSize: 13, color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}>View All 1,240+ Questions</span>
            </div>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["All Topics", "DSA", "System Design", "Behavioral"].map(t => (
                <button key={t} onClick={() => setActiveTab(t)}
                  style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${activeTab === t ? (topicColor[t] || "#3b82f6") : "var(--border)"}`, background: activeTab === t ? `${topicColor[t] || "#3b82f6"}15` : "transparent", color: activeTab === t ? (topicColor[t] || "#3b82f6") : "var(--text-secondary)", fontSize: 12, fontWeight: activeTab === t ? 600 : 400, cursor: "pointer" }}>
                  {t}
                </button>
              ))}
              <button style={{ marginLeft: "auto", padding: "6px 12px", borderRadius: 20, border: "1px solid var(--border)", background: "transparent", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                <Filter size={12} /> Filter
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 1, background: "var(--border)" }}>
              {tabQuestions.slice(0, 4).map(q => (
                <div key={q.id} style={{ padding: "16px 20px", background: "var(--bg-card)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: topicColor[q.topic] || "#3b82f6" }}>{q.topic}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: diffColor[q.difficulty], background: `${diffColor[q.difficulty]}15`, padding: "2px 8px", borderRadius: 20 }}>{q.difficulty}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 12, lineHeight: 1.4 }}>{q.title}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => setDetailQuestion(q)}
                      style={{ flex: 1, padding: "7px", borderRadius: 8, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer" }}>
                      View Details
                    </button>
                    <button onClick={() => startMock(q)}
                      style={{ flex: 1, padding: "7px", borderRadius: 8, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#3b82f6", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      <Play size={11} fill="#3b82f6" /> Practice
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: "16px 20px", textAlign: "center", borderTop: "1px solid var(--border)" }}>
              <button style={{ padding: "10px 24px", borderRadius: 10, background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 13, cursor: "pointer" }}>
                Search Bank
              </button>
            </div>
          </div>

          {/* Recent Sessions */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, overflow: "hidden", marginTop: 24 }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text-primary)" }}>Recent Session Reports</div>
              <button style={{ fontSize: 13, color: "#3b82f6", background: "none", border: "none", cursor: "pointer" }}>Full Session History</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 1, background: "var(--border)" }}>
              {interviewSessions.slice(0, 3).map(s => (
                <div key={s.id} style={{ padding: "16px 20px", background: "var(--bg-card)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.date}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20, background: s.status === "Mastered" ? "rgba(16,185,129,0.1)" : s.status === "Above Average" ? "rgba(59,130,246,0.1)" : "rgba(239,68,68,0.1)", color: s.status === "Mastered" ? "#10b981" : s.status === "Above Average" ? "#3b82f6" : "#ef4444" }}>{s.status}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)", marginBottom: 4 }}>{s.topic}</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text-primary)", marginBottom: 2 }}>{s.score}%</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 12 }}>Total Score</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => setFeedbackOpen(s)}
                      style={{ flex: 1, padding: "6px", borderRadius: 8, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 11, cursor: "pointer" }}>
                      Feedback
                    </button>
                    <button onClick={() => { setMockQuestion(ALL_QUESTIONS[0]); setMockOpen(true); }}
                      style={{ flex: 1, padding: "6px", borderRadius: 8, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", color: "#6366f1", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                      Replay
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Topic Breakdown */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>Topic Breakdown</div>
            </div>
            {Object.entries(topicStats).map(([topic, pct]) => (
              <div key={topic} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                  <span style={{ color: "var(--text-secondary)" }}>{topic}</span>
                  <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>{pct}%</span>
                </div>
                <div style={{ height: 6, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }}
                    style={{ height: "100%", background: pct >= 80 ? "#10b981" : pct >= 60 ? "#3b82f6" : "#f59e0b", borderRadius: 3 }} />
                </div>
              </div>
            ))}
            <button onClick={downloadAnalytics}
              style={{ width: "100%", marginTop: 8, padding: "9px", borderRadius: 10, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <Download size={13} /> Download Full Analytics PDF
            </button>
          </div>

          {/* Upcoming Mock */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
              <span style={{ padding: "3px 10px", borderRadius: 20, background: "rgba(59,130,246,0.1)", color: "#3b82f6", fontSize: 11, fontWeight: 700 }}>Upcoming Mock</span>
            </div>
            <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 44, borderRadius: 10, background: "#3b82f6", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white", padding: "6px 0" }}>
                <div style={{ fontSize: 9, fontWeight: 700 }}>OCT</div>
                <div style={{ fontSize: 18, fontWeight: 800 }}>24</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>System Design Simulation</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Thursday, 7:00 PM – 3:00 PM</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => toast.success("Mock session starting... Joining link opened!")}
                style={{ flex: 1, padding: "9px", borderRadius: 10, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#3b82f6", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                Join Link
              </button>
              <button onClick={() => setScheduleOpen(true)}
                style={{ flex: 1, padding: "9px", borderRadius: 10, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer" }}>
                Reschedule
              </button>
            </div>
          </div>

          {/* Company Intelligence */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>Company Intelligence</div>
            </div>
            {Object.keys(COMPANY_TIPS).map(company => (
              <div key={company} onClick={() => setCompanyOpen(company)}
                style={{ padding: "12px 20px", borderBottom: "1px solid var(--border)", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg-secondary)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                    {company === "Google" ? "G" : company === "Meta" ? "M" : "A"}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "var(--text-primary)" }}>{company}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>12 Shared Reports</div>
                  </div>
                </div>
                <ChevronRight size={14} color="var(--text-muted)" />
              </div>
            ))}
            <div style={{ padding: "12px 20px" }}>
              <button style={{ width: "100%", padding: "8px", borderRadius: 10, background: "transparent", border: "none", color: "#3b82f6", fontSize: 13, cursor: "pointer", fontWeight: 600 }}>
                See Top 100 Companies
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mock Interview Modal */}
      {mockOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: "100%", maxWidth: 680, background: "var(--bg-card)", borderRadius: 24, overflow: "hidden", border: "1px solid var(--border)" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "linear-gradient(135deg,rgba(59,130,246,0.08),transparent)" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 17, color: "var(--text-primary)" }}>Mock Interview</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Question {mockIdx + 1} of {ALL_QUESTIONS.length}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 700, color: timer > 180 ? "#ef4444" : "var(--text-secondary)" }}>
                  <Clock size={15} /> {formatTime(timer)}
                </div>
                <button onClick={endSession} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={20} /></button>
              </div>
            </div>
            {mockQuestion && (
              <div style={{ padding: "28px 28px 20px" }}>
                <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
                  <span style={{ padding: "3px 10px", borderRadius: 20, background: `${topicColor[mockQuestion.topic] || "#3b82f6"}15`, color: topicColor[mockQuestion.topic] || "#3b82f6", fontSize: 11, fontWeight: 700 }}>{mockQuestion.topic}</span>
                  <span style={{ padding: "3px 10px", borderRadius: 20, background: `${diffColor[mockQuestion.difficulty]}15`, color: diffColor[mockQuestion.difficulty], fontSize: 11, fontWeight: 700 }}>{mockQuestion.difficulty}</span>
                </div>
                <h2 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 20 }}>{mockQuestion.title}</h2>
                {mockQuestion.hints && (
                  <div style={{ marginBottom: 16, padding: "12px 16px", background: "rgba(59,130,246,0.06)", borderRadius: 10, border: "1px solid rgba(59,130,246,0.15)" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#3b82f6", marginBottom: 8 }}>HINTS</div>
                    {mockQuestion.hints.map((h, i) => <div key={i} style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 4 }}>• {h}</div>)}
                  </div>
                )}
                <textarea
                  value={mockAnswer}
                  onChange={e => setMockAnswer(e.target.value)}
                  placeholder="Type your answer here. Use STAR format for behavioral questions..."
                  style={{ width: "100%", height: 160, padding: "14px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 14, color: "var(--text-primary)", resize: "vertical", outline: "none", boxSizing: "border-box", lineHeight: 1.6 }}
                />
              </div>
            )}
            <div style={{ padding: "0 28px 24px", display: "flex", gap: 12 }}>
              <button onClick={nextQuestion} style={{ flex: 1, padding: "13px", borderRadius: 14, background: "linear-gradient(135deg,#3b82f6,#6366f1)", border: "none", color: "white", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                Next Question <ChevronRight size={16} />
              </button>
              <button onClick={endSession} style={{ padding: "13px 20px", borderRadius: 14, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 14, cursor: "pointer" }}>
                End Session
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Feedback Modal */}
      {feedbackOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: 480, background: "var(--bg-card)", borderRadius: 20, padding: "28px", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>Session Feedback</h3>
              <button onClick={() => setFeedbackOpen(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: "var(--text-primary)", marginBottom: 4 }}>{feedbackOpen.score}%</div>
            <div style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20 }}>{feedbackOpen.topic}</div>
            <div style={{ padding: "16px", background: "var(--bg-secondary)", borderRadius: 12, fontSize: 14, color: "var(--text-primary)", lineHeight: 1.7 }}>
              {feedbackOpen.feedback}
            </div>
            <button onClick={() => setFeedbackOpen(null)} style={{ marginTop: 20, width: "100%", padding: "12px", borderRadius: 12, background: "#3b82f6", border: "none", color: "white", fontWeight: 600, cursor: "pointer" }}>Close</button>
          </motion.div>
        </div>
      )}

      {/* Company Modal */}
      {companyOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: 480, background: "var(--bg-card)", borderRadius: 20, padding: "28px", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>{companyOpen} Interview Tips</h3>
              <button onClick={() => setCompanyOpen(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {COMPANY_TIPS[companyOpen].map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "12px", background: "var(--bg-secondary)", borderRadius: 10 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 8, background: "rgba(59,130,246,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#3b82f6", flexShrink: 0 }}>{i + 1}</div>
                  <p style={{ fontSize: 14, color: "var(--text-primary)", lineHeight: 1.5 }}>{tip}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setCompanyOpen(null)} style={{ marginTop: 20, width: "100%", padding: "12px", borderRadius: 12, background: "#3b82f6", border: "none", color: "white", fontWeight: 600, cursor: "pointer" }}>Got it!</button>
          </motion.div>
        </div>
      )}

      {/* Schedule Modal */}
      {scheduleOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: 420, background: "var(--bg-card)", borderRadius: 20, padding: "28px", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>Reschedule Mock Session</h3>
              <button onClick={() => setScheduleOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <label style={{ display: "block", fontSize: 13, color: "var(--text-muted)", marginBottom: 6 }}>Select Date & Time</label>
            <input type="datetime-local" value={scheduleDate} onChange={e => setScheduleDate(e.target.value)}
              style={{ width: "100%", padding: "10px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 14, color: "var(--text-primary)", outline: "none", boxSizing: "border-box", marginBottom: 20 }} />
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => { setScheduleOpen(false); toast.success(`Session rescheduled to ${scheduleDate || "new time"}!`); }}
                style={{ flex: 1, padding: "11px", borderRadius: 12, background: "#3b82f6", border: "none", color: "white", fontWeight: 600, cursor: "pointer" }}>Confirm</button>
              <button onClick={() => setScheduleOpen(false)}
                style={{ flex: 1, padding: "11px", borderRadius: 12, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Question Detail Modal */}
      {detailQuestion && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: 520, background: "var(--bg-card)", borderRadius: 20, padding: "28px", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <div style={{ display: "flex", gap: 8 }}>
                <span style={{ padding: "3px 10px", borderRadius: 20, background: `${topicColor[detailQuestion.topic] || "#3b82f6"}15`, color: topicColor[detailQuestion.topic] || "#3b82f6", fontSize: 11, fontWeight: 700 }}>{detailQuestion.topic}</span>
                <span style={{ padding: "3px 10px", borderRadius: 20, background: `${diffColor[detailQuestion.difficulty]}15`, color: diffColor[detailQuestion.difficulty], fontSize: 11, fontWeight: 700 }}>{detailQuestion.difficulty}</span>
              </div>
              <button onClick={() => setDetailQuestion(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>{detailQuestion.title}</h3>
            {detailQuestion.hints && (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Hints</div>
                {detailQuestion.hints.map((h, i) => (
                  <div key={i} style={{ padding: "10px 14px", background: "var(--bg-secondary)", borderRadius: 10, marginBottom: 6, fontSize: 13, color: "var(--text-primary)" }}>• {h}</div>
                ))}
              </div>
            )}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={() => { setDetailQuestion(null); startMock(detailQuestion); }}
                style={{ flex: 1, padding: "12px", borderRadius: 12, background: "linear-gradient(135deg,#3b82f6,#6366f1)", border: "none", color: "white", fontWeight: 600, cursor: "pointer" }}>Practice Now</button>
              <button onClick={() => setDetailQuestion(null)}
                style={{ flex: 1, padding: "12px", borderRadius: 12, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", cursor: "pointer" }}>Close</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
