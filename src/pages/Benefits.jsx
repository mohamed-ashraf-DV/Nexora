import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const benefits = [
  {
    n: '1', title: 'Increase Team Productivity',
    desc: 'Give managers and employees one place to receive tasks, update status, capture evidence, and see priorities without waiting for calls or spreadsheets.',
    items: ['Task assignment', 'Visit tracking', 'Attendance views', 'Daily summaries'],
  },
  {
    n: '2', title: 'Improve Communication',
    desc: 'Unify operational communication through structured tickets, notifications, comments, escalation rules, and support workflows.',
    items: ['Instant alerts', 'Status updates', 'Team notes', 'Support routing'],
  },
  {
    n: '3', title: 'Lower Operating Costs',
    desc: 'Replace paper, duplicate entry, untracked work, and disconnected systems with automated workflows and reusable data.',
    items: ['Less manual entry', 'Reduced paperwork', 'Fewer missed tasks', 'Better resource planning'],
  },
  {
    n: '4', title: 'Distribute Tasks Easily',
    desc: 'Plan recurring work, publish tasks to teams, monitor progress, and keep managers informed through dashboards and notifications.',
    items: ['Schedules', 'Recurring tasks', 'Approval flows', 'Manager dashboard'],
  },
  {
    n: '5', title: 'Get Detailed Reports',
    desc: 'Turn field, fleet, facility, support, and sales activity into dashboards and reports that leaders can use to act quickly.',
    items: ['KPI dashboards', 'Custom reports', 'Export tools', 'Exception alerts'],
  },
];

function useScrollRevealSides() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal-side').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Benefits() {
  useScrollRevealSides();
  return (
    <PageTransition>
      <style>{`
        .reveal-side { opacity: 0; transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal-left { transform: translateX(-40px); }
        .reveal-right { transform: translateX(40px); }
        .revealed { opacity: 1; transform: none; }
        
        .benefit-block { display: grid; grid-template-columns: auto 1fr; gap: 4rem; padding: 4rem 0; border-bottom: 1px solid var(--border); align-items: start; }
        .benefit-block:last-child { border-bottom: none; }
        .benefit-icon-area { width: 120px; height: 120px; background: var(--accent-light); color: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 3.5rem; font-weight: 800; box-shadow: var(--shadow-md); flex-shrink: 0; }
        .benefit-content h2 { font-size: 2rem; margin-bottom: 1rem; color: var(--text-main); }
        .benefit-content p { color: var(--text-muted); line-height: 1.8; margin-bottom: 2rem; max-width: 700px; font-size: 1.05rem; }
        .benefit-tags { display: flex; flex-wrap: wrap; gap: 0.75rem; }
        .benefit-tag { background: #ffffff; border: 1px solid var(--border); color: var(--accent); padding: 0.5rem 1rem; border-radius: 999px; font-size: 0.85rem; font-weight: 600; font-family: var(--font-body); box-shadow: var(--shadow-sm); }
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
        @media (max-width: 768px) { .benefit-block { grid-template-columns: 1fr; gap: 1.5rem; padding: 3rem 0; } .benefit-icon-area { width: 80px; height: 80px; font-size: 2.5rem; } }
      `}</style>

      <div className="page-header">
        <div className="container">
          <span className="section-label">Business Benefits</span>
          <h1 className="page-title">Better productivity, communication, cost control, and decision making.</h1>
          <p className="page-subtitle">Nexora Labs builds software around measurable operational outcomes: faster work, cleaner reporting, fewer manual steps, and stronger visibility.</p>
        </div>
      </div>

      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          {benefits.map((b, i) => (
            <div key={i} className={`benefit-block reveal-side ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}>
              <div className="benefit-icon-area">{b.n}</div>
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
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>See how these benefits apply to your industry.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Nexora builds systems that deliver measurable results for field-heavy operations.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">Discuss Your Needs</Link>
            <Link to="/products" className="btn-outline">View Products</Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}