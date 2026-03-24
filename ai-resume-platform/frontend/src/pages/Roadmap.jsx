import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import useStore from "../store/useStore";
import { Lock, Check, ChevronRight, ExternalLink, Flag, X, Star } from "lucide-react";

const CATEGORY_COLORS = {
  Frontend: "#3b82f6",
  Backend: "#10b981",
  DevOps: "#f59e0b",
  "AI/ML": "#8b5cf6",
};

const levelColor = { Beginner: "#10b981", Intermediate: "#f59e0b", Advanced: "#ef4444" };

export default function Roadmap() {
  const { roadmapNodes, selectedNode, setSelectedNode, markNodeComplete, updateNodeCheckpoint, getCareerReadiness } = useStore();
  const [filter, setFilter] = useState("All");
  const [reportOpen, setReportOpen] = useState(false);
  const [reportText, setReportText] = useState("");
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  React.useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const readiness = getCareerReadiness();
  const completedCount = roadmapNodes.filter(n => n.status === "completed").length;
  const level = readiness < 20 ? "Beginner" : readiness < 40 ? "Practitioner" : readiness < 60 ? "Architect" : readiness < 80 ? "Senior" : "Expert";

  const filtered = filter === "All"
    ? roadmapNodes
    : roadmapNodes.filter(n => n.category === filter);

  const viewportW = 750;
  const viewportH = 600;

  const handleNodeClick = (node) => {
    if (node.status === "locked") { toast("This node is locked. Complete prerequisites first.", { icon: "🔒" }); return; }
    setSelectedNode(node);
  };

  const handleMarkComplete = (nodeId) => {
    markNodeComplete(nodeId);
    toast.success("Node marked complete! 🎉");
    // Confetti simulation
    for (let i = 0; i < 5; i++) {
      setTimeout(() => toast("🎊", { duration: 600 }), i * 150);
    }
  };

  const handleCheckpoint = (nodeId, cpId, done) => {
    updateNodeCheckpoint(nodeId, cpId, done);
  };

  return (
    <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", height: isMobile ? "auto" : "calc(100vh - 64px - var(--bottom-nav-height))", overflow: "hidden", background: "var(--bg-primary)" }}>
      {/* Main roadmap area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: isMobile ? "visible" : "hidden" }}>
        {/* Header */}
        <div style={{ padding: isMobile ? "16px 12px 12px" : "20px 24px 16px", borderBottom: "1px solid var(--border)", background: "var(--bg-card)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 16 }}>
            <div style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 14, padding: "12px 20px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 2 }}>
                <span style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)" }}>{readiness}%</span>
                <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Career Readiness</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ flex: 1, height: 6, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${readiness}%` }} transition={{ duration: 1 }}
                    style={{ height: "100%", background: "linear-gradient(90deg,#3b82f6,#6366f1)", borderRadius: 3 }} />
                </div>
                <span style={{ fontSize: 11, color: "#3b82f6", fontWeight: 700, whiteSpace: "nowrap" }}>LEVEL {completedCount + 1}: {level.toUpperCase()}</span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["All", "Frontend", "Backend", "DevOps", "AI/ML"].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${filter === f ? (CATEGORY_COLORS[f] || "#3b82f6") : "var(--border)"}`, background: filter === f ? `${CATEGORY_COLORS[f] || "#3b82f6"}18` : "transparent", color: filter === f ? (CATEGORY_COLORS[f] || "#3b82f6") : "var(--text-secondary)", fontSize: 13, fontWeight: filter === f ? 600 : 400, cursor: "pointer" }}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Node Map */}
        <div style={{ flex: 1, overflow: "auto", position: "relative", background: "var(--bg-primary)" }}>
          <svg width={viewportW} height={viewportH} style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
            <defs>
              <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </radialGradient>
            </defs>
            {filtered.map(node =>
              node.connections?.map(targetId => {
                const target = filtered.find(n => n.id === targetId);
                if (!target) return null;
                return (
                  <line key={`${node.id}-${targetId}`}
                    x1={node.x + 60} y1={node.y + 30}
                    x2={target.x + 60} y2={target.y + 30}
                    stroke={node.status === "completed" ? "#3b82f6" : "var(--border)"}
                    strokeWidth={2} strokeDasharray={node.status === "locked" ? "6 4" : "none"} />
                );
              })
            )}
            {/* Draw path lines between sequential nodes */}
            {filtered.slice(0, -1).map((node, i) => {
              const next = filtered[i + 1];
              if (!next) return null;
              return (
                <path key={`path-${i}`}
                  d={`M ${node.x + 60} ${node.y + 30} C ${(node.x + next.x) / 2 + 60} ${node.y + 30}, ${(node.x + next.x) / 2 + 60} ${next.y + 30}, ${next.x + 60} ${next.y + 30}`}
                  fill="none" stroke="var(--border)" strokeWidth={2} strokeDasharray="6 4" />
              );
            })}
          </svg>

          <div style={{ position: "relative", minWidth: viewportW, minHeight: viewportH }}>
            {filtered.map(node => {
              const catColor = CATEGORY_COLORS[node.category] || "#3b82f6";
              const isSelected = selectedNode?.id === node.id;
              const isCompleted = node.status === "completed";
              const isActive = node.status === "active";
              const isLocked = node.status === "locked";
              return (
                <motion.div key={node.id}
                  whileHover={{ scale: isLocked ? 1 : 1.04 }}
                  onClick={() => handleNodeClick(node)}
                  style={{
                    position: "absolute",
                    left: node.x, top: node.y,
                    width: 140, cursor: isLocked ? "not-allowed" : "pointer",
                    opacity: isLocked ? 0.5 : 1,
                  }}>
                  <div style={{
                    background: isActive ? `linear-gradient(135deg,${catColor}15,${catColor}08)` : "var(--bg-card)",
                    border: `2px solid ${isSelected ? catColor : isCompleted ? "#10b981" : isActive ? catColor : "var(--border)"}`,
                    borderRadius: 16, padding: "14px 12px", textAlign: "center",
                    boxShadow: isActive ? `0 0 20px ${catColor}30` : "none",
                    transition: "all 0.2s",
                  }}>
                    <div style={{ fontSize: 20, marginBottom: 6 }}>
                      {isCompleted ? "✅" : isLocked ? "🔒" : isActive ? "⚡" : "📚"}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.3, marginBottom: 4 }}>{node.title}</div>
                    <div style={{ fontSize: 10, color: catColor, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{node.category}</div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{node.level} • {node.duration}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ x: 320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 320, opacity: 0 }}
            style={{ width: 320, background: "var(--bg-card)", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "auto" }}
          >
            <div style={{ padding: "18px 20px", borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ padding: "3px 10px", borderRadius: 20, background: `${CATEGORY_COLORS[selectedNode.category] || "#3b82f6"}18`, color: CATEGORY_COLORS[selectedNode.category] || "#3b82f6", fontSize: 11, fontWeight: 700 }}>
                  {selectedNode.category}
                </span>
                <button onClick={() => setSelectedNode(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={16} /></button>
              </div>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: "var(--text-primary)", marginBottom: 6 }}>{selectedNode.title}</h2>
              <div style={{ display: "flex", gap: 12, fontSize: 12, color: "var(--text-muted)" }}>
                <span>⏱ {selectedNode.duration}</span>
                <span style={{ color: levelColor[selectedNode.level] }}>★ {selectedNode.level}</span>
              </div>
            </div>

            <div style={{ padding: "18px 20px", flex: 1 }}>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 20 }}>{selectedNode.description}</p>

              {selectedNode.resources?.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Recommended Resources</div>
                  {selectedNode.resources.map((r, i) => (
                    <a key={i} href={r.url} target="_blank" rel="noopener noreferrer"
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "var(--bg-secondary)", borderRadius: 10, marginBottom: 6, textDecoration: "none", color: "var(--text-primary)", fontSize: 13, fontWeight: 500 }}>
                      <Star size={14} color="#f59e0b" />
                      <span style={{ flex: 1 }}>{r.name}</span>
                      <ExternalLink size={12} color="var(--text-muted)" />
                    </a>
                  ))}
                </div>
              )}

              {selectedNode.checkpoints?.length > 0 && (
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Key Checkpoints</div>
                  {selectedNode.checkpoints.map(cp => (
                    <label key={cp.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, cursor: "pointer" }}>
                      <div onClick={() => handleCheckpoint(selectedNode.id, cp.id, !cp.done)}
                        style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${cp.done ? "#10b981" : "var(--border)"}`, background: cp.done ? "#10b981" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, cursor: "pointer", transition: "all 0.2s" }}>
                        {cp.done && <Check size={10} color="white" />}
                      </div>
                      <span style={{ fontSize: 13, color: cp.done ? "var(--text-muted)" : "var(--text-primary)", textDecoration: cp.done ? "line-through" : "none" }}>{cp.text}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div style={{ padding: "16px 20px", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 8 }}>
              {selectedNode.status !== "completed" ? (
                <button onClick={() => handleMarkComplete(selectedNode.id)}
                  style={{ width: "100%", padding: "12px", borderRadius: 12, background: "linear-gradient(135deg,#3b82f6,#6366f1)", border: "none", color: "white", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <Check size={16} /> Mark as Complete ✨
                </button>
              ) : (
                <div style={{ padding: "12px", borderRadius: 12, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", textAlign: "center", color: "#10b981", fontWeight: 700, fontSize: 14 }}>
                  ✅ Completed!
                </div>
              )}
              <button onClick={() => setReportOpen(true)}
                style={{ width: "100%", padding: "9px", borderRadius: 12, background: "transparent", border: "1px solid var(--border)", color: "var(--text-muted)", fontSize: 12, cursor: "pointer" }}>
                <Flag size={12} style={{ marginRight: 6 }} />Report missing resource
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Report modal */}
      {reportOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: 400, background: "var(--bg-card)", borderRadius: 20, padding: "28px", border: "1px solid var(--border)" }}>
            <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 8, color: "var(--text-primary)" }}>Report Missing Resource</h3>
            <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>Let us know what resource would help you with this node.</p>
            <textarea value={reportText} onChange={e => setReportText(e.target.value)}
              placeholder="Describe the resource you'd like to see..."
              style={{ width: "100%", height: 100, padding: "10px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 13, color: "var(--text-primary)", resize: "none", outline: "none", boxSizing: "border-box" }} />
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button onClick={() => { setReportOpen(false); setReportText(""); toast.success("Report submitted! Thank you."); }}
                style={{ flex: 1, padding: "10px", borderRadius: 10, background: "#3b82f6", border: "none", color: "white", fontWeight: 600, cursor: "pointer" }}>Submit</button>
              <button onClick={() => setReportOpen(false)}
                style={{ flex: 1, padding: "10px", borderRadius: 10, background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
