export function SkeletonCard({ height = 120 }) {
  return <div className="skeleton" style={{ height, borderRadius: 'var(--radius-lg)', width: '100%' }} />;
}

export function SkeletonRow() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
      <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div className="skeleton" style={{ height: 13, width: '60%', marginBottom: 6 }} />
        <div className="skeleton" style={{ height: 11, width: '35%' }} />
      </div>
      <div className="skeleton" style={{ width: 70, height: 18 }} />
    </div>
  );
}

export function SkeletonText({ width = '100%', height = 14 }) {
  return <div className="skeleton" style={{ width, height, borderRadius: 4 }} />;
}
