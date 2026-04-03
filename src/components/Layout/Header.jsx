import { Moon, Sun, Menu, Shield, Eye } from 'lucide-react';
import useStore from '../../store/useStore';

const PAGE_INFO = {
  dashboard:    { title: 'Dashboard',     subtitle: 'Your financial overview at a glance' },
  transactions: { title: 'Transactions',  subtitle: 'Browse, filter and manage your activity' },
  insights:     { title: 'Insights',      subtitle: 'Understand your spending patterns' },
};

export default function Header() {
  const { theme, toggleTheme, role, setRole, activePage, sidebarOpen, setSidebarOpen } = useStore();
  const { title, subtitle } = PAGE_INFO[activePage] || PAGE_INFO.dashboard;
  const isAdmin = role === 'admin';

  return (
    <header className="header">
      <div className="header-left">
        {/* Mobile hamburger */}
        <button
          className="hamburger-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
        >
          <Menu size={18} />
        </button>

        <div>
          <div className="page-title">{title}</div>
          <div className="page-subtitle">{subtitle}</div>
        </div>
      </div>

      <div className="header-right">
        {/* Role switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
            Role:
          </span>

          {/* Toggle pill */}
          <div style={{
            display: 'flex',
            background: 'var(--bg-base)',
            border: '1px solid var(--border-strong)',
            borderRadius: 99,
            padding: 3,
            gap: 2,
            boxShadow: 'var(--shadow-sm)',
          }}>
            <button
              onClick={() => setRole('admin')}
              title="Switch to Admin — full access"
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 14px',
                fontSize: 12, fontWeight: 600,
                borderRadius: 99,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: isAdmin
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                  : 'transparent',
                color: isAdmin ? '#fff' : 'var(--text-muted)',
                boxShadow: isAdmin ? '0 2px 8px rgba(99,102,241,0.4)' : 'none',
              }}
            >
              <Shield size={12} />
              Admin
            </button>

            <button
              onClick={() => setRole('viewer')}
              title="Switch to Viewer — read-only"
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 14px',
                fontSize: 12, fontWeight: 600,
                borderRadius: 99,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                background: !isAdmin
                  ? 'rgba(6,182,212,0.9)'
                  : 'transparent',
                color: !isAdmin ? '#fff' : 'var(--text-muted)',
                boxShadow: !isAdmin ? '0 2px 8px rgba(6,182,212,0.3)' : 'none',
              }}
            >
              <Eye size={12} />
              Viewer
            </button>
          </div>

          {/* Live role status */}
          <div style={{
            fontSize: 11,
            fontWeight: 600,
            padding: '3px 10px',
            borderRadius: 99,
            background: isAdmin ? 'rgba(99,102,241,0.12)' : 'rgba(6,182,212,0.12)',
            color: isAdmin ? 'var(--accent)' : 'var(--info)',
            border: `1px solid ${isAdmin ? 'rgba(99,102,241,0.25)' : 'rgba(6,182,212,0.25)'}`,
            whiteSpace: 'nowrap',
          }}>
            {isAdmin ? '🔓 Full Access' : '🔒 Read Only'}
          </div>
        </div>

        {/* Theme toggle */}
        <button className="header-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
