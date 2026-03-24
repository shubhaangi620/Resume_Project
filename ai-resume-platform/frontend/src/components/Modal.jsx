// ─── Reusable Modal Component ────────────────────────────────────────────────
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, children, width = '500px', footer }) {
  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
          <motion.div
            className="modal"
            style={{ width: '100%', maxWidth: width }}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            {title && (
              <div className="flex-between p-5 border-b" style={{ borderColor: 'var(--border)' }}>
                <h3 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>{title}</h3>
                <button className="btn btn-ghost btn-icon" onClick={onClose}>
                  <X size={18} />
                </button>
              </div>
            )}
            {/* Body */}
            <div className="p-5">{children}</div>
            {/* Footer */}
            {footer && (
              <div className="flex gap-3 justify-end p-5 border-t" style={{ borderColor: 'var(--border)' }}>
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
