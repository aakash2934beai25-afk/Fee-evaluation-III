import { useMemo, memo } from 'react';

export const CategoryPieChart = memo(({ habits }) => {
  const categories = useMemo(() => ['Professional', 'Technical', 'Health'], []);
  const colors = useMemo(() => ['#2563eb', '#10b981', '#f59e0b'], []);
  
  const slices = useMemo(() => {
    const total = habits.length || 1;
    let accumulatedPercent = 0;

    return categories.map((cat, idx) => {
      const count = habits.filter(h => h.category === cat).length;
      const percent = (count / total) * 100;
      const strokeDasharray = `${percent} ${100 - percent}`;
      const strokeDashoffset = -accumulatedPercent;
      accumulatedPercent += percent;
      return { category: cat, count, percent, strokeDasharray, strokeDashoffset, color: colors[idx] };
    });
  }, [habits, categories, colors]);

  return (
    <div className="card">
      <div className="card-title" style={{ marginBottom: '16px' }}>Category Distribution</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: '20px', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: '130px', height: '130px' }}>
          <svg viewBox="0 0 32 32" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)', borderRadius: '50%' }}>
            {slices.map((slice, i) => (
              <circle
                key={i}
                r="16"
                cx="16"
                cy="16"
                fill="transparent"
                stroke={slice.color}
                strokeWidth="8"
                strokeDasharray={slice.strokeDasharray}
                strokeDashoffset={slice.strokeDashoffset}
                pathLength="100"
                style={{ transition: 'stroke-dasharray 0.5s ease' }}
              />
            ))}
          </svg>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>{habits.length}</span>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Routines</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {slices.map((slice) => (
            <div key={slice.category} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.875rem' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: slice.color }}></span>
              <span style={{ color: 'var(--text-secondary)', minWidth: '90px' }}>{slice.category}:</span>
              <strong style={{ color: 'var(--text-primary)' }}>{slice.count} ({Math.round(slice.percent)}%)</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});