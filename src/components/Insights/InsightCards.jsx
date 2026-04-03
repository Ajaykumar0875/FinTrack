import { motion } from 'framer-motion';
import { useCategoryBreakdown, useSummary, useMonthlyData } from '../../hooks/useTransactions';
import { CATEGORY_ICONS } from '../../data/mockData';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const cardV = {
  initial: { opacity: 0, y: 16 },
  animate: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.35 } }),
};

export default function InsightCards() {
  const categories = useCategoryBreakdown();
  const { income, expense, savingsRate } = useSummary();
  const monthly = useMonthlyData();

  const topCategory = categories[0] || { name: '—', value: 0 };
  const lastM  = monthly[monthly.length - 1]  || { expense: 0 };
  const prevM  = monthly[monthly.length - 2]  || { expense: 0 };
  const mChange = prevM.expense > 0
    ? (((lastM.expense - prevM.expense) / prevM.expense) * 100).toFixed(1)
    : '0.0';

  const totalTx = 76;
  const avgTx   = expense > 0 ? (expense / totalTx).toFixed(0) : 0;

  const cards = [
    {
      icon: '🏆', label: 'Top Spending Category',
      bg: 'rgba(244,63,94,0.1)', color: '#f43f5e',
      value: `${CATEGORY_ICONS[topCategory.name] || ''} ${topCategory.name}`,
      sub: `${fmt(topCategory.value)} total spent`,
    },
    {
      icon: '📅', label: 'Month-over-Month Change',
      bg: mChange > 0 ? 'rgba(244,63,94,0.1)' : 'rgba(16,185,129,0.1)',
      color: mChange > 0 ? '#f43f5e' : '#10b981',
      value: `${mChange > 0 ? '+' : ''}${mChange}%`,
      sub: `vs previous month spending`,
    },
    {
      icon: '💰', label: 'Savings Rate',
      bg: 'rgba(99,102,241,0.1)', color: '#6366f1',
      value: `${savingsRate.toFixed(1)}%`,
      sub: `of total ${fmt(income)} income`,
    },
    {
      icon: '📊', label: 'Avg. Transaction',
      bg: 'rgba(245,158,11,0.1)', color: '#f59e0b',
      value: fmt(avgTx),
      sub: `across all expenses`,
    },
    {
      icon: '📉', label: 'Lowest Spending Month',
      bg: 'rgba(16,185,129,0.1)', color: '#10b981',
      value: (() => {
        const min = monthly.reduce((a, b) => a.expense < b.expense ? a : b, monthly[0] || {});
        return min.month || '—';
      })(),
      sub: `${fmt(monthly.reduce((a, b) => a.expense < b.expense ? a : b, monthly[0] || {}).expense || 0)} spent`,
    },
    {
      icon: '🔁', label: 'Recurring Expenses',
      bg: 'rgba(6,182,212,0.1)', color: '#06b6d4',
      value: fmt(59.99 + 9.99 + 45),  // Internet + Spotify + Gym
      sub: 'internet, streaming, gym / mo',
    },
  ];

  return (
    <div className="insights-grid">
      {cards.map((c, i) => (
        <motion.div
          key={c.label}
          className="insight-card"
          custom={i}
          variants={cardV}
          initial="initial"
          animate="animate"
          whileHover={{ translateY: -2 }}
        >
          <div className="insight-icon" style={{ background: c.bg }}>
            {c.icon}
          </div>
          <div className="insight-label">{c.label}</div>
          <div className="insight-value" style={{ color: c.color, fontSize: 20 }}>{c.value}</div>
          <div className="insight-sub">{c.sub}</div>
        </motion.div>
      ))}
    </div>
  );
}
