import React, { useState } from 'react';
import { motion } from 'framer-motion';
import useStore from '../store/useStore';
import toast from 'react-hot-toast';
import {
  Briefcase, MapPin, Clock, ExternalLink, Bookmark, BookmarkCheck,
  Search, Filter, RefreshCw, Building2, Tag, TrendingUp, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const JobCard = ({ job, isSaved, onSave, onRemove, index }) => {
  const matchScore = job.matchPct || job.matchScore || 0;
  const matchColor = matchScore >= 80 ? '#10b981' : matchScore >= 60 ? '#f59e0b' : '#f43f5e';

  const timeAgo = (date) => {
    const days = Math.floor((Date.now() - new Date(date)) / 86400000);
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days}d ago`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      whileHover={{ y: -6, scale: 1.015, transition: { type: 'spring', stiffness: 350, damping: 20 } }}
      whileTap={{ scale: 0.98 }}
      style={{
        padding: '22px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 18,
        transition: 'border-color 0.2s, box-shadow 0.2s',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(59,130,246,0.15)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {/* Match score bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        height: 3, width: `${job.matchScore}%`,
        background: `linear-gradient(90deg, ${matchColor}, ${matchColor}80)`,
        borderRadius: '18px 18px 0 0',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginTop: 8 }}>
        <div style={{ flex: 1 }}>
          {/* Company logo placeholder */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: 'rgba(99,102,241,0.12)',
              border: '1px solid rgba(99,102,241,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 800,
              fontSize: '0.9rem', color: '#818cf8',
            }}>
              {job.company?.[0]?.toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{job.company}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{job.source}</div>
            </div>
          </div>

          <h3 style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, fontSize: '0.95rem', marginBottom: 10, lineHeight: 1.3 }}>
            {job.title}
          </h3>

          {/* Meta info */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
              <MapPin size={12} /> {job.location}
            </div>
            {job.salary && job.salary !== 'Not disclosed' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
                <TrendingUp size={12} /> {job.salary}
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-secondary)', fontSize: '0.78rem' }}>
              <Clock size={12} /> {timeAgo(job.postedAt)}
            </div>
            {job.remote && (
              <span style={{
                padding: '2px 8px', borderRadius: 100,
                background: 'rgba(16,185,129,0.1)', color: '#34d399',
                border: '1px solid rgba(16,185,129,0.2)',
                fontSize: '0.7rem', fontWeight: 600,
              }}>Remote</span>
            )}
              {(job.jobType || job.type) && (
              <span style={{
                padding: '2px 8px', borderRadius: 100,
                background: 'rgba(99,102,241,0.08)', color: '#818cf8',
                border: '1px solid rgba(99,102,241,0.15)',
                fontSize: '0.7rem', fontWeight: 500,
              }}>{job.jobType || job.type}</span>
            )}
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {(job.skills || job.tags || []).slice(0, 5).map(tag => (
              <span key={tag} style={{
                padding: '2px 8px', borderRadius: 6,
                background: 'rgba(139,92,246,0.08)', color: '#a78bfa',
                fontSize: '0.7rem', fontWeight: 500,
              }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, flexShrink: 0 }}>
          {/* Match Score */}
          <div style={{
            textAlign: 'center',
            padding: '8px 14px',
            background: `${matchColor}12`,
            border: `1px solid ${matchColor}30`,
            borderRadius: 10,
          }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: matchColor, fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', lineHeight: 1 }}>
              {matchScore}%
            </div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: 2 }}>Match</div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => isSaved ? onRemove(job.id) : onSave(job)}
              style={{
                width: 34, height: 34,
                borderRadius: 8,
                background: isSaved ? 'rgba(99,102,241,0.15)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${isSaved ? 'rgba(99,102,241,0.3)' : 'rgba(255,255,255,0.1)'}`,
                color: isSaved ? '#818cf8' : '#70708a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
              title={isSaved ? 'Remove from saved' : 'Save job'}
            >
              {isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            </button>
            <a
              href={job.url || `https://www.naukri.com/jobs?q=${encodeURIComponent(job.title)}&l=india`}
              target="_blank" rel="noopener noreferrer"
              style={{
                width: 34, height: 34,
                borderRadius: 8,
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.2)',
                color: '#34d399',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}
              title="Apply now"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Jobs() {
  const { jobs: allJobs, toggleBookmark } = useStore();
  const [search, setSearch] = useState('');
  const [filterBookmarked, setFilterBookmarked] = useState(false);
  const [sortBy, setSortBy] = useState('match');

  const handleToggleBookmark = (job) => {
    toggleBookmark(job.id);
    toast.success(job.bookmarked ? 'Removed from saved' : 'Job saved!');
  };

  const filteredJobs = allJobs
    .filter(job => {
      if (search) {
        const q = search.toLowerCase();
        return job.title?.toLowerCase().includes(q) || job.company?.toLowerCase().includes(q) || (job.skills || []).some(t => t.toLowerCase().includes(q));
      }
      return true;
    })
    .filter(job => filterBookmarked ? job.bookmarked : true)
    .sort((a, b) => sortBy === 'match' ? (b.matchPct || 0) - (a.matchPct || 0) : 0);

  return (
    <div style={{ padding: 'clamp(12px, 4vw, 28px) clamp(12px, 4vw, 28px) 80px', maxWidth: 1100 }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: window.innerWidth < 768 ? 20 : 32 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ fontWeight: 800, fontSize: 'clamp(1.3rem, 4vw, 2rem)', marginBottom: 6 }}>
                Job Recommendations
              </h1>
                  <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.8rem, 2vw, 0.875rem)' }}>Browse and save roles matching your profile.</p>
            </div>
            <button
              onClick={() => toast.success('Jobs refreshed!')}
              className="hide-on-mobile"
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '9px 18px', borderRadius: 10,
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.25)',
                color: '#60a5fa', cursor: 'pointer',
                fontWeight: 600, fontSize: '0.85rem',
                transition: 'background 0.2s',
              }}
            >
              <RefreshCw size={14} /> Refresh
            </button>
          </div>
        </motion.div>

        {/* Filters */}
            <div className="job-filters" style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
              {/* Search */}
              <div style={{ position: 'relative', flex: 1, minWidth: window.innerWidth < 768 ? '100%' : 200 }}>
                <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#60607a' }} />
                <input
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search jobs, companies, skills..."
                  style={{
                    width: '100%', padding: '11px 12px 11px 36px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 10, color: 'var(--text-primary)', fontSize: '0.875rem',
                    outline: 'none',
                  }}
                />
              </div>

              {/* Sort */}
              <select
                value={sortBy} onChange={e => setSortBy(e.target.value)}
                style={{
                  padding: '11px 14px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 10, color: 'var(--text-secondary)', fontSize: '0.875rem',
                  cursor: 'pointer', outline: 'none', flex: window.innerWidth < 768 ? 1 : 'initial',
                }}
              >
                <option value="match">Sort: Best Match</option>
                <option value="date">Sort: Newest</option>
              </select>

              {/* Bookmarked filter */}
              <button
                onClick={() => setFilterBookmarked(!filterBookmarked)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '10px 16px', borderRadius: 10, cursor: 'pointer',
                  background: filterBookmarked ? 'rgba(16,185,129,0.12)' : 'var(--bg-card)',
                  border: `1px solid ${filterBookmarked ? 'rgba(16,185,129,0.3)' : 'var(--border)'}`,
                  color: filterBookmarked ? '#34d399' : 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  transition: 'all 0.2s',
                }}
              >
                <Filter size={14} /> Saved Only
              </button>
            </div>

            {/* Count */}
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: 16 }}>
                {filteredJobs.length} jobs found
            </p>

            {/* Job Cards */}
            {filteredJobs.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 24px', color: '#7070a0' }}>
                <Briefcase size={40} color="#40405a" style={{ marginBottom: 16 }} />
                <p>No jobs match your current filters</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
                {filteredJobs.map((job, i) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isSaved={!!job.bookmarked}
                    onSave={handleToggleBookmark}
                    onRemove={() => handleToggleBookmark(job)}
                    index={i}
                  />
                ))}
              </div>
            )}
    </div>
  );
}
