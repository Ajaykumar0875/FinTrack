export default function EmptyState({ icon = '📭', title = 'No data found', description = 'Try adjusting your filters or add new transactions.', action }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <div className="empty-title">{title}</div>
      <div className="empty-desc">{description}</div>
      {action && <div style={{ marginTop: 20 }}>{action}</div>}
    </div>
  );
}
