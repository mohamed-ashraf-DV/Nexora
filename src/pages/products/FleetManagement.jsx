import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Live Vehicle Tracking', desc: 'Real-time GPS location for every vehicle in the fleet, with history playback and route visualization.' },
  { title: 'Geofence Alerts', desc: 'Define geographic zones and receive instant alerts when vehicles enter or exit boundaries.' },
  { title: 'Driver Behavior Analytics', desc: 'Monitor speeding, harsh braking, idling, and other behaviors with scoring and coaching tools.' },
  { title: 'Fuel Management', desc: 'Track fuel consumption, identify inefficiencies, and flag anomalies across the fleet.' },
  { title: 'Maintenance Scheduling', desc: 'Automated service reminders based on mileage, time, and engine diagnostics data.' },
  { title: 'Trip History', desc: 'Complete log of all trips with timestamps, routes, stops, and driver assignment data.' },
  { title: 'Fleet Cost Dashboard', desc: 'Total cost of ownership tracking, cost-per-mile analytics, and fleet budget performance.' },
  { title: 'Incident Reporting', desc: 'Structured incident documentation with photos, driver statements, and resolution tracking.' },
];

export default function FleetManagement() {
  return <ProductPage
    label="Fleet Management"
    title="Full visibility and control over every vehicle in your fleet."
    intro="Nexora's Fleet Management platform brings together GPS tracking, driver behavior monitoring, maintenance scheduling, and cost analytics in one operational hub."
    features={features}
    related={[
      { title: 'Field Staff Management', slug: 'field-staff-management' },
      { title: 'MDVR & Command Control', slug: 'mdvr-command-control' },
      { title: 'Accident Prevention', slug: 'accident-prevention' },
    ]}
  />;
}

function ProductPage({ label, title, intro, features, related }) {
  return (
    <div>
      <style>{`
        .feature-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
        .feature-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2rem; transition: var(--transition); }
        .feature-card:hover { border-color: var(--accent); }
        .feature-card h3 { font-size: 1.05rem; margin-bottom: 0.75rem; }
        .feature-card p { color: var(--text-muted); font-size: 0.875rem; line-height: 1.7; }
        .related-row { display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 2rem; }
        .related-chip { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 4px; padding: 0.75rem 1.25rem; font-size: 0.875rem; color: var(--text-muted); transition: var(--transition); }
        .related-chip:hover { border-color: var(--accent); color: var(--accent); }
      `}</style>
      <div className="page-header">
        <div className="container">
          <Link to="/products" style={{ color: 'var(--text-muted)', fontSize: '0.875rem', display: 'inline-block', marginBottom: '1.5rem' }}>← All Products</Link>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>{label}</p>
          <h1 className="page-title">{title}</h1>
          <p className="page-subtitle">{intro}</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>Platform Capabilities</p>
          <h2 style={{ fontSize: '2rem', marginBottom: '3rem' }}>Everything your team needs in one system.</h2>
          <div className="feature-grid">
            {features.map((f, i) => <div key={i} className="feature-card"><h3>{f.title}</h3><p>{f.desc}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>Related Modules</p>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Often combined with {label}.</h2>
          <div className="related-row">{related.map((r, i) => <Link key={i} to={`/products/${r.slug}`} className="related-chip">{r.title}</Link>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ready to build this for your team?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Contact Nexora Labs to discuss your specific operational requirements.</p>
          <Link to="/contact" className="btn-primary">Start a Conversation</Link>
        </div>
      </section>
    </div>
  );
}
