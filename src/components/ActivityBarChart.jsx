import { useMemo, memo } from 'react';

export const ActivityBarChart = memo(({ habits }) => {
  const days = useMemo(() => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], []);
  
  const dailyCounts = useMemo(() => {
    return days.map((_, dayIdx) => 
      habits.reduce((acc, h) => acc + (h.weeklyProgress?.[dayIdx] ? 1 : 0), 0)
    );
  }, [habits, days]);

  const maxCount = useMemo(() => Math.max(...dailyCounts, 1), [dailyCounts]);

  return (
    <div className="card">
      <div className="card-title" style={{ marginBottom: '16px' }}>Weekly Execution Velocity</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '150px', padding: '12px 0 0' }}>
        {dailyCounts.map((count, idx) => {
          const heightPercent = Math.round((count / maxCount) * 100);
          return (
            <div key={days[idx]} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>{count}</span>
              <div style={{ width: '28px', height: '90px', backgroundColor: 'var(--bg-surface-hover)', borderRadius: '6px', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
                <div 
                  style={{ 
                    width: '100%', 
                    height: `${heightPercent}%`, 
                    backgroundColor: 'var(--accent-primary)', 
                    borderRadius: '4px',
                    transition: 'height 0.4s ease'
                  }} 
                />
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-secondary)', marginTop: '8px' }}>{days[idx]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
});