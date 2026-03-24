import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import useStore from "../store/useStore";
import { Camera, Plus, X, Check, Eye, EyeOff, Trash2, Shield, Link, ChevronRight, Save } from "lucide-react";

const TABS = ["Profile", "Notifications", "Integrations", "Security", "Account"];

function ProfileScore({ pct }) {
  const r = 30, circ = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: 80, height: 80 }}>
      <svg width="80" height="80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="var(--border)" strokeWidth="6" />
        <circle cx="40" cy="40" r={r} fill="none" stroke="#3b82f6" strokeWidth="6"
          strokeDasharray={`${(pct / 100) * circ} ${circ}`} strokeLinecap="round"
          transform="rotate(-90 40 40)" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, color: "var(--text-primary)" }}>{pct}%</div>
    </div>
  );
}

export default function Settings() {
  const { user, updateUser } = useStore();
  const [tab, setTab] = useState("Profile");
  const [form, setForm] = useState({
    name: user?.name || "Alex Chen",
    email: user?.email || "alex.chen@designhub.io",
    phone: user?.phone || "+1 (555) 234-5678",
    location: user?.location || "San Francisco, CA",
    linkedin: user?.linkedin || "linkedin.com/in/alexchen",
    github: user?.github || "github.com/alexchen",
    portfolio: user?.portfolio || "alexchen.design",
    bio: user?.bio || "Product designer with 5+ years of experience crafting user-centric experiences.",
  });
  const [roles, setRoles] = useState(["Senior Product Designer", "UX Lead", "Design Manager"]);
  const [roleInput, setRoleInput] = useState("");
  const [salaryMin, setSalaryMin] = useState("90000");
  const [salaryMax, setSalaryMax] = useState("150000");
  const [workTypes, setWorkTypes] = useState(["Remote", "Hybrid"]);
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [notifs, setNotifs] = useState({ jobAlerts: true, analysisReports: true, careerTips: false });
  const [notifFreq, setNotifFreq] = useState("Weekly");
  const [dirty, setDirty] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const [faOpen, setFaOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [pwForm, setPwForm] = useState({ old: "", new1: "", new2: "" });
  const fileRef = useRef();
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const profileScore = Math.min(100, 60 + (form.phone ? 5 : 0) + (form.linkedin ? 5 : 0) + (form.github ? 5 : 0) + (form.portfolio ? 5 : 0) + (form.bio ? 10 : 0) + (roles.length > 0 ? 5 : 0) + (avatarUrl ? 5 : 0));

  const handleField = (k, v) => { setForm(f => ({ ...f, [k]: v })); setDirty(true); };
  const addRole = () => { if (roleInput.trim() && !roles.includes(roleInput.trim())) { setRoles(r => [...r, roleInput.trim()]); setRoleInput(""); setDirty(true); } };
  const removeRole = (r) => { setRoles(roles.filter(x => x !== r)); setDirty(true); };
  const toggleWorkType = (t) => { setWorkTypes(w => w.includes(t) ? w.filter(x => x !== t) : [...w, t]); setDirty(true); };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { setAvatarUrl(ev.target.result); setDirty(true); };
    reader.readAsDataURL(file);
  };

  const save = () => {
    if (!form.name.trim()) { toast.error("Name is required"); return; }
    if (!form.email.includes("@")) { toast.error("Enter a valid email"); return; }
    if (parseInt(salaryMin) >= parseInt(salaryMax)) { toast.error("Min salary must be less than max"); return; }
    updateUser?.({ ...form, roles, salaryMin, salaryMax, workTypes, avatarUrl });
    setDirty(false);
    toast.success("Settings saved successfully!");
  };

  const discard = () => {
    setForm({ name: user?.name || "Alex Chen", email: user?.email || "alex.chen@designhub.io", phone: user?.phone || "+1 (555) 234-5678", location: user?.location || "San Francisco, CA", linkedin: user?.linkedin || "linkedin.com/in/alexchen", github: user?.github || "github.com/alexchen", portfolio: user?.portfolio || "alexchen.design", bio: user?.bio || "Product designer with 5+ years of experience." });
    setDirty(false);
    toast("Changes discarded");
  };

  const changePw = () => {
    if (!pwForm.old) { toast.error("Enter your current password"); return; }
    if (pwForm.new1.length < 8) { toast.error("New password must be 8+ characters"); return; }
    if (pwForm.new1 !== pwForm.new2) { toast.error("Passwords don't match"); return; }
    setPwOpen(false); setPwForm({ old: "", new1: "", new2: "" });
    toast.success("Password changed successfully!");
  };

  const deleteAccount = () => {
    if (deleteConfirm !== "DELETE") { toast.error('Type "DELETE" to confirm'); return; }
    localStorage.clear();
    window.location.href = "/";
  };

  const InputField = ({ label, field, type = "text", placeholder }) => (
    <div>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
      <input type={type} value={form[field]} onChange={e => handleField(field, e.target.value)} placeholder={placeholder}
        style={{ width: "100%", padding: "10px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 14, color: "var(--text-primary)", outline: "none", boxSizing: "border-box" }} />
    </div>
  );

  return (
    <div style={{ padding: isMobile ? "12px 12px 80px" : "clamp(16px, 4vw, 28px) clamp(16px, 4vw, 28px) 80px", maxWidth: 900 }}>
      <div style={{ marginBottom: isMobile ? 16 : 24 }}>
        <h1 style={{ fontSize: isMobile ? 20 : 26, fontWeight: 800, color: "var(--text-primary)", marginBottom: 4 }}>Account Settings</h1>
        <p style={{ fontSize: isMobile ? 13 : 14, color: "var(--text-muted)" }}>Manage your profile, notifications, and security preferences.</p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: isMobile ? 20 : 28, borderBottom: "1px solid var(--border)", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "10px 14px", background: "none", border: "none", cursor: "pointer", fontWeight: tab === t ? 700 : 500, fontSize: 13, color: tab === t ? "#3b82f6" : "var(--text-secondary)", borderBottom: `2px solid ${tab === t ? "#3b82f6" : "transparent"}`, marginBottom: -1, borderRadius: "6px 6px 0 0", transition: "all 0.15s", whiteSpace: "nowrap", flexShrink: 0 }}>
            {t}
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {tab === "Profile" && (
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 220px", gap: isMobile ? 16 : 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? 16 : 20 }}>
            {/* Avatar */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: isMobile ? 12 : 16, padding: isMobile ? "16px" : "20px" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 16 }}>Profile Photo</div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ position: "relative" }}>
                  <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#6366f1)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "3px solid var(--border)" }}>
                    {avatarUrl ? <img src={avatarUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "white", fontWeight: 800, fontSize: 28 }}>A</span>}
                  </div>
                  <button onClick={() => fileRef.current?.click()}
                    style={{ position: "absolute", bottom: 0, right: 0, width: 24, height: 24, borderRadius: "50%", background: "#3b82f6", border: "2px solid var(--bg-card)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Camera size={11} color="white" />
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: "none" }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, color: "var(--text-primary)" }}>{form.name}</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 8 }}>{form.email}</div>
                  <button onClick={() => fileRef.current?.click()}
                    style={{ padding: "6px 14px", borderRadius: 8, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#3b82f6", fontSize: 12, cursor: "pointer", fontWeight: 600 }}>
                    Upload Photo
                  </button>
                </div>
              </div>
            </div>

            {/* Basic Info */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 16 }}>Basic Info</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <InputField label="Full Name" field="name" placeholder="Your name" />
                <InputField label="Email" field="email" type="email" placeholder="you@example.com" />
                <InputField label="Phone" field="phone" placeholder="+1 (555) 000-0000" />
                <InputField label="Location" field="location" placeholder="City, State" />
              </div>
              <div style={{ marginTop: 14 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Bio</label>
                <textarea value={form.bio} onChange={e => handleField("bio", e.target.value)} rows={3}
                  style={{ width: "100%", padding: "10px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 14, color: "var(--text-primary)", outline: "none", resize: "vertical", boxSizing: "border-box", lineHeight: 1.6 }} />
              </div>
            </div>

            {/* Online Presence */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 16 }}>Online Presence</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <InputField label="LinkedIn" field="linkedin" placeholder="linkedin.com/in/username" />
                <InputField label="GitHub" field="github" placeholder="github.com/username" />
                <div style={{ gridColumn: "1 / -1" }}>
                  <InputField label="Portfolio" field="portfolio" placeholder="yoursite.com" />
                </div>
              </div>
            </div>

            {/* Career Preferences */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px" }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 16 }}>Career Preferences</div>
              {/* Desired Roles */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>Desired Roles</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                  {roles.map(r => (
                    <span key={r} style={{ padding: "5px 12px", borderRadius: 20, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#3b82f6", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                      {r}
                      <button onClick={() => removeRole(r)} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", color: "#3b82f6" }}><X size={12} /></button>
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input value={roleInput} onChange={e => setRoleInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && addRole()}
                    placeholder="Add a role..." style={{ flex: 1, padding: "8px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, color: "var(--text-primary)", outline: "none" }} />
                  <button onClick={addRole} style={{ padding: "8px 14px", borderRadius: 8, background: "#3b82f6", border: "none", color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 600 }}>
                    <Plus size={14} /> Add
                  </button>
                </div>
              </div>
              {/* Salary */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>Salary Range (USD)</label>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <input type="number" value={salaryMin} onChange={e => { setSalaryMin(e.target.value); setDirty(true); }}
                    style={{ width: "45%", padding: "9px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 14, color: "var(--text-primary)", outline: "none" }} />
                  <span style={{ color: "var(--text-muted)" }}>—</span>
                  <input type="number" value={salaryMax} onChange={e => { setSalaryMax(e.target.value); setDirty(true); }}
                    style={{ width: "45%", padding: "9px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 14, color: "var(--text-primary)", outline: "none" }} />
                </div>
              </div>
              {/* Work Type */}
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>Work Type</label>
                <div style={{ display: "flex", gap: 10 }}>
                  {["Remote", "Hybrid", "On-site"].map(t => (
                    <button key={t} onClick={() => toggleWorkType(t)}
                      style={{ padding: "8px 20px", borderRadius: 20, border: `1.5px solid ${workTypes.includes(t) ? "#3b82f6" : "var(--border)"}`, background: workTypes.includes(t) ? "rgba(59,130,246,0.1)" : "transparent", color: workTypes.includes(t) ? "#3b82f6" : "var(--text-secondary)", fontSize: 13, fontWeight: workTypes.includes(t) ? 700 : 400, cursor: "pointer" }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Profile Score */}
          <div>
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px", position: "sticky", top: 24 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 16 }}>Profile Score</div>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
                <ProfileScore pct={profileScore} />
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", marginBottom: 16 }}>
                {profileScore >= 90 ? "Excellent profile!" : profileScore >= 70 ? "Good profile, keep going!" : "Complete your profile to stand out"}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
                {[
                  { label: "Photo", done: !!avatarUrl },
                  { label: "Bio", done: form.bio.length > 20 },
                  { label: "GitHub link", done: !!form.github },
                  { label: "Portfolio link", done: !!form.portfolio },
                  { label: "Desired roles", done: roles.length > 0 },
                ].map(item => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: item.done ? "var(--text-secondary)" : "var(--text-muted)" }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: item.done ? "rgba(16,185,129,0.15)" : "var(--bg-secondary)", border: `1px solid ${item.done ? "#10b981" : "var(--border)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {item.done ? <Check size={10} color="#10b981" /> : null}
                    </div>
                    {item.label}
                  </div>
                ))}
              </div>
              <button onClick={save}
                style={{ width: "100%", padding: "11px", borderRadius: 12, background: "linear-gradient(135deg,#3b82f6,#6366f1)", border: "none", color: "white", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
                <Save size={15} /> Save Changes
              </button>
              {dirty && (
                <button onClick={discard}
                  style={{ width: "100%", padding: "10px", borderRadius: 12, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 13, cursor: "pointer" }}>
                  Discard
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {tab === "Notifications" && (
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px", maxWidth: 600 }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text-primary)", marginBottom: 20 }}>Notification Preferences</div>
          {[
            { key: "jobAlerts", label: "Job Alerts", desc: "Get notified about new relevant job postings" },
            { key: "analysisReports", label: "Analysis Reports", desc: "Resume analysis complete notifications" },
            { key: "careerTips", label: "Career Tips", desc: "Weekly tips to improve your career trajectory" },
          ].map(item => (
            <div key={item.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid var(--border)" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>{item.label}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{item.desc}</div>
              </div>
              <button onClick={() => setNotifs(n => ({ ...n, [item.key]: !n[item.key] }))}
                style={{ width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer", background: notifs[item.key] ? "#3b82f6" : "var(--border)", position: "relative", transition: "background 0.2s" }}>
                <div style={{ position: "absolute", top: 3, left: notifs[item.key] ? 22 : 3, width: 18, height: 18, borderRadius: "50%", background: "white", transition: "left 0.2s" }} />
              </button>
            </div>
          ))}
          <div style={{ padding: "20px 0 8px" }}>
            <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)", marginBottom: 12 }}>Alert Frequency</div>
            <div style={{ display: "flex", gap: 10 }}>
              {["Daily", "Weekly", "Monthly"].map(f => (
                <button key={f} onClick={() => setNotifFreq(f)}
                  style={{ padding: "8px 20px", borderRadius: 20, border: `1.5px solid ${notifFreq === f ? "#3b82f6" : "var(--border)"}`, background: notifFreq === f ? "rgba(59,130,246,0.1)" : "transparent", color: notifFreq === f ? "#3b82f6" : "var(--text-secondary)", fontSize: 13, fontWeight: notifFreq === f ? 700 : 400, cursor: "pointer" }}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => toast.success("Notification preferences saved!")}
            style={{ marginTop: 24, padding: "12px 28px", borderRadius: 12, background: "linear-gradient(135deg,#3b82f6,#6366f1)", border: "none", color: "white", fontWeight: 700, cursor: "pointer" }}>
            Save Preferences
          </button>
        </div>
      )}

      {/* Integrations Tab */}
      {tab === "Integrations" && (
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px", maxWidth: 600 }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: "var(--text-primary)", marginBottom: 6 }}>Connected Integrations</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>Connect your accounts to enhance your profile and sync data.</div>
          {[
            { name: "LinkedIn", icon: "in", desc: "Sync your work history and connections", connected: true, color: "#0a66c2" },
            { name: "GitHub", icon: "gh", desc: "Showcase your repositories and contributions", connected: true, color: "#24292f" },
            { name: "Google Drive", icon: "📁", desc: "Import resumes and save analyses to Drive", connected: false, color: "#4285f4" },
            { name: "Notion", icon: "N", desc: "Export job notes and roadmap to Notion", connected: false, color: "#191919" },
          ].map(int => (
            <div key={int.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${int.color}15`, border: `1px solid ${int.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: int.color, fontSize: 16 }}>
                  {int.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>{int.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{int.desc}</div>
                </div>
              </div>
              <button onClick={() => toast.success(int.connected ? `${int.name} disconnected` : `Connecting to ${int.name}...`)}
                style={{ padding: "7px 16px", borderRadius: 10, border: `1px solid ${int.connected ? "var(--border)" : "#3b82f6"}`, background: int.connected ? "transparent" : "rgba(59,130,246,0.1)", color: int.connected ? "var(--text-secondary)" : "#3b82f6", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                {int.connected ? "Disconnect" : "Connect"}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Security Tab */}
      {tab === "Security" && (
        <div style={{ maxWidth: 600, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px" }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 4 }}>Password</div>
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>Last changed 3 months ago</div>
            <button onClick={() => setPwOpen(true)}
              style={{ padding: "10px 20px", borderRadius: 10, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", color: "#3b82f6", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Change Password
            </button>
          </div>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>Two-Factor Authentication</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>Add an extra layer of security to your account</div>
              </div>
              <button onClick={() => setFaOpen(true)}
                style={{ padding: "10px 20px", borderRadius: 10, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                Enable 2FA
              </button>
            </div>
          </div>
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: "24px" }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 4 }}>Active Sessions</div>
            {[
              { device: "MacBook Pro", location: "San Francisco, CA", current: true },
              { device: "iPhone 15", location: "San Francisco, CA", current: false },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, color: "var(--text-primary)", display: "flex", gap: 8, alignItems: "center" }}>
                    {s.device}
                    {s.current && <span style={{ padding: "2px 8px", borderRadius: 20, background: "rgba(16,185,129,0.1)", color: "#10b981", fontSize: 10, fontWeight: 700 }}>Current</span>}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.location}</div>
                </div>
                {!s.current && <button onClick={() => toast.success("Session revoked")} style={{ padding: "6px 12px", borderRadius: 8, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", fontSize: 12, cursor: "pointer" }}>Revoke</button>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Account Tab */}
      {tab === "Account" && (
        <div style={{ maxWidth: 600 }}>
          <div style={{ background: "var(--bg-card)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 16, padding: "24px" }}>
            <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
              <Trash2 size={20} color="#ef4444" />
              <div style={{ fontWeight: 700, fontSize: 15, color: "#ef4444" }}>Delete Account</div>
            </div>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, lineHeight: 1.6 }}>
              This will permanently delete your account and all associated data including resumes, analyses, and job data. This action <strong>cannot be undone</strong>.
            </p>
            <button onClick={() => setDeleteOpen(true)}
              style={{ padding: "11px 24px", borderRadius: 12, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
              Delete My Account
            </button>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {pwOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: 420, background: "var(--bg-card)", borderRadius: 20, padding: "28px", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>Change Password</h3>
              <button onClick={() => setPwOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            {[
              { key: "old", label: "Current Password", show: showOld, setShow: setShowOld },
              { key: "new1", label: "New Password", show: showNew, setShow: setShowNew },
              { key: "new2", label: "Confirm New Password", show: showNew, setShow: setShowNew },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 14 }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", marginBottom: 6 }}>{f.label}</label>
                <div style={{ position: "relative" }}>
                  <input type={f.show ? "text" : "password"} value={pwForm[f.key]} onChange={e => setPwForm(p => ({ ...p, [f.key]: e.target.value }))}
                    style={{ width: "100%", padding: "10px 40px 10px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 14, color: "var(--text-primary)", outline: "none", boxSizing: "border-box" }} />
                  <button onClick={() => f.setShow(s => !s)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                    {f.show ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={changePw} style={{ flex: 1, padding: "12px", borderRadius: 12, background: "#3b82f6", border: "none", color: "white", fontWeight: 700, cursor: "pointer" }}>Update Password</button>
              <button onClick={() => setPwOpen(false)} style={{ flex: 1, padding: "12px", borderRadius: 12, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* 2FA Modal */}
      {faOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: 420, background: "var(--bg-card)", borderRadius: 20, padding: "28px", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: "var(--text-primary)" }}>Enable 2FA</h3>
              <button onClick={() => setFaOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <Shield size={48} color="#10b981" />
              <p style={{ fontSize: 14, color: "var(--text-secondary)", margin: "16px 0 24px", lineHeight: 1.6 }}>
                Scan the QR code with your authenticator app (Google Authenticator, Authy) to enable two-factor authentication.
              </p>
              <div style={{ width: 100, height: 100, margin: "0 auto 20px", background: "var(--bg-secondary)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>📱</div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => { setFaOpen(false); toast.success("2FA enabled successfully!"); }}
                style={{ flex: 1, padding: "12px", borderRadius: 12, background: "#10b981", border: "none", color: "white", fontWeight: 700, cursor: "pointer" }}>Activate 2FA</button>
              <button onClick={() => setFaOpen(false)} style={{ flex: 1, padding: "12px", borderRadius: 12, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Account Modal */}
      {deleteOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ width: 440, background: "var(--bg-card)", borderRadius: 20, padding: "28px", border: "1px solid rgba(239,68,68,0.3)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: "#ef4444" }}>Delete Account</h3>
              <button onClick={() => setDeleteOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><X size={18} /></button>
            </div>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 20, lineHeight: 1.6 }}>
              This action is <strong>permanent and irreversible</strong>. All data will be deleted. Type <strong style={{ color: "#ef4444" }}>DELETE</strong> to confirm.
            </p>
            <input value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)} placeholder='Type "DELETE"'
              style={{ width: "100%", padding: "10px 14px", background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 10, fontSize: 14, color: "#ef4444", outline: "none", boxSizing: "border-box", letterSpacing: 2, marginBottom: 16 }} />
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={deleteAccount}
                disabled={deleteConfirm !== "DELETE"}
                style={{ flex: 1, padding: "12px", borderRadius: 12, background: deleteConfirm === "DELETE" ? "#ef4444" : "rgba(239,68,68,0.15)", border: "none", color: deleteConfirm === "DELETE" ? "white" : "#ef444460", fontWeight: 700, cursor: deleteConfirm === "DELETE" ? "pointer" : "not-allowed" }}>
                Delete Forever
              </button>
              <button onClick={() => setDeleteOpen(false)} style={{ flex: 1, padding: "12px", borderRadius: 12, background: "transparent", border: "1px solid var(--border)", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
