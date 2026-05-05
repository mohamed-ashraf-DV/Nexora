import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const products = [
  { title: 'Field Staff Management', slug: 'field-staff-management', desc: 'Plan visits, assign tasks, track attendance, collect geo-tagged evidence, communicate instantly, and report daily activity.', cat: 'Field Operations', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80' },
  { title: 'Fleet Management', slug: 'fleet-management', desc: 'Track vehicles, routes, geofences, driver behavior, fuel, maintenance, alerts, trip history, and fleet cost performance.', cat: 'Asset Tracking', img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80' },
  { title: 'MDVR & Command Control', slug: 'mdvr-command-control', desc: 'Centralize video, incidents, alerts, maps, emergency events, operator workflows, and supervisory dashboards.', cat: 'Monitoring', img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80' },
  { title: 'Facility Management', slug: 'facility-management', desc: 'Manage assets, maintenance schedules, work orders, inspections, vendor tasks, documents, and compliance records.', cat: 'Asset Tracking', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80' },
  { title: 'Perfect Store', slug: 'perfect-store', desc: 'Support perfect-store audits, merchandising checks, photo evidence, competitor tracking, planograms, and visit scoring.', cat: 'Retail Execution', img: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&q=80' },
  { title: 'Accident Prevention', slug: 'accident-prevention', desc: 'Real-time risk monitoring, incident detection, alert dispatch, safety analytics, and preventive workflow automation.', cat: 'Monitoring', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80' },
  { title: 'Corps Monitoring', slug: 'corps-monitoring', desc: 'Workforce monitoring, compliance tracking, performance metrics, activity logs, and team oversight dashboards.', cat: 'Field Operations', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80' },
  { title: 'Smart Irrigation', slug: 'smart-irrigation', desc: 'Sensor-driven irrigation scheduling, water usage analytics, zone control, automated triggers, and field monitoring.', cat: 'IoT & Sensors', img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80' },
  { title: 'Waste Management', slug: 'waste-management', desc: 'Route optimization, collection tracking, compliance reporting, asset monitoring, and operational dashboards.', cat: 'Route Ops', img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&q=80' },
];

export default function Products() {
  return (
    <PageTransition>
      <style>{`
        .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem; }
        .product-detail-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2rem; transition: var(--transition); display: flex; flex-direction: column; box-shadow: var(--shadow-sm); }
        .product-detail-card:hover { border-color: var(--accent); transform: translateY(-6px); box-shadow: var(--shadow-lg); }
        .product-detail-card h2 { font-size: 1.4rem; margin-bottom: 0.5rem; color: var(--text-main); margin-top: 1rem; }
        .product-detail-card p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; flex: 1; }
        .product-link { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.5rem; color: var(--accent); font-weight: 600; font-size: 0.95rem; }
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
      `}</style>

      <div className="page-header">
        <div className="container">
          <span className="section-label">Product Modules</span>
          <h1 className="page-title">Custom operational platforms built from proven business modules.</h1>
          <p className="page-subtitle">Nexora Labs can assemble tailored systems for teams, vehicles, assets, facilities, retail execution, monitoring, reporting, support, and secure administration.</p>
        </div>
      </div>

      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="products-grid">
            {products.map((p, i) => (
              <Link key={i} to={`/products/${p.slug}`} className="product-detail-card">
                <div className="card-img"><img src={p.img} alt={p.title} className="img-cover" loading="lazy" /></div>
                <div><span className="tag-pill">{p.cat}</span></div>
                <h2>{p.title}</h2>
                <p>{p.desc}</p>
                <span className="product-link">Explore module →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Need a custom combination?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Nexora assembles modules tailored to your specific operational workflow and data requirements.</p>
          <Link to="/contact" className="btn-primary">Start a Conversation</Link>
        </div>
      </section>
    </PageTransition>
  );
}