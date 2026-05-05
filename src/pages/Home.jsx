import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const products = [
  { title: 'Field Staff Management', slug: 'field-staff-management', desc: 'Plan visits, assign tasks, track attendance, collect geo-tagged evidence, and report daily activity.' },
  { title: 'Fleet Management', slug: 'fleet-management', desc: 'Track vehicles, routes, geofences, driver behavior, fuel, maintenance, and fleet cost performance.' },
  { title: 'MDVR & Command Control', slug: 'mdvr-command-control', desc: 'Centralize video, incidents, alerts, maps, emergency events, and supervisory dashboards.' },
  { title: 'Facility Management', slug: 'facility-management', desc: 'Manage assets, maintenance schedules, work orders, inspections, vendor tasks, and compliance records.' },
  { title: 'Perfect Store', slug: 'perfect-store', desc: 'Support perfect-store audits, merchandising checks, photo evidence, and visit scoring.' },
  { title: 'Accident Prevention', slug: 'accident-prevention', desc: 'Real-time monitoring, risk detection, alerts, incident reporting, and safety analytics.' },
  { title: 'Corps Monitoring', slug: 'corps-monitoring', desc: 'Workforce monitoring, compliance tracking, performance metrics, and team oversight dashboards.' },
  { title: 'Smart Irrigation', slug: 'smart-irrigation', desc: 'Sensor-driven irrigation scheduling, water usage analytics, zone control, and field monitoring.' },
  { title: 'Waste Management', slug: 'waste-management', desc: 'Route optimization, collection tracking, compliance reporting, and operational dashboards.' },
];

const industries = [
  { name: 'Information Technology', slug: 'information-technology' },
  { name: 'Logistics & Supply Chain', slug: 'logistics-supply-chain' },
  { name: 'Maintenance', slug: 'maintenance' },
  { name: 'Package & Freight Delivery', slug: 'package-freight-delivery' },
  { name: 'FMCG', slug: 'fmcg' },
  { name: 'Pharmaceuticals', slug: 'pharmaceuticals' },
];

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  useScrollReveal();
  return (
    <div>
      <style>{`
        .reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .revealed { opacity: 1; transform: none; }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }
        .hero-tag { display: inline-block; background: rgba(0,240,255,0.1); border: 1px solid rgba(0,240,255,0.3); color: var(--accent); font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.25rem 0.75rem; border-radius: 2px; margin-bottom: 2rem; font-family: var(--font-display); }
        .section-label { font-family: var(--font-display); font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; }
        .section-heading { font-size: 2.5rem; margin-bottom: 1rem; }
        .section-sub { color: var(--text-muted); max-width: 600px; font-size: 1.05rem; }
        .split-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 4rem; margin-bottom: 4rem; }
        .split-header .section-sub { margin-top: 0.5rem; }
        .what-nexora-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2.5rem; transition: var(--transition); }
        .what-nexora-card:hover { border-color: var(--accent); transform: translateY(-4px); }
        .card-number { font-family: var(--font-display); font-size: 3rem; font-weight: 700; color: rgba(0,240,255,0.15); margin-bottom: 1rem; line-height: 1; }
        .what-nexora-card h3 { font-size: 1.25rem; margin-bottom: 1rem; }
        .what-nexora-card p { color: var(--text-muted); font-size: 0.9rem; }
        .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
        .product-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2rem; transition: var(--transition); display: block; color: inherit; }
        .product-card:hover { border-color: var(--accent); transform: translateY(-4px); }
        .product-card h3 { font-size: 1.1rem; margin-bottom: 0.75rem; }
        .product-card p { color: var(--text-muted); font-size: 0.875rem; line-height: 1.6; }
        .product-card .card-arrow { display: inline-block; margin-top: 1rem; color: var(--accent); font-size: 0.85rem; font-family: var(--font-display); letter-spacing: 0.05em; }
        .benefits-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem; }
        .benefit-item { display: flex; align-items: flex-start; gap: 1.25rem; padding: 1.5rem; background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; }
        .benefit-num { font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; color: var(--accent); min-width: 2rem; }
        .benefit-item h4 { font-size: 1rem; margin-bottom: 0.5rem; }
        .benefit-item p { color: var(--text-muted); font-size: 0.85rem; }
        .industries-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
        .industry-chip { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 4px; padding: 1.25rem 1.5rem; font-size: 0.9rem; color: var(--text-muted); transition: var(--transition); display: block; }
        .industry-chip:hover { color: var(--accent); border-color: var(--accent); }
        .story-box { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 4rem; max-width: 900px; }
        .story-box p { color: var(--text-muted); font-size: 1rem; line-height: 1.8; margin-bottom: 1.25rem; }
        .timeline { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1px; background: var(--border); border-radius: 8px; overflow: hidden; }
        .timeline-step { background: var(--bg-surface); padding: 2.5rem 2rem; }
        .timeline-step .step-num { font-family: var(--font-display); font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.75rem; }
        .timeline-step h3 { font-size: 1.25rem; margin-bottom: 1rem; }
        .timeline-step p { color: var(--text-muted); font-size: 0.875rem; line-height: 1.7; }
        .cta-banner { background: radial-gradient(circle at top right, rgba(0,240,255,0.08), transparent 60%), var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 4rem; display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
        .cta-banner h2 { font-size: 2rem; max-width: 600px; }
        .cta-banner p { color: var(--text-muted); margin-top: 0.75rem; }
        .cta-actions { display: flex; gap: 1rem; flex-shrink: 0; }
        .dark-section { background: var(--bg-surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        @media (max-width: 768px) { .split-header { flex-direction: column; gap: 1rem; } .cta-banner { flex-direction: column; } .cta-actions { flex-direction: column; } .hero-title { font-size: 2.5rem !important; } }
      `}</style>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-tag">NEXORA LABS LLC — California</div>
            <h1 className="hero-title" style={{ fontSize: '4rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, #fff 0%, #94a3b8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Software systems for companies that need control, speed, and clean data.
            </h1>
            <p className="hero-subtitle">
              Nexora Labs designs custom web applications, AI automation, dashboards, APIs, support portals, and operational platforms for teams that run complex daily work.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn-primary">Request a Consultation</Link>
              <Link to="/products" className="btn-outline">Explore Products</Link>
            </div>
            <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap' }}>
              {['Custom Programming', 'AI Workflows', 'Dashboards', 'Integrations'].map(t => (
                <span key={t} style={{ color: 'var(--text-muted)', fontSize: '0.85rem', borderLeft: '2px solid var(--accent)', paddingLeft: '0.75rem' }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What Nexora Builds */}
      <section className="section">
        <div className="container">
          <div className="split-header reveal">
            <div>
              <p className="section-label">What Nexora Builds</p>
              <h2 className="section-heading">Complete digital products, not isolated screens.</h2>
            </div>
            <p className="section-sub">Nexora combines product strategy, engineering, data modeling, integration, and support workflows into systems that can grow with the business.</p>
          </div>
          <div className="grid-3">
            {[
              { num: '01', title: 'Operational Platforms', desc: 'Custom portals for field teams, managers, customers, suppliers, service agents, and executives.' },
              { num: '02', title: 'AI Automation', desc: 'Document extraction, ticket routing, recommendations, workflow triggers, and internal copilots.', accent: true },
              { num: '03', title: 'Business Intelligence', desc: 'Live dashboards, audit-ready reports, KPI tracking, and data pipelines connected to real systems.', red: true },
            ].map((c, i) => (
              <div key={i} className={`what-nexora-card reveal reveal-delay-${i + 1}`} style={c.accent ? { borderColor: 'rgba(0,240,255,0.3)' } : {}}>
                <div className="card-number">{c.num}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section dark-section">
        <div className="container">
          <div className="split-header reveal">
            <div>
              <p className="section-label">Product Suite</p>
              <h2 className="section-heading">Operational software modules built for your business.</h2>
            </div>
            <p className="section-sub">Field teams, fleets, facilities, command rooms, retail execution, analytics, and secure administration.</p>
          </div>
          <div className="product-grid">
            {products.map((p, i) => (
              <Link to={`/products/${p.slug}`} key={i} className={`product-card reveal reveal-delay-${(i % 4) + 1}`}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="card-arrow">Explore module →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '3rem' }} className="reveal">
            <p className="section-label">Business Benefits</p>
            <h2 className="section-heading">Better productivity, communication, and decision making.</h2>
          </div>
          <div className="benefits-list">
            {[
              { n: '01', title: 'Increase Productivity', desc: 'Give managers and employees one place to receive tasks, update status, and capture evidence.' },
              { n: '02', title: 'Improve Communication', desc: 'Unify operational communication through structured tickets, notifications, and support workflows.' },
              { n: '03', title: 'Lower Operating Costs', desc: 'Replace paper and disconnected systems with automated workflows and reusable data.' },
              { n: '04', title: 'Distribute Tasks Easily', desc: 'Plan recurring work, publish tasks to teams, monitor progress, and keep managers informed.' },
              { n: '05', title: 'Get Detailed Reports', desc: 'Turn field, fleet, facility, support, and sales activity into dashboards leaders can act on.' },
            ].map((b, i) => (
              <div key={i} className={`benefit-item reveal reveal-delay-${(i % 3) + 1}`}>
                <span className="benefit-num">{b.n}</span>
                <div><h4>{b.title}</h4><p>{b.desc}</p></div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '2.5rem' }} className="reveal">
            <Link to="/benefits" className="btn-outline">View All Benefits</Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section dark-section">
        <div className="container">
          <div style={{ marginBottom: '3rem' }} className="reveal">
            <p className="section-label">Industries</p>
            <h2 className="section-heading">Technical systems for organizations with daily operational pressure.</h2>
          </div>
          <div className="industries-grid">
            {industries.map((ind, i) => (
              <Link to={`/industries/${ind.slug}`} key={i} className={`industry-chip reveal reveal-delay-${(i % 3) + 1}`}>{ind.name}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section">
        <div className="container">
          <div className="story-box reveal">
            <p className="section-label">Company Story</p>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Built for practical digital transformation.</h2>
            <p>Nexora Labs was formed around a simple idea: many organizations do not need more disconnected software. They need one calm technical partner who can understand the work, organize the data, and build systems that make daily operations easier to manage.</p>
            <p>From Sacramento, California, Nexora Labs focuses on custom programming, AI-assisted workflows, integrations, dashboards, and support tools for companies that want professional software without unnecessary complexity.</p>
            <Link to="/about" className="btn-outline" style={{ marginTop: '1rem' }}>Read the Full Story</Link>
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="section dark-section">
        <div className="container">
          <div style={{ marginBottom: '3rem', textAlign: 'center' }} className="reveal">
            <p className="section-label">Delivery Model</p>
            <h2 className="section-heading">From idea to launch, with support after production.</h2>
          </div>
          <div className="timeline">
            {[
              { n: '01', title: 'Discover', desc: 'Map business goals, users, workflows, data sources, compliance needs, and success metrics.' },
              { n: '02', title: 'Design', desc: 'Create the information architecture, screens, data model, API contracts, and implementation roadmap.' },
              { n: '03', title: 'Build', desc: 'Develop secure frontends, backends, databases, integrations, automations, dashboards, and admin tools.' },
              { n: '04', title: 'Support', desc: 'Monitor, improve, document, and extend the system as new requirements appear.' },
            ].map((s, i) => (
              <div key={i} className={`timeline-step reveal reveal-delay-${i + 1}`}>
                <div className="step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-banner reveal">
            <div>
              <h2>Tell Nexora what system you need. We will shape it into a buildable roadmap.</h2>
              <p>Start with a practical scope. Get a clear technical plan.</p>
            </div>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary">Contact Nexora</Link>
              <Link to="/products" className="btn-outline">View Products</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
