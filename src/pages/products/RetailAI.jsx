import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';

const features = [
  { title: 'AI Shelf Analytics', desc: 'Computer vision models detect out-of-stock items, planogram compliance violations, and share-of-shelf metrics in real time.' },
  { title: 'Store Execution Workflows', desc: 'Structured visit plans, rep task lists, photo audit forms, and completion tracking across all store locations.' },
  { title: 'Planogram Verification', desc: 'Automated comparison of shelf photos against approved planograms with deviation scoring and corrective action prompts.' },
  { title: 'Perfect Store Scoring', desc: 'Composite compliance scores per store, rep, and territory based on configurable brand execution standards.' },
  { title: 'Competitor Intelligence', desc: 'Capture competitor pricing, placement, and promotional activity through structured field data collection.' },
  { title: 'Promotion Compliance Tracking', desc: 'Verify that in-store promotions are executed correctly with photo evidence, location stamping, and compliance rates.' },
  { title: 'Sales Rep Performance', desc: 'Track visit frequency, coverage, task completion, and store scoring by rep with leaderboard and territory analytics.' },
  { title: 'Retail Insights Dashboard', desc: 'Aggregated analytics covering execution quality, SKU performance, category trends, and operational bottlenecks.' },
];

export default function RetailAI() {
  return <ProductPage
    label="Retail AI Optimization"
    subtitle="Shelf Analytics & Store Execution"
    title="AI-powered retail execution from shelf to dashboard."
    intro="Nexora's Retail AI Optimization platform combines computer vision shelf analytics with structured store execution workflows — helping FMCG brands, distributors, and retailers enforce standards, track performance, and improve sell-through across every location."
    bgImage="https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1200&q=80"
    features={features}
    related={[
      { title: 'Field Service Management', slug: 'field-service-management' },
      { title: 'Fleet & IoT Platform', slug: 'fleet-iot-platform' },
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
