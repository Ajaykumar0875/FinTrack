import { CATEGORY_ICONS, CATEGORY_COLORS } from '../../data/mockData';

const FALLBACK = '#6366f1';

export default function Badge({ type, category, text }) {
  if (category) {
    const color = CATEGORY_COLORS[category] || FALLBACK;
    const bg    = color + '22';
    return (
      <span className="badge" style={{ background: bg, color, border: `1px solid ${color}33` }}>
        {CATEGORY_ICONS[category] || '💳'} {category}
      </span>
    );
  }
  if (type) {
    return (
      <span className={`badge ${type}`}>
        {type === 'income' ? '↑' : '↓'} {text || type}
      </span>
    );
  }
  return <span className="badge info">{text}</span>;
}
