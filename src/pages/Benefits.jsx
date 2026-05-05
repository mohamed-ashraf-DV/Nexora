import React from 'react';
import { Link } from 'react-router-dom';

const benefits = [
  {
    n: '01', title: 'Increase Team Productivity',
    desc: 'Give managers and employees one place to receive tasks, update status, capture evidence, and see priorities without waiting for calls or spreadsheets.',
    items: ['Task assignment', 'Visit tracking', 'Attendance views', 'Daily summaries'],
  },
  {
    n: '02', title: 'Improve Communication',
    desc: 'Unify operational communication through structured tickets, notifications, comments, escalation rules, and support workflows.',
    items: ['Instant alerts', 'Status updates', 'Team notes', 'Support routing'],
  },
  {
    n: '03', title: 'Lower Operating Costs',
    desc: 'Replace paper, duplicate entry, untracked work, and disconnected systems with automated workflows and reusable data.',
    items: ['Less manual entry', 'Reduced paperwork', 'Fewer missed tasks', 'Better resource planning'],
  },
  {
    n: '04', title: 'Distribute Tasks Easily',
    desc: 'Plan recurring work, publish tasks to teams, monitor progress, and keep managers informed through dashboards and notifications.',
    items: ['Schedules', 'Recurring tasks', 'Approval flows', 'Manager dashboard'],
  },
  {
    n: '05', title: 'Get Detailed Reports',
    desc: 'Turn field, fleet, facility, support, and sales activity into dashboards and reports that leaders can use to act quickly.',
    items: ['KPI dashboards', 'Custom reports', 'Export tools', 'Exception alerts'],
  },
];

export default function Benefits() {
  return (
    <div>
      <style>{`
        .benefit-block { display: grid; grid-template-columns: auto 1fr; gap: 3rem; padding: 3.5rem 0; border-bottom: 1px solid var(--border); align-items: start; }
        .benefit-block:last-child { border-bottom: none; }
        .benefit-num-large { font-family: var(--font-display); font-size: 4rem; font-weight: 700; color: rgba(0,240,255,0.15); line-height: 1; min-width: 80px; }
        .benefit-content h2 { font-size: 1.75rem; margin-bottom: 1rem; }
        .benefit-content p { color: var(--text-muted); line-height: 1.8; margin-bottom: 1.5rem; max-width: 700px; }
        .benefit-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .benefit-tag { background: rgba(0,240,255,0.08); border: 1px solid rgba(0,240,255,0.2); color: var(--accent); padding: 0.35rem 0.85rem; border-radius: 2px; font-size: 0.8rem; font-family: var(--font-display); letter-spacing: 0.05em; }
        @media (max-width: 768px) { .benefit-block { grid-template-columns: 1fr; gap: 1rem; } }
      `}</style>

      <div className="page-header">
        <div className="container">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>Business Benefits</p>
          <h1 className="page-title">Better productivity, communication, cost control, and decision making.</h1>
          <p className="page-subtitle">Nexora Labs builds software around measurable operational outcomes: faster work, cleaner reporting, fewer manual steps, and stronger visibility.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {benefits.map((b, i) => (
            <div key={i} className="benefit-block">
              <div className="benefit-num-large">{b.n}</div>
              <div className="benefit-content">
                <h2>{b.title}</h2>
                <p>{b.desc}</p>
                <div className="benefit-tags">
                  {b.items.map((item, j) => <span key={j} className="benefit-tag">{item}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>See how these benefits apply to your industry.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Nexora builds systems that deliver measurable results for field-heavy operations.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/contact" className="btn-primary">Discuss Your Needs</Link>
            <Link to="/products" className="btn-outline">View Products</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
