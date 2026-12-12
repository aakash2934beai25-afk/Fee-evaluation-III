import { useMemo, memo } from 'react';
import { CheckIcon } from './Icons';

export const WeeklyMatrix = memo(({ habits, onToggleDay }) => {
  const days = useMemo(() => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], []);

  return (
    <div className="card">
      <div className="card-title" style={{ marginBottom: '16px' }}>Weekly Tracker Grid</div>
      <div className="matrix-wrapper">
        <table className="matrix-table">
          <thead>
            <tr>
              <th>Routine</th>
              {days.map(d => <th key={d} style={{ textAlign: 'center' }}>{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {habits.map(h => (
              <tr key={h.id}>
                <td style={{ fontWeight: 500, fontSize: '0.875rem' }}>{h.name}</td>
                {days.map((day, idx) => {
                  const isChecked = h.weeklyProgress ? h.weeklyProgress[idx] : false;
                  return (
                    <td key={day} style={{ textAlign: 'center' }}>
                      <button
                        aria-label={`${h.name} ${day}`} aria-pressed={Boolean(isChecked)}
                        className={`matrix-checkbox ${isChecked ? 'active' : ''}`}
                        onClick={() => onToggleDay(h.id, idx)}
                      >
                        {isChecked && <CheckIcon />}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
});