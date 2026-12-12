import { useMemo, memo } from 'react';
import { StatCard } from '../components/StatCard.jsx';
import { ActivityBarChart } from '../components/ActivityBarChart.jsx';
import { CategoryPieChart } from '../components/CategoryPieChart.jsx';

export const AnalyticsPage = memo(({ habits, exportData, completionRate }) => {
  const bestStreak = useMemo(() => habits.length > 0 ? Math.max(...habits.map(h => h.streak)) : 0, [habits]);
  const totalWeeklyChecks = useMemo(() => habits.reduce((sum, h) => {
    return sum + (h.weeklyProgress ? h.weeklyProgress.filter(Boolean).length : 0);
  }, 0), [habits]);

  return (
    <div>
      <div className="card-header">
        <h2 className="card-title" style={{ fontSize: '1.25rem' }}>Performance Metrics</h2>
        <button className="btn btn-outline" onClick={exportData}>Export Data (JSON)</button>
      </div>

      <div className="grid-4" style={{ marginBottom: '24px' }}>
        <StatCard label="Overall Rate" value={`${completionRate}%`} subtext="Daily completion ratio" />
        <StatCard label="Max Streak" value={`${bestStreak} Days`} subtext="Top consistency record" />
        <StatCard label="Weekly Checks" value={totalWeeklyChecks} subtext="Total matrix logs" />
        <StatCard label="Active Routines" value={habits.length} subtext="Monitored habits" />
      </div>

      <div className="grid-2">
        <ActivityBarChart habits={habits} />
        <CategoryPieChart habits={habits} />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: '8px' }}>Overall Operational Rate</div>
          <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-primary)', marginBottom: '12px' }}>{completionRate}%</div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${completionRate}%` }}></div>
          </div>
        </div>

        <div className="card">
          <div className="card-title" style={{ marginBottom: '8px' }}>Summary Log</div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            Monitoring <strong>{habits.length} operations</strong> with a total of <strong>{totalWeeklyChecks} weekly check-ins</strong> recorded across all configured routines.
          </p>
        </div>
      </div>
    </div>
  );
});