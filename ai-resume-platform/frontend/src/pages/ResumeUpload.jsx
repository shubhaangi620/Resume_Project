import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import toast from 'react-hot-toast';
import { resumeAPI } from '../services/api';
import { Upload, FileText, X, CheckCircle2, BrainCircuit, Zap, AlertTriangle } from 'lucide-react';

const steps = [
  { icon: Upload, label: 'Uploading resume...', color: '#6366f1' },
  { icon: FileText, label: 'Extracting text content...', color: '#8b5cf6' },
  { icon: BrainCircuit, label: 'Claude AI is analyzing your resume...', color: '#06b6d4' },
  { icon: Zap, label: 'Generating recommendations...', color: '#10b981' },
  { icon: CheckCircle2, label: 'Analysis complete!', color: '#10b981' },
];

export default function ResumeUpload() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState('');
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  React.useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const onDrop = useCallback((accepted, rejected) => {
    setError('');
    if (rejected.length > 0) {
      const err = rejected[0].errors[0];
      if (err.code === 'file-too-large') setError('File too large. Max 5MB allowed.');
      else if (err.code === 'file-invalid-type') setError('Only PDF files are supported.');
      else setError(err.message);
      return;
    }
    if (accepted.length > 0) setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'text/plain': ['.txt'] },
    maxSize: 5 * 1024 * 1024,
    multiple: false,
  });

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setCurrentStep(0);
    setError('');

    // Real-time progress updates - advance visual steps while API call runs
    const stepInterval = setInterval(() => {
      setCurrentStep(prev => (prev < steps.length - 2 ? prev + 1 : prev));
    }, 2800);

    try {
      const formData = new FormData();
      formData.append('resume', file);
      
      // Show real-time progress
      toast.loading('Uploading resume...', { id: 'upload', duration: Infinity });
      const res = await resumeAPI.upload(formData);

      clearInterval(stepInterval);
      setCurrentStep(steps.length - 1);
      toast.success('Resume analyzed successfully!', { id: 'upload' });
      
      // Real-time navigation to results
      setTimeout(() => navigate(`/analysis/${res.data.resumeId}`), 600);
    } catch (err) {
      clearInterval(stepInterval);
      setUploading(false);
      const msg = err.response?.data?.error || 'Upload failed. Please try again.';
      setError(msg);
      toast.error(msg, { id: 'upload' });
    }
  };

  return (
    <div style={{ padding: isMobile ? '12px 12px 80px' : 'clamp(16px, 4vw, 28px) clamp(16px, 4vw, 28px) 80px' }}>
      <div style={{ maxWidth: 620, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ textAlign: 'center', marginBottom: isMobile ? 28 : 40 }}>
            <div style={{
              width: isMobile ? 48 : 56, 
              height: isMobile ? 48 : 56,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: isMobile ? 12 : 16, 
              margin: isMobile ? '0 auto 16px' : '0 auto 20px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 30px rgba(99,102,241,0.4)',
            }}>
              <Upload size={isMobile ? 22 : 26} color="white" />
            </div>
            <h1 style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 800, fontSize: isMobile ? '1.5rem' : '2rem', marginBottom: 12 }}>
              Upload Your Resume
            </h1>
            <p style={{ color: '#7070a0', lineHeight: 1.6, fontSize: isMobile ? '0.875rem' : '1rem' }}>
              Our AI will analyze your resume in real-time and provide detailed feedback,<br className="hide-on-mobile" />
              missing skills, and personalized recommendations.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!uploading ? (
              <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {/* Dropzone */}
                <div
                  {...getRootProps()}
                  style={{
                    border: `2px dashed ${isDragActive ? '#6366f1' : file ? '#10b981' : 'rgba(99,102,241,0.3)'}`,
                    borderRadius: 20,
                    padding: '56px 32px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: isDragActive
                      ? 'rgba(99,102,241,0.08)'
                      : file
                        ? 'rgba(16,185,129,0.05)'
                        : 'rgba(99,102,241,0.03)',
                    transition: 'all 0.3s',
                    marginBottom: 16,
                  }}
                >
                  <input {...getInputProps()} />

                  <AnimatePresence mode="wait">
                    {file ? (
                      <motion.div key="file" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                        <CheckCircle2 size={48} color="#10b981" style={{ marginBottom: 16 }} />
                        <p style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: 8, color: '#10b981' }}>
                          {file.name}
                        </p>
                        <p style={{ color: '#7070a0', fontSize: '0.85rem' }}>
                          {(file.size / 1024).toFixed(1)} KB — Ready to analyze
                        </p>
                      </motion.div>
                    ) : isDragActive ? (
                      <motion.div key="drag" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <Upload size={48} color="#6366f1" style={{ marginBottom: 16 }} />
                        <p style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, color: '#818cf8' }}>Drop your resume here!</p>
                      </motion.div>
                    ) : (
                      <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <FileText size={48} color="#60607a" style={{ marginBottom: 16 }} />
                        <p style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: 10 }}>
                          Drag & drop your resume here
                        </p>
                        <p style={{ color: '#7070a0', fontSize: '0.875rem', marginBottom: 20 }}>or click to browse files</p>
                        <div style={{
                          display: 'inline-block', padding: '8px 20px',
                          background: 'rgba(99,102,241,0.12)',
                          border: '1px solid rgba(99,102,241,0.25)',
                          borderRadius: 8, color: '#818cf8',
                          fontSize: '0.8rem', fontWeight: 600
                        }}>
                          Browse Files
                        </div>
                        <p style={{ color: '#505060', fontSize: '0.75rem', marginTop: 20 }}>
                          Supports: PDF, TXT — Max 5MB
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Error */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: 10,
                      padding: '14px 16px',
                      background: 'rgba(244,63,94,0.08)',
                      border: '1px solid rgba(244,63,94,0.25)',
                      borderRadius: 12, marginBottom: 16,
                      color: '#fb7185', fontSize: '0.875rem',
                    }}
                  >
                    <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                    {error}
                  </motion.div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: 12 }}>
                  {file && (
                    <button
                      onClick={() => { setFile(null); setError(''); }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 6,
                        padding: '13px 20px',
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 10, color: '#a0a0c0',
                        fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: '0.9rem',
                        cursor: 'pointer',
                      }}
                    >
                      <X size={14} /> Remove
                    </button>
                  )}
                  <button
                    onClick={handleUpload}
                    disabled={!file}
                    style={{
                      flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                      padding: '13px',
                      background: file
                        ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                        : 'rgba(99,102,241,0.2)',
                      color: file ? 'white' : '#60607a',
                      border: 'none', borderRadius: 10,
                      fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, fontSize: '0.95rem',
                      cursor: file ? 'pointer' : 'not-allowed',
                      boxShadow: file ? '0 4px 20px rgba(99,102,241,0.35)' : 'none',
                      transition: 'all 0.2s',
                    }}
                  >
                    <BrainCircuit size={18} /> Analyze with AI
                  </button>
                </div>

                {/* Tips */}
                <div style={{
                  marginTop: 28, padding: '20px',
                  background: 'rgba(6,182,212,0.05)',
                  border: '1px solid rgba(6,182,212,0.15)',
                  borderRadius: 14,
                }}>
                  <p style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: '#22d3ee', marginBottom: 10 }}>
                    💡 Tips for best results
                  </p>
                  {[
                    'Upload a PDF resume with selectable text (not scanned)',
                    'Include your tech stack, projects and work experience',
                    'AI analysis typically takes 15-30 seconds'
                  ].map(tip => (
                    <div key={tip} style={{ display: 'flex', gap: 8, color: '#7070a0', fontSize: '0.8rem', marginBottom: 6 }}>
                      <span style={{ color: '#22d3ee' }}>→</span> {tip}
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  padding: '48px 32px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 24,
                  textAlign: 'center',
                }}
              >
                {/* Animated brain icon */}
                <motion.div
                  animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ marginBottom: 32 }}
                >
                  <div style={{
                    width: 80, height: 80,
                    background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
                    borderRadius: '50%', margin: '0 auto',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 0 40px rgba(99,102,241,0.3)',
                  }}>
                    <BrainCircuit size={36} color="#818cf8" />
                  </div>
                </motion.div>

                <h2 style={{ fontFamily: 'Plus Jakarta Sans, Inter, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: 8 }}>
                  Analyzing Your Resume
                </h2>
                <p style={{ color: '#7070a0', marginBottom: 36, fontSize: '0.875rem' }}>
                  Claude AI is reading every line of your resume...
                </p>

                {/* Steps */}
                <div style={{ textAlign: 'left', maxWidth: 360, margin: '0 auto' }}>
                  {steps.map((step, i) => {
                    const isCompleted = i < currentStep;
                    const isActive = i === currentStep;
                    const Icon = step.icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0.3 }}
                        animate={{ opacity: isCompleted || isActive ? 1 : 0.3 }}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 14,
                          padding: '10px 0',
                          borderBottom: i < steps.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                        }}
                      >
                        <div style={{
                          width: 32, height: 32, borderRadius: '50%',
                          background: isCompleted ? 'rgba(16,185,129,0.15)' : isActive ? `rgba(99,102,241,0.2)` : 'rgba(255,255,255,0.04)',
                          border: `1px solid ${isCompleted ? '#10b981' : isActive ? '#6366f1' : 'rgba(255,255,255,0.08)'}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                          transition: 'all 0.3s',
                        }}>
                          {isCompleted
                            ? <CheckCircle2 size={14} color="#10b981" />
                            : isActive
                              ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                                  <Icon size={14} color={step.color} />
                                </motion.div>
                              : <Icon size={14} color="#40405a" />
                          }
                        </div>
                        <span style={{
                          fontSize: '0.85rem',
                          color: isCompleted ? '#10b981' : isActive ? '#f0f0ff' : '#50506a',
                          fontWeight: isActive ? 600 : 400,
                          transition: 'color 0.3s',
                        }}>
                          {step.label}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
