import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Sensor-Driven Scheduling', desc: 'Automated irrigation scheduling based on soil moisture, weather data, and crop requirements.' },
  { title: 'Water Usage Analytics', desc: 'Detailed water consumption tracking with waste detection, efficiency scoring, and trend analysis.' },
  { title: 'Zone Control', desc: 'Granular zone-level irrigation management with individual schedules, flow rates, and duration control.' },
  { title: 'Automated Triggers', desc: 'Rule-based automation to start, pause, or stop irrigation based on sensor thresholds and conditions.' },
  { title: 'Field Monitoring', desc: 'Real-time visibility into all field zones with sensor status, valve states, and alert notifications.' },
  { title: 'Weather Integration', desc: 'Automatic schedule adjustments based on rainfall forecasts and local weather station data.' },
  { title: 'Maintenance Alerts', desc: 'Proactive alerts for sensor failures, valve issues, pressure anomalies, and system faults.' },
  { title: 'Operations Dashboard', desc: 'Unified view of all irrigation activity, water usage, zone health, and efficiency metrics.' },
];

export default function SmartIrrigation() {
  return <ProductPage
    label="Smart Irrigation"
    title="Sensor-driven irrigation management for efficient field operations."
    intro="Nexora's Smart Irrigation platform automates watering schedules, tracks water consumption, controls zones remotely, and surfaces field health data in real time."
    features={features}
    related={[
      { title: 'Facility Management', slug: 'facility-management' },
      { title: 'Waste Management', slug: 'waste-management' },
      { title: 'Field Staff Management', slug: 'field-staff-management' },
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
