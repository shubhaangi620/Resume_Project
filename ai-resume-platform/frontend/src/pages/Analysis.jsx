import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import useStore from '../store/useStore';
import { resumeAPI } from '../services/api';
import {
  CheckCircle2, XCircle, AlertCircle, Code, Lightbulb,
  TrendingUp, Award, Briefcase, ChevronRight, ArrowLeft,
  Star, Zap, Target, BookOpen
} from 'lucide-react';

const ScoreCircle = ({ score, size = 120, strokeWidth = 10, label }) => {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 75 ? '#10b981' : score >= 50 ? '#f59e0b' : '#f43f5e';

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size/2} cy={size/2} r={r}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
          strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ filter: `drop-shadow(0 0 8px ${color}60)` }}
        />
        <text x="50%" y="44%" dominantBaseline="middle" textAnchor="middle"
          style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 800, fontSize: size * 0.22, fill: color }}>
          {score}
        </text>
        <text x="50%" y="68%" dominantBaseline="middle" textAnchor="middle"
          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: size * 0.12, fill: '#70708a' }}>
          /100
        </text>
      </svg>
      {label && <p style={{ color: '#70708a', fontSize: '0.78rem', marginTop: 4 }}>{label}</p>}
    </div>
  );
};

const priorityColor = { High: '#f43f5e', Medium: '#f59e0b', Low: '#10b981' };
const difficultyColor = { Beginner: '#10b981', Intermediate: '#f59e0b', Advanced: '#f43f5e' };

export default function Analysis() {
  const { id } = useParams();
  const { resumes } = useStore();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const isMongoId = /^[0-9a-f]{24}$/i.test(id);

    if (isMongoId) {
      // Fetch real analysis from backend
      resumeAPI.getOne(id)
        .then(res => {
          const r = res.data.resume;
          setResume({ originalName: r.originalName, analysis: r.analysis });
        })
        .catch(() => toast.error('Failed to load analysis'))
        .finally(() => setLoading(false));
    } else {
      // Fall back to Zustand mock store
      const found = resumes.find(r => r.id === id);
      if (found) {
        // Normalise field names between mock and real API shapes
        const a = found.analysis || {};
        setResume({
          originalName: found.originalName || found.title || found.fileName || 'Resume',
          analysis: {
            overallScore: a.overallScore || found.score || 80,
            atsScore: a.atsScore || a.jdMatchScore || 75,
            experienceLevel: a.experienceLevel || 'Mid-level',
            techStack: a.techStack || [],
            careerPathSuggestion: a.careerPathSuggestion || '',
            targetRoles: a.targetRoles || [],
            strengths: a.strengths || [],
            weaknesses: a.weaknesses || [],
            missingSkills: a.missingSkills || [],
            formattingFeedback: a.formattingFeedback || [],
            improvements: (a.improvements || []).map(i => ({
              category: i.category || 'General',
              suggestion: i.suggestion || i.text || '',
              priority: i.priority || 'Medium',
            })),
            projectRecommendations: a.projectRecommendations || [],
          },
        });
      } else {
        toast.error('Resume not found');
      }
      setLoading(false);
    }
  }, [id, resumes]);

  if (loading) {
    return (
      <div style={{ padding: '60px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <svg width="50" height="50" viewBox="0 0 50 50" style={{ animation: 'spin 0.8s linear infinite', marginBottom: 16 }}>
            <circle cx="25" cy="25" r="20" fill="none" stroke="url(#g)" strokeWidth="3" strokeDasharray="80 120" strokeLinecap="round" />
            <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#6366f1"/><stop offset="100%" stopColor="#8b5cf6"/></linearGradient></defs>
          </svg>
          <p style={{ color: '#7070a0' }}>Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (!resume) return null;
  const a = resume.analysis;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'improvements', label: 'Improvements', icon: Target },
    { id: 'projects', label: 'Projects', icon: Code },
    { id: 'skills', label: 'Skills', icon: Zap },
  ];

  const isMobile = window.innerWidth < 768;

  return (
    <div style={{ padding: isMobile ? '12px 12px 80px' : 'clamp(16px, 4vw, 28px) clamp(16px, 4vw, 28px) 80px', maxWidth: 1100 }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

        {/* Back */}
        <Link to="/dashboard" style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          color: '#7070a0', textDecoration: 'none', fontSize: '0.875rem', marginBottom: isMobile ? 16 : 28,
          transition: 'color 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.color = '#f0f0ff'}
          onMouseLeave={e => e.currentTarget.style.color = '#7070a0'}
        >
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>

        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="analysis-header-grid"
          style={{
            padding: isMobile ? '20px' : '32px',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.06))',
            border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: isMobile ? 16 : 24,
            marginBottom: isMobile ? 20 : 28,
          }}
        >
          <div className="analysis-score-row" style={{ display: 'flex', alignItems: 'flex-start', gap: isMobile ? 16 : 28, flexWrap: 'wrap' }}>
            {/* Scores */}
            <div style={{ display: 'flex', gap: isMobile ? 16 : 20, flexWrap: 'wrap', justifyContent: isMobile ? 'center' : 'flex-start' }}>
              <ScoreCircle score={a.overallScore || 0} label="Overall Score" size={isMobile ? 100 : 120} strokeWidth={isMobile ? 8 : 10} />
              <ScoreCircle score={a.atsScore || 0} label="ATS Score" size={isMobile ? 90 : 100} strokeWidth={8} />
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: isMobile ? '100%' : 260 }}>
              <h1 style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 800, fontSize: isMobile ? '1.2rem' : '1.3rem', marginBottom: 8 }}>
                {resume.originalName}
              </h1>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                <span style={{
                  padding: '4px 12px', borderRadius: 100,
                  background: 'rgba(6,182,212,0.12)', color: '#22d3ee',
                  border: '1px solid rgba(6,182,212,0.25)',
                  fontSize: '0.78rem', fontWeight: 600, fontFamily: 'Plus Jakarta Sans, Inter, sans-serif',
                }}>
                  {a.experienceLevel}
                </span>
              </div>

              {/* Tech Stack */}
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                {a.techStack?.map(skill => (
                  <span key={skill} style={{
                    padding: '3px 10px', borderRadius: 100,
                    background: 'rgba(99,102,241,0.12)', color: '#818cf8',
                    border: '1px solid rgba(99,102,241,0.2)',
                    fontSize: '0.72rem', fontWeight: 500,
                  }}>{skill}</span>
                ))}
              </div>

              {a.careerPathSuggestion && (
                <p style={{
                  color: '#a0a0c0', fontSize: isMobile ? '0.8rem' : '0.875rem', lineHeight: 1.7,
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 10, borderLeft: '3px solid #6366f1',
                }}>
                  {a.careerPathSuggestion}
                </p>
              )}
            </div>
          </div>

          {/* Target Roles */}
          {a.targetRoles?.length > 0 && (
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p style={{ color: '#70708a', fontSize: '0.78rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
                Recommended Job Titles
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {a.targetRoles.map(role => (
                  <span key={role} style={{
                    display: 'flex', alignItems: 'center', gap: 5,
                    padding: '5px 12px', borderRadius: 8,
                    background: 'rgba(245,158,11,0.1)', color: '#fbbf24',
                    border: '1px solid rgba(245,158,11,0.2)',
                    fontSize: '0.78rem', fontWeight: 500,
                  }}>
                    <Briefcase size={11} /> {role}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'var(--bg-card)', padding: 6, borderRadius: 14, border: '1px solid rgba(99,102,241,0.1)' }}>
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)} style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
              padding: '10px',
              borderRadius: 10, border: 'none', cursor: 'pointer',
              background: activeTab === id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
              color: activeTab === id ? 'white' : '#70708a',
              fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 600, fontSize: '0.85rem',
              transition: 'all 0.2s',
              boxShadow: activeTab === id ? '0 4px 15px rgba(99,102,241,0.3)' : 'none',
            }}>
              <Icon size={14} /> <span className="hide-sm">{label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
              {/* Strengths */}
              <div style={{ padding: '24px', background: 'var(--bg-card)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                  <CheckCircle2 size={18} color="#10b981" />
                  <h3 style={{ fontWeight: 700, color: '#10b981' }}>Strengths</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {a.strengths?.map((s, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(16,185,129,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                        <Star size={10} color="#10b981" />
                      </div>
                      <p style={{ color: '#a0a0c0', fontSize: '0.875rem', lineHeight: 1.6 }}>{s}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weaknesses */}
              <div style={{ padding: '24px', background: 'var(--bg-card)', border: '1px solid rgba(244,63,94,0.15)', borderRadius: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                  <XCircle size={18} color="#f43f5e" />
                  <h3 style={{ fontWeight: 700, color: '#f43f5e' }}>Weaknesses</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {a.weaknesses?.map((w, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(244,63,94,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                        <AlertCircle size={10} color="#f43f5e" />
                      </div>
                      <p style={{ color: '#a0a0c0', fontSize: '0.875rem', lineHeight: 1.6 }}>{w}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing Skills */}
              <div style={{ padding: '24px', background: 'var(--bg-card)', border: '1px solid rgba(245,158,11,0.15)', borderRadius: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                  <AlertCircle size={18} color="#f59e0b" />
                  <h3 style={{ fontWeight: 700, color: '#f59e0b' }}>Missing Skills</h3>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {a.missingSkills?.map(skill => (
                    <span key={skill} style={{
                      padding: '5px 12px', borderRadius: 8,
                      background: 'rgba(245,158,11,0.1)', color: '#fbbf24',
                      border: '1px solid rgba(245,158,11,0.2)',
                      fontSize: '0.78rem', fontWeight: 500,
                    }}>{skill}</span>
                  ))}
                </div>
              </div>

              {/* Formatting */}
              <div style={{ padding: '24px', background: 'var(--bg-card)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                  <BookOpen size={18} color="#818cf8" />
                  <h3 style={{ fontWeight: 700, color: '#818cf8' }}>ATS & Formatting</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {a.formattingFeedback?.map((f, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span style={{ color: '#818cf8', fontSize: '0.85rem' }}>→</span>
                      <p style={{ color: '#a0a0c0', fontSize: '0.875rem', lineHeight: 1.6 }}>{f}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* IMPROVEMENTS TAB */}
          {activeTab === 'improvements' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {a.improvements?.sort((a, b) => {
                const order = { High: 0, Medium: 1, Low: 2 };
                return order[a.priority] - order[b.priority];
              }).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ x: 5, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    padding: '20px 24px',
                    background: 'var(--bg-card)',
                    border: `1px solid ${priorityColor[item.priority]}20`,
                    borderLeft: `3px solid ${priorityColor[item.priority]}`,
                    borderRadius: 14,
                    cursor: 'default',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span style={{
                      padding: '3px 10px', borderRadius: 100,
                      background: `${priorityColor[item.priority]}15`,
                      color: priorityColor[item.priority],
                      border: `1px solid ${priorityColor[item.priority]}30`,
                      fontSize: '0.72rem', fontWeight: 700,
                    }}>{item.priority}</span>
                    <span style={{ color: '#818cf8', fontWeight: 600, fontSize: '0.85rem' }}>
                      {item.category}
                    </span>
                  </div>
                  <p style={{ color: '#c0c0e0', fontSize: '0.875rem', lineHeight: 1.7 }}>{item.suggestion}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
              {a.projectRecommendations?.map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  style={{
                    padding: '24px',
                    background: 'var(--bg-card)',
                    border: '1px solid rgba(99,102,241,0.12)',
                    borderRadius: 20,
                    transition: 'border-color 0.2s',
                  }}
                  whileHover={{ y: -5, scale: 1.015, transition: { type: 'spring', stiffness: 350, damping: 18 } }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                    <span style={{
                      padding: '3px 10px', borderRadius: 100,
                      background: `${difficultyColor[project.difficulty]}15`,
                      color: difficultyColor[project.difficulty],
                      border: `1px solid ${difficultyColor[project.difficulty]}30`,
                      fontSize: '0.72rem', fontWeight: 700,
                    }}>{project.difficulty}</span>
                  </div>

                  <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 10 }}>
                    {project.title}
                  </h3>
                  <p style={{ color: '#7070a0', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: 16 }}>
                    {project.description}
                  </p>

                  {/* Tech Stack for project */}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                    {project.techStack?.map(t => (
                      <span key={t} style={{
                        padding: '2px 8px', borderRadius: 6,
                        background: 'rgba(99,102,241,0.1)', color: '#818cf8',
                        fontSize: '0.72rem', fontWeight: 500,
                      }}>{t}</span>
                    ))}
                  </div>

                  {project.impact && (
                    <div style={{
                      padding: '10px 14px',
                      background: 'rgba(16,185,129,0.06)',
                      border: '1px solid rgba(16,185,129,0.15)',
                      borderRadius: 10,
                    }}>
                      <p style={{ color: '#34d399', fontSize: '0.78rem', lineHeight: 1.6 }}>
                        💼 {project.impact}
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}

          {/* SKILLS TAB */}
          {activeTab === 'skills' && (
            <div>
              <div style={{ padding: '28px', background: 'var(--bg-card)', border: '1px solid rgba(99,102,241,0.12)', borderRadius: 20, marginBottom: 20 }}>
                <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Detected Tech Stack</h3>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {a.techStack?.map(skill => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.05 }}
                      style={{
                        padding: '6px 14px', borderRadius: 10,
                        background: 'rgba(99,102,241,0.1)', color: '#818cf8',
                        border: '1px solid rgba(99,102,241,0.25)',
                        fontSize: '0.85rem', fontWeight: 500, cursor: 'default',
                      }}
                    >{skill}</motion.span>
                  ))}
                </div>
              </div>

              <div style={{ padding: '28px', background: 'var(--bg-card)', border: '1px solid rgba(245,158,11,0.12)', borderRadius: 20 }}>
                <h3 style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, marginBottom: 20, color: '#fbbf24' }}>Skills to Add</h3>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {a.missingSkills?.map(skill => (
                    <span key={skill} style={{
                      padding: '6px 14px', borderRadius: 10,
                      background: 'rgba(245,158,11,0.08)', color: '#fbbf24',
                      border: '1px solid rgba(245,158,11,0.2)',
                      fontSize: '0.85rem', fontWeight: 500,
                    }}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Find Jobs CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          style={{ marginTop: 32 }}
        >
          <Link to="/jobs" style={{ textDecoration: 'none' }}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '20px 28px',
              background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(6,182,212,0.06))',
              border: '1px solid rgba(16,185,129,0.2)',
              borderRadius: 18, flexWrap: 'wrap', gap: 16,
              transition: 'border-color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(16,185,129,0.4)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(16,185,129,0.2)'}
            >
              <div>
                <h3 style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, marginBottom: 6 }}>
                  Find Jobs Matching Your Skills
                </h3>
                <p style={{ color: '#7070a0', fontSize: '0.875rem' }}>
                  Based on your tech stack: {a.techStack?.slice(0, 3).join(', ')}...
                </p>
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '10px 22px',
                background: 'linear-gradient(135deg, #10b981, #06b6d4)',
                borderRadius: 10, color: 'white',
                fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, fontSize: '0.875rem',
                boxShadow: '0 4px 15px rgba(16,185,129,0.3)',
              }}>
                <Briefcase size={15} /> Find Jobs <ChevronRight size={14} />
              </div>
            </div>
          </Link>
        </motion.div>
      <style>{`@media (max-width: 500px) { .hide-sm { display: none; } }`}</style>
    </div>
  );
}
