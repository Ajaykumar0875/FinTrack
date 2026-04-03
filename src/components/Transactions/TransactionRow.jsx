import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Pencil, Trash2 } from 'lucide-react';
import Badge from '../UI/Badge';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData';

const fmtAmt = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n);

const rowVariants = {
  initial: { opacity: 0, y: 8 },
  animate: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: Math.min(i * 0.025, 0.3), duration: 0.25, ease: 'easeOut' },
  }),
  exit: { opacity: 0, x: -20, transition: { duration: 0.15 } },
};

export default function TransactionRow({ tx, isAdmin, onEdit, onDelete, index = 0 }) {
  const { date, description, category, amount, type } = tx;
  const iconBg = (CATEGORY_COLORS[category] || '#6366f1') + '22';

  return (
    <motion.tr
      layout
      custom={index}
      variants={rowVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Icon + Description */}
      <td>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="tx-category-icon" style={{ background: iconBg }}>
            {CATEGORY_ICONS[category] || '💳'}
          </div>
          <div>
            <div className="tx-desc">{description}</div>
            <div className="tx-cat">{category}</div>
          </div>
        </div>
      </td>

      {/* Date */}
      <td style={{ whiteSpace: 'nowrap', color: 'var(--text-muted)', fontSize: 12 }}>
        {format(new Date(date), 'MMM d, yyyy')}
      </td>

      {/* Category Badge */}
      <td><Badge category={category} /></td>

      {/* Type Badge */}
      <td><Badge type={type} /></td>

      {/* Amount */}
      <td>
        <span className={`tx-amount ${type}`}>
          {type === 'income' ? '+' : '−'}{fmtAmt(amount)}
        </span>
      </td>

      {/* Actions (admin only) */}
      <td>
        {isAdmin && (
          <div className="tx-actions">
            <button className="btn btn-ghost btn-icon btn-sm" onClick={() => onEdit(tx)} title="Edit">
              <Pencil size={13} />
            </button>
            <button className="btn btn-danger btn-icon btn-sm" onClick={() => onDelete(tx.id)} title="Delete">
              <Trash2 size={13} />
            </button>
          </div>
        )}
      </td>
    </motion.tr>
  );
}
