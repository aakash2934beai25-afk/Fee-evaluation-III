import { memo } from 'react';
import { PromoBanner } from '../components/PromoBanner';
import { StatCard } from '../components/StatCard';
import { ShieldCheckIcon, LightningIcon, LogoIcon } from '../components/Icons';

export const ClinicalLandingPage = memo(({ user, onNavigate }) => (
  <div>
    <PromoBanner onNavigate={onNavigate} />

    {/* Hero Section */}
    <section className="hero-section" style={{ padding: '48px 0 32px' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--accent-primary)', marginBottom: '12px' }}>
        <ShieldCheckIcon /> System Architecture & Execution Tracking
      </div>
      <h1 className="hero-title" style={{ fontSize: '2.5rem', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
        Precision Operational Infrastructure
      </h1>
      <p className="hero-subtitle" style={{ maxWidth: '640px', margin: '16px auto 28px' }}>
        Engineered for technical teams requiring structured daily discipline, deterministic metric auditing, and zero-latency performance analytics.
      </p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={() => onNavigate(user ? 'dashboard' : 'login')}>
          {user ? 'Open Dashboard' : 'Initialize System Access'}
        </button>
        <button className="btn btn-outline" onClick={() => onNavigate('pricing')}>
          View Subscriptions & Courses
        </button>
      </div>
    </section>

    {/* Institutional Metrics Banner */}
    <div className="grid-4" style={{ margin: '32px 0 40px' }}>
      <StatCard label="Uptime Guarantee" value="99.99%" subtext="SLO-backed reliability" />
      <StatCard label="Client Latency" value="< 12ms" subtext="Client-side state operations" />
      <StatCard label="Data Isolation" value="100% Isolated" subtext="Per-account encrypted keys" />
      <StatCard label="Active Audits" value="2.4M+" subtext="Daily verified completions" />
    </div>

    {/* Feature Specifications */}
    <div className="grid-3" style={{ marginBottom: '32px' }}>
      <div className="card">
        <div style={{ color: 'var(--accent-primary)', marginBottom: '12px' }}><LightningIcon /></div>
        <div className="card-title" style={{ marginBottom: '8px' }}>Deterministic Analytics</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Mathematical execution matrices calculating exact routine completion rates, distribution ratios, and consecutive day streaks.
        </p>
      </div>
      <div className="card">
        <div style={{ color: 'var(--accent-primary)', marginBottom: '12px' }}><ShieldCheckIcon /></div>
        <div className="card-title" style={{ marginBottom: '8px' }}>Isolated User Persistence</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Each unique email address receives an isolated data vault, ensuring fresh states for new user IDs without cross-account pollution.
        </p>
      </div>
      <div className="card">
        <div style={{ color: 'var(--accent-primary)', marginBottom: '12px' }}><LogoIcon /></div>
        <div className="card-title" style={{ marginBottom: '8px' }}>Structured Exporting</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Direct raw data serialization into standardized JSON outputs for integration into external data pipelines and SIEM systems.
        </p>
      </div>
    </div>

    {/* Commercial Enterprise Advertisement Banner */}
    <div className="card" style={{
      background: 'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-hover) 100%)',
      border: '1px solid var(--accent-primary)',
      padding: '32px',
      marginBottom: '32px',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justify: 'space-between',
      gap: '24px',
      flexWrap: 'wrap'
    }}>
      <div style={{ maxWidth: '520px' }}>
        <span className="badge badge-success" style={{ marginBottom: '8px' }}>COMMERCIAL PROMOTION</span>
        <h3 style={{ fontSize: '1.35rem', fontWeight: 700, margin: '8px 0', color: 'var(--text-primary)' }}>
          Deploy HabitFlow Enterprise Across Entire Engineering Fleets
        </h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
          Scale workflow tracking across departments. Includes SSO/SAML integration, centralized compliance auditing, and dedicated technical support.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '180px' }}>
        <button className="btn btn-primary" onClick={() => onNavigate('pricing')}>
          Explore Commercial Plans
        </button>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
          Flexible monthly or annual tiers
        </span>
      </div>
    </div>
  </div>
));