import { useCategoryBreakdown } from '../../hooks/useTransactions';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData';
import { motion } from 'framer-motion';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

export default function CategoryRanking() {
  const data  = useCategoryBreakdown().slice(0, 8);
  const max   = data[0]?.value || 1;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Category Ranking</div>
          <div className="chart-subtitle">Top spending categories ranked by total</div>
        </div>
      </div>

      <div className="category-rank-list">
        {data.map((item, i) => {
          const pct   = (item.value / max) * 100;
          const color = CATEGORY_COLORS[item.name] || '#6366f1';
          return (
            <div key={item.name} className="category-rank-item">
              <span className="cat-rank-num">#{i + 1}</span>
              <div className="cat-rank-icon" style={{ background: color + '22' }}>
                {CATEGORY_ICONS[item.name] || '💳'}
              </div>
              <div className="cat-rank-info">
                <div className="cat-rank-name">{item.name}</div>
                <div className="cat-rank-bar-wrap">
                  <motion.div
                    className="cat-rank-bar"
                    style={{ background: color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.06, ease: 'easeOut' }}
                  />
                </div>
              </div>
              <span className="cat-rank-amount">{fmt(item.value)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
