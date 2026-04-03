import { ShieldAlert, Eye, Lock } from 'lucide-react';
import useStore from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function RoleBanner() {
  const { role } = useStore();
  const isViewer = role === 'viewer';

  return (
    <AnimatePresence>
      {isViewer && (
        <motion.div
          key="viewer-banner"
          initial={{ opacity: 0, y: -16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.97 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            background: 'rgba(6,182,212,0.08)',
            border: '1px solid rgba(6,182,212,0.25)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 18px',
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34,
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(6,182,212,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Eye size={16} color="var(--info)" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--info)' }}>
                Viewer Mode — Read Only
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                You can browse and explore data, but cannot add, edit, or delete transactions.
                Switch to <strong>Admin</strong> in the header to unlock full access.
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <Lock size={13} color="var(--info)" />
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--info)', whiteSpace: 'nowrap' }}>
              Read-only
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
