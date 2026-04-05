import { LayoutDashboard, ArrowLeftRight, Lightbulb, TrendingUp } from 'lucide-react';
import useStore from '../../store/useStore';
import { useSummary } from '../../hooks/useTransactions';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights',     label: 'Insights',     icon: Lightbulb },
];

const listVariants = {
  animate: { transition: { staggerChildren: 0.06 } },
};
const itemVariants = {
  initial: { opacity: 0, x: -12 },
  animate: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
};

export default function Sidebar() {
  const { activePage, setActivePage, role, sidebarOpen, setSidebarOpen } = useStore();
  const { savingsRate } = useSummary();

  const handleNav = (id) => {
    setActivePage(id);
    if (window.innerWidth <= 900) setSidebarOpen(false);
  };

  const pct = Math.min(Math.max(savingsRate, 0), 100);

  return (
    <aside className={`sidebar${sidebarOpen ? ' open' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">💹</div>
        <span className="sidebar-logo-text">FinTrack</span>
      </div>
      <div className="sidebar-logo-sub">Finance Dashboard</div>

      <div className="sidebar-divider" />

      <div className="sidebar-section-label">Navigation</div>

      <nav className="sidebar-nav">
        <motion.ul variants={listVariants} initial="initial" animate="animate">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <motion.li key={id} variants={itemVariants}>
              <button
                className={`sidebar-nav-item${activePage === id ? ' active' : ''}`}
                onClick={() => handleNav(id)}
              >
                <Icon className="nav-icon" size={18} />
                {label}
              </button>
            </motion.li>
          ))}
        </motion.ul>

        <div className="sidebar-divider" style={{ margin: '16px 6px' }} />
        <div className="sidebar-section-label">Performance</div>

        <div style={{ padding: '8px 6px' }}>
          <div style={{
            background: 'rgba(34,255,68,0.07)',
            border: '1px solid rgba(34,255,68,0.2)',
            borderRadius: 'var(--radius-md)',
            padding: '14px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <TrendingUp size={15} color="var(--accent)" />
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
                Savings Rate
              </span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
              {pct.toFixed(1)}%
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
              of total income saved
            </div>
            <div style={{ marginTop: 10, height: 5, background: 'var(--border)', borderRadius: 99, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                style={{ height: '100%', background: 'var(--accent-grad)', borderRadius: 99 }}
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">
            {role === 'admin' ? 'A' : 'V'}
          </div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">
              {role === 'admin' ? 'Ajay Kumar' : 'Viewer Guest'}
            </div>
            <div className="sidebar-user-role">{role}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
