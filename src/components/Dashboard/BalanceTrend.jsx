import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useMonthlyData } from '../../hooks/useTransactions';

const fmtK = (v) => `₹${(v / 1000).toFixed(0)}K`;
const fmtFull = (v) => `₹${v.toLocaleString('en-IN')}`;

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-strong)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      boxShadow: 'var(--shadow-lg)',
      minWidth: 160,
    }}>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ display: 'flex', justifyContent: 'space-between', gap: 20, marginBottom: 4 }}>
          <span style={{ fontSize: 12, color: p.color, fontWeight: 500 }}>{p.name}</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>
            {fmtFull(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function BalanceTrend() {
  const data = useMonthlyData();

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Balance Trend</div>
          <div className="chart-subtitle">6-month cumulative balance growth</div>
        </div>
        <div className="legend">
          <div className="legend-item"><div className="legend-dot" style={{ background: '#6366f1' }} />Income</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: '#f43f5e' }} />Expense</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: '#10b981' }} />Balance</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#f43f5e" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={fmtK} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} width={52} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="income"  name="Income"  stroke="#6366f1" strokeWidth={2} fill="url(#gradIncome)"  dot={false} activeDot={{ r: 4, fill: '#6366f1' }} />
          <Area type="monotone" dataKey="expense" name="Expense" stroke="#f43f5e" strokeWidth={2} fill="url(#gradExpense)" dot={false} activeDot={{ r: 4, fill: '#f43f5e' }} />
          <Area type="monotone" dataKey="balance" name="Balance" stroke="#10b981" strokeWidth={2.5} fill="url(#gradBalance)" dot={false} activeDot={{ r: 4, fill: '#10b981' }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
