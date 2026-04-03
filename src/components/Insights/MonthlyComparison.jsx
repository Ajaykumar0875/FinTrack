import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useMonthlyData } from '../../hooks/useTransactions';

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
      minWidth: 150,
    }}>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', gap: 20, marginBottom: 4 }}>
          <span style={{ fontSize: 12, color: p.fill, fontWeight: 500 }}>{p.name}</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>
            {fmtFull(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function MonthlyComparison() {
  const data = useMonthlyData();
  const last = data[data.length - 1];

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Monthly Income vs Expense</div>
          <div className="chart-subtitle">Side-by-side comparison over 6 months</div>
        </div>
        {last && (
          <div style={{
            background: last.income > last.expense ? 'var(--success-dim)' : 'var(--danger-dim)',
            color:      last.income > last.expense ? 'var(--success)' : 'var(--danger)',
            borderRadius: 99, padding: '4px 12px', fontSize: 12, fontWeight: 600,
          }}>
            {last.income > last.expense ? '✓ Surplus' : '⚠ Deficit'}
          </div>
        )}
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} barGap={6} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`}
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false} tickLine={false} width={52}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="income"  name="Income"  fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={36} />
          <Bar dataKey="expense" name="Expense" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
