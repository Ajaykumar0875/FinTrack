import { format } from 'date-fns';
import { ArrowRight } from 'lucide-react';
import SummaryCards from '../components/Dashboard/SummaryCards';
import BalanceTrend from '../components/Dashboard/BalanceTrend';
import SpendingDonut from '../components/Dashboard/SpendingDonut';
import RoleBanner from '../components/UI/RoleBanner';
import { CATEGORY_ICONS, CATEGORY_COLORS } from '../data/mockData';
import useStore from '../store/useStore';

const fmtAmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n);

export default function DashboardPage() {
  const { transactions, setActivePage } = useStore();
  const recent = transactions.slice(0, 8);

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-heading">Dashboard</h1>
          <p className="page-desc">Your financial overview at a glance.</p>
        </div>
      </div>
      <RoleBanner />
      {/* KPI Cards */}
      <SummaryCards />

      {/* Charts */}
      <div className="charts-grid">
        <BalanceTrend />
        <SpendingDonut />
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div className="section-title" style={{ marginBottom: 0 }}>Recent Transactions</div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setActivePage('transactions')}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            View All <ArrowRight size={13} />
          </button>
        </div>

        <div className="recent-tx-list">
          {recent.map((tx) => {
            const color  = CATEGORY_COLORS[tx.category] || '#6366f1';
            const iconBg = color + '22';
            return (
              <div key={tx.id} className="recent-tx-item">
                <div style={{
                  width: 36, height: 36, borderRadius: 'var(--radius-sm)',
                  background: iconBg, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 16, flexShrink: 0,
                }}>
                  {CATEGORY_ICONS[tx.category] || '💳'}
                </div>
                <div className="recent-tx-info">
                  <div className="recent-tx-desc">{tx.description}</div>
                  <div className="recent-tx-meta">
                    {format(new Date(tx.date), 'MMM d, yyyy')} · {tx.category}
                  </div>
                </div>
                <span style={{
                  fontWeight: 700,
                  fontSize: 13,
                  color: tx.type === 'income' ? 'var(--success)' : 'var(--danger)',
                  whiteSpace: 'nowrap',
                }}>
                  {tx.type === 'income' ? '+' : '−'}{fmtAmt(tx.amount)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
