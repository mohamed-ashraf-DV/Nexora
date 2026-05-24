import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';

const features = [
  { title: 'Real-Time GPS Tracking', desc: 'Live location of every vehicle and asset on an interactive map, with route history, stop analysis, and playback.' },
  { title: 'IoT Sensor Integration', desc: 'Connect temperature, humidity, fuel, weight, door, and custom sensors via CAN-bus, OBD-II, or cellular gateways.' },
  { title: 'Driver Behavior Monitoring', desc: 'Score drivers on harsh braking, acceleration, cornering, speeding, and idle time with automated coaching alerts.' },
  { title: 'Geofence & Zone Alerts', desc: 'Define entry/exit zones and time-based rules; receive instant notifications for boundary violations.' },
  { title: 'Preventive Maintenance', desc: 'Schedule service by mileage, engine hours, or calendar with automated reminders and work order creation.' },
  { title: 'Fuel & Energy Analytics', desc: 'Track consumption per vehicle, detect fuel theft patterns, and benchmark fleet efficiency over time.' },
  { title: 'Cold Chain Monitoring', desc: 'Continuous temperature and humidity logging for refrigerated fleets, with automatic alerts on threshold breaches.' },
  { title: 'Fleet Command Dashboard', desc: 'Unified operations view across all vehicles, sensors, and alerts with customizable KPI reporting.' },
];

export default function FleetIoT() {
  return <ProductPage
    label="Fleet & IoT Platform"
    subtitle="Fleet Tracking + Sensors + Monitoring"
    title="Complete operational visibility over your fleet and connected assets."
    intro="Nexora's Fleet & IoT Platform unifies GPS vehicle tracking, sensor telemetry, driver performance, and predictive maintenance into one intelligent operations hub — built for logistics, transport, and asset-intensive industries."
    bgImage="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80"
    features={features}
    related={[
      { title: 'VMS Platform', slug: 'vms-platform' },
      { title: 'Field Service Management', slug: 'field-service-management' },
      { title: 'Custom AI Solutions', slug: 'custom-ai-solutions' },
    ]}
  />;
}

function ProductPage({ label, subtitle, title, intro, bgImage, features, related }) {
  return (
    <PageTransition>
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
        .product-subtitle { font-size: 0.9rem; font-weight: 600; color: var(--accent); letter-spacing: 0.06em; text-transform: uppercase; margin-bottom: 0.75rem; display: block; }
        .back-link { color: var(--text-muted); font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem; transition: color 0.2s; position: relative; z-index: 2; }
        .back-link:hover { color: var(--accent); }
        .hero-banner { position: relative; background-size: cover; background-position: center; min-height: 380px; display: flex; align-items: center; }
        .hero-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: linear-gradient(to right, rgba(255,255,255,0.97) 50%, rgba(255,255,255,0.7)); z-index: 1; }
        .hero-content { position: relative; z-index: 2; width: 100%; padding: 4rem 0; }
      `}</style>
      <div className="hero-banner" style={{ backgroundImage: "url('" + bgImage + "')" }}>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <Link to="/products" className="back-link">← All Products</Link>
          <div style={{ maxWidth: '800px' }}>
            <span className="section-label">{label}</span>
            {subtitle && <span className="product-subtitle">{subtitle}</span>}
            <h1 className="page-title">{title}</h1>
            <p className="page-subtitle">{intro}</p>
          </div>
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
          <span className="section-label">Related Products</span>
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
    </PageTransition>
  );
}
