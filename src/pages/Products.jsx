import React from 'react';
import { Link } from 'react-router-dom';

const products = [
  { title: 'Field Staff Management', slug: 'field-staff-management', desc: 'Plan visits, assign tasks, track attendance, collect geo-tagged evidence, communicate instantly, and report daily activity.' },
  { title: 'Fleet Management', slug: 'fleet-management', desc: 'Track vehicles, routes, geofences, driver behavior, fuel, maintenance, alerts, trip history, and fleet cost performance.' },
  { title: 'MDVR & Command Control', slug: 'mdvr-command-control', desc: 'Centralize video, incidents, alerts, maps, emergency events, operator workflows, and supervisory dashboards.' },
  { title: 'Facility Management', slug: 'facility-management', desc: 'Manage assets, maintenance schedules, work orders, inspections, vendor tasks, documents, and compliance records.' },
  { title: 'Perfect Store', slug: 'perfect-store', desc: 'Support perfect-store audits, merchandising checks, photo evidence, competitor tracking, planograms, and visit scoring.' },
  { title: 'Accident Prevention', slug: 'accident-prevention', desc: 'Real-time risk monitoring, incident detection, alert dispatch, safety analytics, and preventive workflow automation.' },
  { title: 'Corps Monitoring', slug: 'corps-monitoring', desc: 'Workforce monitoring, compliance tracking, performance metrics, activity logs, and team oversight dashboards.' },
  { title: 'Smart Irrigation', slug: 'smart-irrigation', desc: 'Sensor-driven irrigation scheduling, water usage analytics, zone control, automated triggers, and field monitoring.' },
  { title: 'Waste Management', slug: 'waste-management', desc: 'Route optimization, collection tracking, compliance reporting, asset monitoring, and operational dashboards.' },
];

export default function Products() {
  return (
    <div>
      <style>{`
        .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem; }
        .product-detail-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2.5rem; transition: var(--transition); display: flex; flex-direction: column; }
        .product-detail-card:hover { border-color: var(--accent); transform: translateY(-4px); }
        .product-detail-card h2 { font-size: 1.25rem; margin-bottom: 1rem; }
        .product-detail-card p { color: var(--text-muted); font-size: 0.9rem; line-height: 1.7; flex: 1; }
        .product-link { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.5rem; color: var(--accent); font-size: 0.875rem; font-family: var(--font-display); letter-spacing: 0.05em; }
      `}</style>

      <div className="page-header">
        <div className="container">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>Product Modules</p>
          <h1 className="page-title">Custom operational platforms built from proven business modules.</h1>
          <p className="page-subtitle">Nexora Labs can assemble tailored systems for teams, vehicles, assets, facilities, retail execution, monitoring, reporting, support, and secure administration.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="products-grid">
            {products.map((p, i) => (
              <div key={i} className="product-detail-card">
                <h2>{p.title}</h2>
                <p>{p.desc}</p>
                <Link to={`/products/${p.slug}`} className="product-link">Explore module →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Need a custom combination?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Nexora assembles modules tailored to your specific operational workflow and data requirements.</p>
          <Link to="/contact" className="btn-primary">Start a Conversation</Link>
        </div>
      </section>
    </div>
  );
}
