import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Route Optimization', desc: 'Dynamic route planning for collection vehicles based on load capacity, schedules, and traffic data.' },
  { title: 'Collection Tracking', desc: 'Real-time visibility into collection progress, missed stops, and completion rates across all routes.' },
  { title: 'Compliance Reporting', desc: 'Automated reports for regulatory compliance, waste diversion rates, and environmental metrics.' },
  { title: 'Asset Monitoring', desc: 'Track bins, containers, vehicles, and collection equipment status, location, and maintenance needs.' },
  { title: 'Driver & Crew Management', desc: 'Assignment tools, route briefings, performance tracking, and exception reporting for field crews.' },
  { title: 'Exception Handling', desc: 'Structured workflows for missed collections, contamination reports, and service complaints.' },
  { title: 'Customer Notifications', desc: 'Automated service updates, collection confirmations, and schedule change notifications.' },
  { title: 'Operations Dashboard', desc: 'Real-time overview of all collection activity, fleet status, compliance scores, and KPIs.' },
];

export default function WasteManagement() {
  return <ProductPage
    label="Waste Management"
    title="Route-optimized waste collection with full operational visibility."
    intro="Nexora's Waste Management platform connects route planning, vehicle tracking, compliance reporting, and asset monitoring into a single operational system for waste collection teams."
    features={features}
    related={[
      { title: 'Fleet Management', slug: 'fleet-management' },
      { title: 'Facility Management', slug: 'facility-management' },
      { title: 'Smart Irrigation', slug: 'smart-irrigation' },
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
