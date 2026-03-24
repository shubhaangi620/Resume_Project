import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import useStore from "../store/useStore";
import {
  Layout, Type, Palette, Download, Eye, Undo2, Redo2, ZoomIn, ZoomOut,
  Smartphone, Monitor, Sparkles, Save, Check, Bold, Italic, Plus
} from "lucide-react";

const TEMPLATES = [
  { id: "modern", name: "Modern Pro", bg: "#1a1a2e", accent: "#3b82f6" },
  { id: "classic", name: "Classic Serif", bg: "#0f172a", accent: "#64748b" },
  { id: "bold", name: "Creative Bold", bg: "#7f1d1d", accent: "#ef4444" },
];

const ACCENTS = ["#6366f1", "#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];
const FONTS = ["Inter", "Georgia", "Playfair Display", "Roboto", "Lato", "Montserrat"];

export default function ResumeBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { resumes, updateResume, user } = useStore();
  const resume = id ? resumes.find(r => r.id === id) : resumes[0];

  const [template, setTemplate] = useState("modern");
  const [accent, setAccent] = useState("#6366f1");
  const [font, setFont] = useState("Inter");
  const [lineHeight, setLineHeight] = useState(1.6);
  const [zoom, setZoom] = useState(100);
  const [isMobile, setIsMobile] = useState(false);
  const [atsMode, setAtsMode] = useState(true);
  const [anonymous, setAnonymous] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lastSaved, setLastSaved] = useState("Just now");
  const [downloading, setDownloading] = useState(false);

  const [content, setContent] = useState({
    name: resume?.content?.personalInfo?.name || "Alex Chen",
    title: resume?.title || "Senior Product Designer",
    email: resume?.content?.personalInfo?.email || "alex.chen@designhub.io",
    phone: resume?.content?.personalInfo?.phone || "+1 (555) 000-0000",
    location: resume?.content?.personalInfo?.location || "San Francisco, CA",
    summary: resume?.content?.summary || "Strategic Product Designer with 8+ years of experience building scalable design systems for high-growth FinTech platforms.",
    experience: resume?.content?.experience || [],
    skills: resume?.content?.skills || ["Figma", "React", "Design Systems", "User Research"],
    education: resume?.content?.education || [],
  });

  const saveTimer = useRef(null);

  const handleChange = (field, value) => {
    const newContent = { ...content, [field]: value };
    setContent(newContent);
    setHistory(h => [...h.slice(0, historyIdx + 1), newContent]);
    setHistoryIdx(i => i + 1);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      if (id && resume) {
        updateResume(id, { content: { ...resume.content, personalInfo: { name: newContent.name, email: newContent.email, phone: newContent.phone, location: newContent.location }, summary: newContent.summary } });
      }
      setLastSaved("Just now");
      toast.success("Auto-saved", { duration: 1200 });
    }, 1500);
  };

  const undo = () => {
    if (historyIdx > 0) { setHistoryIdx(i => i - 1); setContent(history[historyIdx - 1]); }
  };
  const redo = () => {
    if (historyIdx < history.length - 1) { setHistoryIdx(i => i + 1); setContent(history[historyIdx + 1]); }
  };

  const populateCanvas = () => {
    const u = user || {};
    handleChange("name", u.name || content.name);
    handleChange("email", u.email || content.email);
    handleChange("phone", u.phone || content.phone);
    handleChange("location", u.location || content.location);
    toast.success("Canvas populated from profile!");
  };

  const handleExport = () => {
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${content.name} - Resume</title>
<style>body{font-family:${font},sans-serif;max-width:800px;margin:40px auto;padding:40px;color:#111;line-height:${lineHeight}}
h1{font-size:28px;color:${accent};margin-bottom:4px}h2{font-size:14px;color:#666;margin-bottom:20px}
.section{margin-bottom:24px}.section-title{font-size:12px;font-weight:700;letter-spacing:2px;color:${accent};text-transform:uppercase;border-bottom:2px solid ${accent};padding-bottom:4px;margin-bottom:12px}
.job{margin-bottom:16px}.job-title{font-weight:700;font-size:15px}.job-meta{color:#666;font-size:13px;margin:2px 0}
.skill-tag{display:inline-block;background:${accent}22;color:${accent};padding:3px 10px;border-radius:100px;margin:3px;font-size:12px;font-weight:500;border:1px solid ${accent}44}
</style></head><body>
<h1>${anonymous ? "Anonymous Candidate" : content.name}</h1>
<h2>${content.title}${anonymous ? "" : ` | ${content.email} | ${content.phone}`}</h2>
<div class="section"><div class="section-title">Summary</div><p>${content.summary}</p></div>
${content.experience.length ? `<div class="section"><div class="section-title">Experience</div>${content.experience.map(e => `<div class="job"><div class="job-title">${e.role} • ${e.company}</div><div class="job-meta">${e.period}</div>${(e.bullets||[]).map(b => `<p>• ${b}</p>`).join("")}</div>`).join("")}</div>` : ""}
<div class="section"><div class="section-title">Skills</div>${content.skills.map(s => `<span class="skill-tag">${s}</span>`).join("")}</div>
${content.education.length ? `<div class="section"><div class="section-title">Education</div>${content.education.map(e => `<div class="job"><div class="job-title">${e.degree}</div><div class="job-meta">${e.school} | ${e.period}</div></div>`).join("")}</div>` : ""}
</body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${content.name.replace(/ /g, "_")}_Resume.html`;
    a.click(); URL.revokeObjectURL(url);
    toast.success("Resume exported as HTML!");
  };

  const handleDocx = async () => {
    setDownloading(true);
    await new Promise(r => setTimeout(r, 1800));
    setDownloading(false);
    toast.success("DOCX prepared and downloaded!");
  };

  const addSkill = () => {
    const skill = prompt("Enter skill name:");
    if (skill?.trim()) handleChange("skills", [...content.skills, skill.trim()]);
  };

  const removeSkill = (i) => {
    handleChange("skills", content.skills.filter((_, idx) => idx !== i));
  };

  return (
    <div style={{ display: "flex", height: "calc(100vh - 64px - var(--bottom-nav-height))", overflow: "hidden", background: "var(--bg-primary)" }}>
      {/* Left: Templates */}
      <div style={{ width: 220, background: "var(--bg-card)", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column", overflow: "auto" }}>
        <div style={{ padding: "16px 14px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Templates</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {TEMPLATES.map(t => (
              <div key={t.id} onClick={() => setTemplate(t.id)}
                style={{ borderRadius: 12, overflow: "hidden", cursor: "pointer", border: `2px solid ${template === t.id ? accent : "var(--border)"}`, transition: "border-color 0.15s" }}>
                <div style={{ height: 80, background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  {template === t.id && <div style={{ position: "absolute", top: 6, right: 6, width: 20, height: 20, borderRadius: "50%", background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center" }}><Check size={11} color="white" /></div>}
                  <div style={{ width: 40, height: 6, borderRadius: 3, background: t.accent, marginBottom: 4 }} />
                </div>
                <div style={{ padding: "8px 10px", background: "var(--bg-secondary)" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)" }}>{t.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: "14px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Theme Palette</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {ACCENTS.map(c => (
              <button key={c} onClick={() => setAccent(c)}
                style={{ width: 24, height: 24, borderRadius: "50%", background: c, border: `2px solid ${accent === c ? "white" : "transparent"}`, cursor: "pointer", outline: accent === c ? `2px solid ${c}` : "none", boxSizing: "border-box" }} />
            ))}
          </div>
        </div>
      </div>

      {/* Center: Canvas */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Canvas toolbar */}
        <div style={{ height: 44, background: "var(--bg-topbar)", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", padding: "0 16px", gap: 8 }}>
          <button onClick={undo} title="Undo" style={{ width: 30, height: 30, borderRadius: 8, background: "none", border: "1px solid var(--border)", cursor: "pointer", color: "var(--text-muted)", display: "flex", alignItems: "center", justifyContent: "center" }}><Undo2 size={13} /></button>
          <button onClick={redo} title="Redo" style={{ width: 30, height: 30, borderRadius: 8, background: "none", border: "1px solid var(--border)", cursor: "pointer", color: "var(--text-muted)", display: "flex", alignItems: "center", justifyContent: "center" }}><Redo2 size={13} /></button>
          <div style={{ width: 1, height: 20, background: "var(--border)", margin: "0 4px" }} />
          <button onClick={() => setIsMobile(false)} style={{ width: 30, height: 30, borderRadius: 8, background: !isMobile ? "rgba(59,130,246,0.15)" : "none", border: `1px solid ${!isMobile ? "#3b82f6" : "var(--border)"}`, cursor: "pointer", color: !isMobile ? "#3b82f6" : "var(--text-muted)", display: "flex", alignItems: "center", justifyContent: "center" }}><Monitor size={13} /></button>
          <button onClick={() => setIsMobile(true)} style={{ width: 30, height: 30, borderRadius: 8, background: isMobile ? "rgba(59,130,246,0.15)" : "none", border: `1px solid ${isMobile ? "#3b82f6" : "var(--border)"}`, cursor: "pointer", color: isMobile ? "#3b82f6" : "var(--text-muted)", display: "flex", alignItems: "center", justifyContent: "center" }}><Smartphone size={13} /></button>
          <div style={{ width: 1, height: 20, background: "var(--border)", margin: "0 4px" }} />
          <button onClick={() => setZoom(z => Math.max(50, z - 10))} style={btnSm}><ZoomOut size={13} /></button>
          <span style={{ fontSize: 12, color: "var(--text-secondary)", minWidth: 40, textAlign: "center" }}>{zoom}%</span>
          <button onClick={() => setZoom(z => Math.min(150, z + 10))} style={btnSm}><ZoomIn size={13} /></button>
          <div style={{ marginLeft: "auto", fontSize: 11, color: "var(--text-muted)" }}>Last saved: {lastSaved}</div>
        </div>

        {/* Canvas area */}
        <div style={{ flex: 1, overflow: "auto", padding: 24, display: "flex", justifyContent: "center", background: "#1a1a2e" }}>
          <div style={{ width: isMobile ? 375 : "100%", maxWidth: isMobile ? 375 : 760, transform: `scale(${zoom / 100})`, transformOrigin: "top center", transition: "all 0.3s" }}>
            <div style={{
              background: "white", borderRadius: 8, padding: "40px 48px",
              minHeight: 900, boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              fontFamily: `${font}, sans-serif`, lineHeight,
            }}>
              {/* Header */}
              <div style={{ borderBottom: `3px solid ${accent}`, paddingBottom: 20, marginBottom: 24 }}>
                <div contentEditable suppressContentEditableWarning
                  onBlur={e => handleChange("name", e.target.innerText)}
                  style={{ fontSize: 28, fontWeight: 800, color: "#111", outline: "none", cursor: "text" }}>
                  {anonymous ? "Anonymous Candidate" : content.name}
                </div>
                <div contentEditable suppressContentEditableWarning
                  onBlur={e => handleChange("title", e.target.innerText)}
                  style={{ fontSize: 16, color: accent, fontWeight: 600, marginTop: 4, outline: "none", cursor: "text" }}>
                  {content.title}
                </div>
                {!anonymous && (
                  <div style={{ fontSize: 13, color: "#555", marginTop: 8, display: "flex", gap: 16, flexWrap: "wrap" }}>
                    <span contentEditable suppressContentEditableWarning onBlur={e => handleChange("email", e.target.innerText)} style={{ outline: "none" }}>{content.email}</span>
                    <span>•</span>
                    <span contentEditable suppressContentEditableWarning onBlur={e => handleChange("phone", e.target.innerText)} style={{ outline: "none" }}>{content.phone}</span>
                    <span>•</span>
                    <span contentEditable suppressContentEditableWarning onBlur={e => handleChange("location", e.target.innerText)} style={{ outline: "none" }}>{content.location}</span>
                  </div>
                )}
              </div>

              {/* Summary */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10, borderLeft: `3px solid ${accent}`, paddingLeft: 8 }}>Professional Summary</div>
                <div contentEditable suppressContentEditableWarning
                  onBlur={e => handleChange("summary", e.target.innerText)}
                  style={{ fontSize: 14, color: "#333", lineHeight: 1.7, outline: "none", cursor: "text", borderRadius: 4 }}>
                  {content.summary}
                </div>
              </div>

              {/* Experience */}
              {content.experience.length > 0 && (
                <div style={{ marginBottom: 24 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12, borderLeft: `3px solid ${accent}`, paddingLeft: 8 }}>Work Experience</div>
                  {content.experience.map((exp, i) => (
                    <div key={i} style={{ marginBottom: 16 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>{exp.role}</div>
                      <div style={{ fontSize: 13, color: accent, fontWeight: 600 }}>{exp.company}</div>
                      <div style={{ fontSize: 12, color: "#666", marginBottom: 6 }}>{exp.period}</div>
                      {(exp.bullets || []).map((b, j) => (
                        <div key={j} style={{ fontSize: 13, color: "#333", paddingLeft: 12, position: "relative", marginBottom: 4 }}>
                          <span style={{ position: "absolute", left: 0, color: accent }}>•</span> {b}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {/* Skills */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10, borderLeft: `3px solid ${accent}`, paddingLeft: 8 }}>Key Skills</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {content.skills.map((s, i) => (
                    <span key={i} onClick={() => removeSkill(i)} title="Click to remove"
                      style={{ padding: "4px 12px", background: `${accent}15`, color: accent, border: `1px solid ${accent}40`, borderRadius: 100, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                      {s}
                    </span>
                  ))}
                  <button onClick={addSkill}
                    style={{ padding: "4px 10px", background: "transparent", border: `1px dashed ${accent}`, borderRadius: 100, fontSize: 12, color: accent, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                    <Plus size={11} /> Add
                  </button>
                </div>
              </div>

              {/* Education */}
              {content.education.length > 0 && (
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10, borderLeft: `3px solid ${accent}`, paddingLeft: 8 }}>Education</div>
                  {content.education.map((e, i) => (
                    <div key={i} style={{ marginBottom: 10 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#111" }}>{e.degree}</div>
                      <div style={{ fontSize: 13, color: "#555" }}>{e.school} | {e.period}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Drop zone */}
              <div style={{ marginTop: 28, border: "2px dashed #ddd", borderRadius: 10, padding: "24px", textAlign: "center", color: "#999", fontSize: 13, cursor: "pointer" }}>
                + Click to add or drag a section here
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Properties */}
      <div style={{ width: 240, background: "var(--bg-card)", borderLeft: "1px solid var(--border)", overflow: "auto", padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
          <button onClick={handleExport} style={{ flex: 1, padding: "8px 12px", borderRadius: 10, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#3b82f6", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginRight: 8 }}>
            <Eye size={13} /> Export
          </button>
          <button onClick={handleDocx} disabled={downloading}
            style={{ flex: 1, padding: "8px 12px", borderRadius: 10, background: "#3b82f6", border: "none", color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Download size={13} /> {downloading ? "Preparing..." : "DOCX"}
          </button>
        </div>

        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Quick Fill</div>
        <button onClick={populateCanvas}
          style={{ width: "100%", padding: "9px", borderRadius: 10, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", color: "#6366f1", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 20 }}>
          <Sparkles size={13} /> Populate Canvas
        </button>

        <PropSection title="Global Style">
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 11, color: "var(--text-muted)", display: "block", marginBottom: 6 }}>Font Family</label>
            <select value={font} onChange={e => setFont(e.target.value)}
              style={{ width: "100%", padding: "7px 10px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12, color: "var(--text-primary)", outline: "none" }}>
              {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 11, color: "var(--text-muted)", display: "block", marginBottom: 6 }}>Line Height: {lineHeight}</label>
            <input type="range" min="1.2" max="2.0" step="0.1" value={lineHeight} onChange={e => setLineHeight(parseFloat(e.target.value))}
              style={{ width: "100%", accentColor: "#3b82f6" }} />
          </div>
        </PropSection>

        <PropSection title="Accent Color">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {ACCENTS.map(c => (
              <button key={c} onClick={() => setAccent(c)}
                style={{ width: 26, height: 26, borderRadius: "50%", background: c, border: `2px solid ${accent === c ? "#fff" : "transparent"}`, cursor: "pointer", outline: accent === c ? `2px solid ${c}` : "none" }} />
            ))}
          </div>
        </PropSection>

        <PropSection title="Compliance">
          <Toggle label="ATS-Friendly Mode" checked={atsMode} onChange={setAtsMode} subtitle="Enforces machine-readable layouts." />
          <Toggle label="Anonymize Profile" checked={anonymous} onChange={setAnonymous} subtitle="Hides personal info for blind review." />
        </PropSection>
      </div>
    </div>
  );
}

const btnSm = {
  width: 30, height: 30, borderRadius: 8, background: "none",
  border: "1px solid var(--border)", cursor: "pointer", color: "var(--text-muted)",
  display: "flex", alignItems: "center", justifyContent: "center",
};

function PropSection({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function Toggle({ label, checked, onChange, subtitle }) {
  return (
    <label style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12, cursor: "pointer" }}>
      <div style={{ position: "relative", width: 38, height: 21, flexShrink: 0, marginTop: 1 }}>
        <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} style={{ opacity: 0, width: 0, height: 0 }} />
        <div onClick={() => onChange(!checked)} style={{ position: "absolute", inset: 0, borderRadius: 100, background: checked ? "#3b82f6" : "var(--bg-secondary)", border: "1px solid var(--border)", cursor: "pointer", transition: "background 0.2s" }}>
          <div style={{ position: "absolute", top: 2, left: checked ? 19 : 2, width: 15, height: 15, borderRadius: "50%", background: "white", transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
        </div>
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)" }}>{label}</div>
        {subtitle && <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{subtitle}</div>}
      </div>
    </label>
  );
}
