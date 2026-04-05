import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Info, AlertTriangle, X, Sparkles } from 'lucide-react';
import useStore from '../../store/useStore';

const TOAST_CONFIG = {
  success: {
    icon: CheckCircle,
    accent: '#22ff44',
    bg: 'rgba(34,255,68,0.07)',
    border: 'rgba(34,255,68,0.25)',
  },
  welcome: {
    icon: Sparkles,
    accent: '#22ff44',
    bg: 'rgba(34,255,68,0.08)',
    border: 'rgba(34,255,68,0.3)',
  },
  info: {
    icon: Info,
    accent: '#38bdf8',
    bg: 'rgba(56,189,248,0.08)',
    border: 'rgba(56,189,248,0.25)',
  },
  warning: {
    icon: AlertTriangle,
    accent: '#fbbf24',
    bg: 'rgba(251,191,36,0.08)',
    border: 'rgba(251,191,36,0.25)',
  },
};

function Toast({ toast }) {
  const { removeToast } = useStore();
  const config = TOAST_CONFIG[toast.type] || TOAST_CONFIG.info;
  const Icon = config.icon;

  useEffect(() => {
    const timer = setTimeout(() => removeToast(toast.id), toast.duration);
    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, removeToast]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 80, scale: 0.9 }}
      animate={{ opacity: 1, x: 0,  scale: 1 }}
      exit={{ opacity: 0, x: 80, scale: 0.88, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 12,
        padding: '14px 16px',
        background: '#0a100a',
        border: `1px solid ${config.border}`,
        borderLeft: `3px solid ${config.accent}`,
        borderRadius: 10,
        boxShadow: `0 8px 32px rgba(0,0,0,0.7), 0 0 16px ${config.accent}18`,
        width: 320,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background tint */}
      <div style={{
        position: 'absolute', inset: 0,
        background: config.bg,
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
        <div style={{
          fontSize: 13, fontWeight: 700,
          color: config.accent,
          marginBottom: 3,
          letterSpacing: '-0.2px',
          textShadow: `0 0 8px ${config.accent}55`,
        }}>
          {toast.title}
        </div>
        {toast.message && (
          <div style={{ fontSize: 12, color: '#7aaa7a', lineHeight: 1.4 }}>
            {toast.message}
          </div>
        )}
      </div>

      {/* Progress bar */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: toast.duration / 1000, ease: 'linear' }}
        style={{
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
          height: 2,
          background: `linear-gradient(90deg, ${config.accent}, ${config.accent}88)`,
          transformOrigin: 'left',
        }}
      />

      {/* Close button */}
      <button
        onClick={() => removeToast(toast.id)}
        style={{
          position: 'relative',
          background: 'transparent',
          border: 'none',
          color: '#3a5a3a',
          cursor: 'pointer',
          padding: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          transition: 'color 0.15s',
          flexShrink: 0,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = '#22ff44')}
        onMouseLeave={(e) => (e.currentTarget.style.color = '#3a5a3a')}
      >
        <X size={13} />
      </button>
    </motion.div>
  );
}

export default function ToastContainer() {
  const { toasts } = useStore();

  return (
    <div style={{
      position: 'fixed',
      bottom: 24, right: 24,
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      pointerEvents: 'none',
    }}>
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <div key={toast.id} style={{ pointerEvents: 'auto' }}>
            <Toast toast={toast} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
