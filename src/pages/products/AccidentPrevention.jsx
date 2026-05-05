import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Real-Time Risk Monitoring', desc: 'Continuous monitoring of operational risk signals from vehicles, field equipment, and personnel.' },
  { title: 'Automated Alerts', desc: 'Instant notifications to supervisors and safety officers when risk thresholds are exceeded.' },
  { title: 'Incident Reporting', desc: 'Structured incident documentation with photos, statements, location data, and root cause analysis.' },
  { title: 'Driver Behavior Monitoring', desc: 'Track harsh braking, speeding, fatigue indicators, and distracted driving events in real time.' },
  { title: 'Safety Analytics', desc: 'Dashboards showing incident trends, high-risk zones, team safety scores, and prevention metrics.' },
  { title: 'Preventive Workflows', desc: 'Automated checklists, pre-shift inspections, and corrective action workflows to prevent incidents.' },
  { title: 'Compliance Tracking', desc: 'Monitor adherence to safety protocols, certifications, training completion, and regulatory requirements.' },
  { title: 'Investigation Tools', desc: 'Post-incident review workflows with video evidence, timeline reconstruction, and report generation.' },
];

export default function AccidentPrevention() {
  return <ProductPage
    label="Accident Prevention"
    title="Proactive safety systems that prevent incidents before they occur."
    intro="Nexora's Accident Prevention platform combines real-time monitoring, behavioral analytics, automated alerts, and structured reporting to reduce operational risk and protect people."
    features={features}
    related={[
      { title: 'Fleet Management', slug: 'fleet-management' },
      { title: 'MDVR & Command Control', slug: 'mdvr-command-control' },
      { title: 'Corps Monitoring', slug: 'corps-monitoring' },
    ]}
  />;
}

function ProductPage({ label, title, intro, features, related }) {
  return (
    <div>
      <style>{`
        .feature-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
        .feature-card { background: var(--bg-surface); border: 1px solid var(--border); border-left: 4px solid var(--accent); border-radius: 8px; padding: 2.5rem; transition: var(--transition); box-shadow: var(--shadow-sm); }
        .feature-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: var(--border); }
        .feature-card h3 { font-size: 1.25rem; margin-bottom: 0.75rem; color: var(--text-main); }
        .feature-card p { color: var(--text-muted); font-size: 1rem; line-height: 1.6; }
        .related-row { display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 2.5rem; }
        .related-chip { background: #ffffff; border: 1px solid var(--border); border-radius: 999px; padding: 0.75rem 1.5rem; font-size: 0.95rem; font-weight: 600; color: var(--text-main); transition: var(--transition); box-shadow: var(--shadow-sm); }
        .related-chip:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); box-shadow: var(--shadow-md); }
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
        .back-link { color: var(--text-muted); font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem; transition: color 0.2s; }
        .back-link:hover { color: var(--accent); }
      `}</style>
      <div className="page-header">
        <div className="container">
          <Link to="/products" className="back-link">← All Products</Link>
          <span className="section-label">{label}</span>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">{intro}</p>
        </div>
      </div>
      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <span className="section-label">Platform Capabilities</span>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Everything your team needs in one system.</h2>
          <div className="feature-grid">
            {features.map((f, i) => <div key={i} className="feature-card"><h3>{f.title}</h3><p>{f.desc}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <span className="section-label">Related Modules</span>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Often combined with {label}.</h2>
          <div className="related-row">{related.map((r, i) => <Link key={i} to={`/products/${r.slug}`} className="related-chip">{r.title}</Link>)}</div>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to build this for your team?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Contact Nexora Labs to discuss your specific operational requirements.</p>
          <Link to="/contact" className="btn-primary">Start a Conversation</Link>
        </div>
      </section>
    </div>
  );
}
