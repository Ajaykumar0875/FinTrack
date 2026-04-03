import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useCategoryBreakdown } from '../../hooks/useTransactions';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-strong)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-lg)',
    }}>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{d.name}</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: d.payload.fill }}>
        ₹{d.value.toLocaleString('en-IN')}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
        {d.payload.percent}% of expenses
      </div>
    </div>
  );
}

export default function SpendingDonut() {
  const raw = useCategoryBreakdown();
  const total = raw.reduce((s, d) => s + d.value, 0);
  const top6  = raw.slice(0, 6);
  const data  = top6.map((d) => ({
    ...d,
    fill:    CATEGORY_COLORS[d.name] || '#6366f1',
    percent: total > 0 ? ((d.value / total) * 100).toFixed(1) : 0,
  }));

  return (
    <div className="chart-card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="chart-header">
        <div>
          <div className="chart-title">Spending Breakdown</div>
          <div className="chart-subtitle">Top categories by expense</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={190}>
        <PieChart>
          <Pie
            data={data}
            cx="50%" cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.fill} opacity={0.9} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginTop: 4 }}>
        {data.map((item) => (
          <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13 }}>{CATEGORY_ICONS[item.name]}</span>
            <div style={{ flex: 1 }}>
              <div style={{
                height: 4, background: 'var(--border)', borderRadius: 99, overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%', width: `${item.percent}%`,
                  background: item.fill, borderRadius: 99,
                  transition: 'width 0.8s ease',
                }} />
              </div>
            </div>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', width: 34, textAlign: 'right' }}>
              {item.percent}%
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', width: 72, textAlign: 'right' }}>
              ₹{item.value.toLocaleString('en-IN')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
