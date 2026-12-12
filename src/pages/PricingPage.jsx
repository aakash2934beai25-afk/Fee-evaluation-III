import { useState, memo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckIcon } from '../components/Icons';

export const PricingPage = memo(({ user, showToast }) => {
  const [viewMode, setViewMode] = useState('subscriptions'); 
  const [billingCycle, setBillingCycle] = useState('monthly'); 
  const navigate = useNavigate();

  const subscriptionTiers = [
    {
      name: 'Starter Operator',
      priceMonthly: 9,
      priceAnnual: 7,
      features: ['Up to 5 Active Routines', '7-Day History Matrix', 'Standard Dashboards', 'Community Support'],
      highlighted: false,
    },
    {
      name: 'Pro Execution',
      priceMonthly: 29,
      priceAnnual: 22,
      features: ['Up to 25 Active Routines', '90-Day Historical Audit', 'JSON Data Exports', 'Priority Email Support', 'Custom Habit Categories'],
      highlighted: true,
    },
    {
      name: 'Enterprise Fleet',
      priceMonthly: 79,
      priceAnnual: 59,
      features: ['Unlimited Active Routines', '365-Day Historical Audit', 'JSON/CSV Pipeline Exports', 'SOC2 Compliance Logging', 'Multi-User Workspace Sync', 'Dedicated Account Support'],
      highlighted: false,
    },
    {
      name: 'Custom Infrastructure',
      priceMonthly: 199,
      priceAnnual: 149,
      features: ['Dedicated Single-Tenant Instance', 'SSO & SAML Integration', 'Custom Telemetry Webhooks', 'Dedicated Systems Engineer', 'Guaranteed 99.99% SLA'],
      highlighted: false,
    }
  ];

  const courses = [
    {
      id: 'course-1',
      title: 'High-Throughput Operational Engineering',
      category: 'System Design',
      price: 199,
      duration: '6 Hours',
      modules: '12 Modules',
      description: 'Master time-chunking, cognitive fatigue reduction, and high-frequency productivity systems for technical leaders.'
    },
    {
      id: 'course-2',
      title: 'Deterministic Habit Analytics & Metrics',
      category: 'Data Science',
      price: 149,
      duration: '4 Hours',
      modules: '8 Modules',
      description: 'Learn how to apply statistical telemetry and failure-mode analysis to personal and team habit structures.'
    },
    {
      id: 'course-3',
      title: 'SOC2 Compliant Team Discipline Frameworks',
      category: 'Management',
      price: 299,
      duration: '8 Hours',
      modules: '15 Modules',
      description: 'Institutional-grade operational guidelines for remote engineering and architecture teams.'
    },
    {
      id: 'course-4',
      title: 'Cognitive Fatigue & Peak State Optimization',
      category: 'Neuroscience',
      price: 179,
      duration: '5 Hours',
      modules: '10 Modules',
      description: 'Understand circadian rhythm alignment, neuro-restoration protocols, and deep focus trigger matrices.'
    },
    {
      id: 'course-5',
      title: 'Automated Telemetry & Workflow Webhooks',
      category: 'DevOps',
      price: 229,
      duration: '7 Hours',
      modules: '14 Modules',
      description: 'Connect HabitFlow execution data into Slack, GitHub actions, Datadog dashboards, and custom SIEM pipelines.'
    },
    {
      id: 'course-6',
      title: 'Executive Leadership & Behavioral Systems',
      category: 'Executive Strategy',
      price: 349,
      duration: '10 Hours',
      modules: '18 Modules',
      description: 'Architecting accountability structures for VP and C-Suite leaders navigating complex engineering organizations.'
    }
  ];

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, marginBottom: '8px' }}>Commercial Tiers & Academy</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          Choose an operational telemetry plan or enroll in certified operational courses.
        </p>
        
        <div style={{ display: 'inline-flex', background: 'var(--bg-surface-hover)', padding: '5px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <button 
            className={`btn ${viewMode === 'subscriptions' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', borderRadius: '8px' }}
            onClick={() => setViewMode('subscriptions')}
          >
            Tiered Subscriptions
          </button>
          <button 
            className={`btn ${viewMode === 'courses' ? 'btn-primary' : 'btn-outline'}`}
            style={{ border: 'none', borderRadius: '8px' }}
            onClick={() => setViewMode('courses')}
          >
            Certified Academy Courses ({courses.length})
          </button>
        </div>
      </div>

      {viewMode === 'subscriptions' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: billingCycle === 'monthly' ? 'var(--text-primary)' : 'var(--text-muted)' }}>Monthly Billing</span>
            <button 
              onClick={() => setBillingCycle(b => b === 'monthly' ? 'annual' : 'monthly')}
              style={{
                width: '46px',
                height: '24px',
                borderRadius: '12px',
                backgroundColor: 'var(--accent-primary)',
                border: 'none',
                position: 'relative',
                cursor: 'pointer'
              }}
            >
              <span style={{
                position: 'absolute',
                top: '2px',
                left: billingCycle === 'monthly' ? '2px' : '24px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: '#fff',
                transition: 'left 0.2s ease'
              }} />
            </button>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: billingCycle === 'annual' ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              Annual Billing <span className="badge badge-success" style={{ marginLeft: '4px' }}>Save 25%</span>
            </span>
          </div>

          <div className="grid-4">
            {subscriptionTiers.map((tier) => (
              <div 
                key={tier.name} 
                className="card" 
                style={{ 
                  border: tier.highlighted ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between',
                  padding: '24px'
                }}
              >
                {tier.highlighted && (
                  <span className="badge badge-success" style={{ position: 'absolute', top: '-12px', right: '16px' }}>POPULAR</span>
                )}
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>{tier.name}</h3>
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '16px' }}>
                    ${billingCycle === 'monthly' ? tier.priceMonthly : tier.priceAnnual}
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 400 }}> / mo</span>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0' }}>
                    {tier.features.map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '10px', lineHeight: 1.4 }}>
                        <CheckIcon /> <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button 
                  className={`btn ${tier.highlighted ? 'btn-primary' : 'btn-outline'}`} 
                  style={{ width: '100%' }}
                  onClick={() => {
                    if (!user) {
                      navigate('/login');
                    } else {
                      showToast(`Subscribed to ${tier.name} (${billingCycle})`);
                    }
                  }}
                >
                  {user ? 'Select Tier' : 'Sign In to Subscribe'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {viewMode === 'courses' && (
        <div className="grid-3">
          {courses.map(course => (
            <div key={course.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span className="badge">{course.category}</span>
                  <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-primary)' }}>${course.price}</span>
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px', lineHeight: 1.3 }}>{course.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '16px' }}>{course.description}</p>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', gap: '16px', marginBottom: '20px' }}>
                  <span>Duration: {course.duration}</span>
                  <span>Scope: {course.modules}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <Link to={`/courses/${course.id}`} className="btn btn-outline" style={{ flex: 1 }}>
                  Details
                </Link>
                <button 
                  className="btn btn-primary" 
                  style={{ flex: 1 }}
                  onClick={() => {
                    if (!user) {
                      navigate('/login');
                    } else {
                      showToast(`Enrolled in "${course.title}"`);
                    }
                  }}
                >
                  Enroll
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
});