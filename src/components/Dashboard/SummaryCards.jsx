import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { useSummary } from '../../hooks/useTransactions';

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: 'easeOut' },
  }),
};

const CARDS = [
  {
    key: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    color: 'blue',
    iconBg: 'rgba(99,102,241,0.15)',
    iconColor: '#6366f1',
    change: '+12.4%',
    changeDir: 'up',
    sub: 'vs last month',
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    color: 'green',
    iconBg: 'rgba(16,185,129,0.15)',
    iconColor: '#10b981',
    change: '+8.2%',
    changeDir: 'up',
    sub: 'vs last month',
  },
  {
    key: 'expense',
    label: 'Total Expenses',
    icon: TrendingDown,
    color: 'red',
    iconBg: 'rgba(244,63,94,0.15)',
    iconColor: '#f43f5e',
    change: '-3.1%',
    changeDir: 'down',
    sub: 'vs last month',
  },
  {
    key: 'savingsRate',
    label: 'Savings Rate',
    icon: PiggyBank,
    color: 'yellow',
    iconBg: 'rgba(245,158,11,0.15)',
    iconColor: '#f59e0b',
    change: '+5.6%',
    changeDir: 'up',
    sub: 'of total income',
  },
];

export default function SummaryCards() {
  const { income, expense, balance, savingsRate } = useSummary();

  const values = {
    balance,
    income,
    expense,
    savingsRate,
  };

  return (
    <div className="summary-grid">
      {CARDS.map((card, i) => {
        const Icon = card.icon;
        const raw  = values[card.key];
        const displayVal = card.key === 'savingsRate'
          ? `${raw.toFixed(1)}%`
          : fmt(raw);

        return (
          <motion.div
            key={card.key}
            className={`summary-card ${card.color}`}
            custom={i}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            whileHover={{ scale: 1.01 }}
          >
            <div className="sc-top">
              <span className="sc-label">{card.label}</span>
              <div className="sc-icon" style={{ background: card.iconBg }}>
                <Icon size={18} color={card.iconColor} />
              </div>
            </div>

            <div className="sc-value">{displayVal}</div>

            <div className="sc-sub">
              <span
                className={`sc-change ${card.changeDir}`}
              >
                {card.change}
              </span>
              <span>{card.sub}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
