import { useParams, useNavigate, Link } from 'react-router-dom';

const coursesData = {
  'course-1': {
    title: 'High-Throughput Operational Engineering',
    category: 'System Design',
    price: 199,
    duration: '6 Hours',
    modules: '12 Modules',
    description: 'Master time-chunking, cognitive fatigue reduction, and high-frequency productivity systems for technical leaders.',
    syllabus: [
      'Module 1: Cognitive Load Optimization',
      'Module 2: Async Workflows & Context Switching',
      'Module 3: Deterministic Time Blocking',
      'Module 4: Engineering Fleet Discipline'
    ]
  },
  'course-2': {
    title: 'Deterministic Habit Analytics & Metrics',
    category: 'Data Science',
    price: 149,
    duration: '4 Hours',
    modules: '8 Modules',
    description: 'Learn how to apply statistical telemetry and failure-mode analysis to personal and team habit structures.',
    syllabus: [
      'Module 1: Statistical Telemetry Baselines',
      'Module 2: Variance & Failure-Mode Analysis',
      'Module 3: Visualizing Velocity Data'
    ]
  },
  'course-3': {
    title: 'SOC2 Compliant Team Discipline Frameworks',
    category: 'Management',
    price: 299,
    duration: '8 Hours',
    modules: '15 Modules',
    description: 'Institutional-grade operational guidelines for remote engineering and architecture teams.',
    syllabus: [
      'Module 1: Remote Execution Compliance',
      'Module 2: Audit Trail Architecture',
      'Module 3: Enterprise Telemetry Setup'
    ]
  },
  'course-4': {
    title: 'Cognitive Fatigue & Peak State Optimization',
    category: 'Neuroscience',
    price: 179,
    duration: '5 Hours',
    modules: '10 Modules',
    description: 'Understand circadian rhythm alignment, neuro-restoration protocols, and deep focus trigger matrices.',
    syllabus: [
      'Module 1: Neuro-Chemical Baselines & Dopamine Loops',
      'Module 2: Circadian Cycle Alignment & Sleep Architecture',
      'Module 3: Deep Work Trigger Sequences',
      'Module 4: Preventing Burnout in High-Stress Sprints'
    ]
  },
  'course-5': {
    title: 'Automated Telemetry & Workflow Webhooks',
    category: 'DevOps',
    price: 229,
    duration: '7 Hours',
    modules: '14 Modules',
    description: 'Connect HabitFlow execution data into Slack, GitHub actions, Datadog dashboards, and custom SIEM pipelines.',
    syllabus: [
      'Module 1: Event-Driven Telemetry Webhooks',
      'Module 2: Custom GitHub Action Integration',
      'Module 3: Datadog & Prometheus Metrics Parsing',
      'Module 4: Building Automated Accountability Bots'
    ]
  },
  'course-6': {
    title: 'Executive Leadership & Behavioral Systems',
    category: 'Executive Strategy',
    price: 349,
    duration: '10 Hours',
    modules: '18 Modules',
    description: 'Architecting accountability structures for VP and C-Suite leaders navigating complex engineering organizations.',
    syllabus: [
      'Module 1: Organizational Accountability Architectures',
      'Module 2: Aligning Engineering KPIs with Daily Discipline',
      'Module 3: Scaling Culture Across 100+ Distributed Engineers',
      'Module 4: Executive Habit Telemetry Audits'
    ]
  }
};

export function CourseDetailPage({ user, showToast }) {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = coursesData[courseId];

  if (!course) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
        <h2>Course Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '12px 0 24px' }}>
          No course matching parameter <code>{courseId}</code> exists.
        </p>
        <Link to="/pricing" className="btn btn-primary">Back to Pricing & Courses</Link>
      </div>
    );
  }

  return (
    <div>
      <button className="btn btn-outline" onClick={() => navigate('/pricing')} style={{ marginBottom: '20px' }}>
        ← Back to Courses
      </button>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <span className="badge">{course.category}</span>
          <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--accent-primary)' }}>${course.price}</span>
        </div>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '12px', textAlign: 'left' }}>{course.title}</h1>
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
          {course.description}
        </p>

        <div style={{ display: 'flex', gap: '24px', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
          <span><strong>Duration:</strong> {course.duration}</span>
          <span><strong>Modules:</strong> {course.modules}</span>
        </div>

        <h3 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>Curriculum Syllabus</h3>
        <ul style={{ listStyle: 'none', padding: 0, marginBottom: '28px' }}>
          {course.syllabus.map((item, idx) => (
            <li key={idx} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-color)', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {item}
            </li>
          ))}
        </ul>

        <button 
          className="btn btn-primary" 
          onClick={() => {
            if (!user) {
              navigate('/login');
            } else {
              showToast(`Enrolled in "${course.title}"`);
            }
          }}
        >
          {user ? 'Enroll in Course' : 'Sign In to Enroll'}
        </button>
      </div>
    </div>
  );
}