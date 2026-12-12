import { memo } from 'react';
import { TrashIcon } from './Icons';

export const HabitTable = memo(({ habits, onToggle, onDelete }) => {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Active Operations ({habits.length})</div>
      </div>
      <table className="habit-table">
        <thead>
          <tr>
            <th>Routine</th>
            <th>Category</th>
            <th>Frequency</th>
            <th>Consecutive Days</th>
            <th>Status</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {habits.length === 0 && (
  <tr>
    <td
      colSpan={6}
      style={{
        textAlign: 'center',
        padding: '30px',
        color: 'var(--text-muted)'
      }}
    >
      No routines found. Add a new routine
      or change your search filters.
    </td>
  </tr>
)}

          {habits.map(h => (
            <tr key={h.id}>
              <td style={{
                fontWeight: 500,
                textDecoration: h.completed ? 'line-through' : 'none',
                color: h.completed ? 'var(--text-muted)' : 'var(--text-primary)'
              }}>
                {h.name}
              </td>
              <td><span className="badge">{h.category}</span></td>
              <td>{h.target}</td>
              <td>{h.streak} Days</td>
              <td>
                {h.completed ? (
                  <span className="badge badge-success">Completed</span>
                ) : (
                  <span className="badge" style={{ backgroundColor: 'var(--bg-surface-hover)', color: 'var(--text-secondary)' }}>Pending</span>
                )}
              </td>
              <td style={{ textAlign: 'right' }}>
                <button
                  className={`btn ${h.completed ? 'btn-outline' : 'btn-primary'}`}
                  style={{ padding: '4px 10px', fontSize: '0.75rem', marginRight: '6px' }}
                  onClick={() => onToggle(h.id)}
                >
                  {h.completed ? 'Undo' : 'Complete'}
                </button>
                <button aria-label={`Delete ${h.name}`} className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => onDelete(h.id)}>
                  <TrashIcon />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});