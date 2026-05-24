import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const products = [
  {
    title: 'VMS Platform',
    subtitle: 'AI Video Management & Surveillance',
    slug: 'vms-platform',
    desc: 'AI-driven video analytics, centralized camera management, smart incident detection, and real-time command & control for enterprises and critical infrastructure.',
    cat: 'AI & Vision',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80',
  },
  {
    title: 'Fleet & IoT Platform',
    subtitle: 'Fleet Tracking + Sensors + Monitoring',
    slug: 'fleet-iot-platform',
    desc: 'Live GPS tracking, IoT sensor telemetry, driver behavior analytics, cold chain monitoring, and predictive maintenance in one operational hub.',
    cat: 'Fleet & IoT',
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
  },
  {
    title: 'Field Service Management',
    subtitle: 'Dispatching & Technician Operations',
    slug: 'field-service-management',
    desc: 'AI-assisted dispatching, technician mobile app, real-time field tracking, work order lifecycle, SLA monitoring, and parts management.',
    cat: 'Field Ops',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80',
  },
  {
    title: 'Retail AI Optimization',
    subtitle: 'Shelf Analytics & Store Execution',
    slug: 'retail-ai-optimization',
    desc: 'Computer vision shelf analytics, planogram verification, perfect store scoring, promo compliance tracking, and sales rep performance dashboards.',
    cat: 'Retail AI',
    img: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=600&q=80',
  },
  {
    title: 'Custom AI Solutions',
    subtitle: 'AI Integrations & Enterprise Automation',
    slug: 'custom-ai-solutions',
    desc: 'Purpose-built AI integrations, LLM-powered assistants, predictive analytics, intelligent automation pipelines, and enterprise AI governance.',
    cat: 'AI & Automation',
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
  },
];

export default function Products() {
  return (
    <PageTransition>
      <style>{`
        .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem; }
        .product-detail-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2rem; transition: var(--transition); display: flex; flex-direction: column; box-shadow: var(--shadow-sm); }
        .product-detail-card:hover { border-color: var(--accent); transform: translateY(-6px); box-shadow: var(--shadow-lg); }
        .product-detail-card h2 { font-size: 1.4rem; margin-bottom: 0.35rem; color: var(--text-main); margin-top: 1rem; }
        .product-detail-card .prod-subtitle { font-size: 0.8rem; font-weight: 700; color: var(--accent); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 0.75rem; display: block; }
        .product-detail-card p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; flex: 1; }
        .product-link { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.5rem; color: var(--accent); font-weight: 600; font-size: 0.95rem; }
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
      `}</style>

      <div className="page-header">
        <div className="container">
          <span className="section-label">Product Platforms</span>
          <h1 className="page-title">AI-powered platforms built for operational scale.</h1>
          <p className="page-subtitle">Nexora Labs delivers purpose-built platforms across video intelligence, fleet IoT, field service, retail AI, and enterprise automation — each designed to solve real operational problems at scale.</p>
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
                <span className="prod-subtitle">{p.subtitle}</span>
                <p>{p.desc}</p>
                <span className="product-link">Explore platform →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Need a custom combination?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Nexora assembles platforms tailored to your specific operational workflow and data requirements.</p>
          <Link to="/contact" className="btn-primary">Start a Conversation</Link>
        </div>
      </section>
    </PageTransition>
  );
}
