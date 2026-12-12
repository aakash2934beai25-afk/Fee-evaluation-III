import { memo } from 'react';
import { ArrowRightIcon } from './Icons';

export const PromoBanner = memo(({ onNavigate }) => (
  <div style={{
    backgroundColor: 'var(--bg-surface-hover)',
    border: '1px solid var(--border-color)',
    borderRadius: '8px',
    padding: '10px 16px',
    marginBottom: '24px',
    display: 'flex',
    alignItems: 'center',
    justify: 'space-between',
    fontSize: '0.8125rem',
    fontWeight: 500
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span className="badge badge-success">ENTERPRISE RELEASE</span>
      <span style={{ color: 'var(--text-secondary)' }}>HabitFlow Pro v4.2 is live with Isolated Multi-User Storage & Real-Time Sync.</span>
    </div>
    <button 
      onClick={() => onNavigate('pricing')}
      style={{
        background: 'none',
        border: 'none',
        color: 'var(--accent-primary)',
        fontWeight: 600,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center'
      }}
    >
      Claim 30-Day Team Trial <ArrowRightIcon />
    </button>
  </div>
));