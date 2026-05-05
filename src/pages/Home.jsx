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
        
        .hero { min-height: 100vh; display: flex; align-items: center; padding-top: 80px; position: relative; overflow: hidden; background: var(--bg-main); }
        .hero-layout { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 4rem; align-items: center; }
        .hero-content { position: relative; z-index: 1; padding: 4rem 0; }
        .hero-tag { display: inline-block; background: var(--accent-light); color: var(--accent); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.5rem 1rem; border-radius: 999px; margin-bottom: 2rem; font-family: var(--font-body); }
        .hero-title { font-size: 4.5rem; margin-bottom: 1.5rem; color: var(--text-main); line-height: 1.1; }
        .hero-title-accent { color: var(--accent); }
        .hero-subtitle { font-size: 1.25rem; color: var(--text-muted); margin-bottom: 2.5rem; max-width: 600px; }
        .hero-actions { display: flex; gap: 1rem; }
        
        .hero-visual { position: relative; height: 500px; display: flex; align-items: center; justify-content: center; }
        .geometric-shape { width: 300px; height: 300px; background: var(--accent); border-radius: 40px; transform: rotate(15deg); position: absolute; z-index: 1; box-shadow: var(--shadow-lg); opacity: 0.9; }
        .geometric-shape-2 { width: 250px; height: 250px; border: 4px solid var(--border); border-radius: 50%; position: absolute; transform: translate(60px, -60px); z-index: 0; }
        .geometric-shape-3 { width: 150px; height: 150px; background: var(--cta); border-radius: 20px; transform: translate(-100px, 80px) rotate(-10deg); position: absolute; z-index: 2; box-shadow: var(--shadow-md); opacity: 0.9; }

        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
        .section-heading { font-size: 3rem; margin-bottom: 1rem; color: var(--text-main); }
        .section-sub { color: var(--text-muted); max-width: 700px; font-size: 1.15rem; line-height: 1.7; }
        .split-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 4rem; margin-bottom: 4rem; }
        
        .bg-gray { background-color: var(--bg-alt); }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        
        .what-nexora-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 12px; padding: 3rem 2.5rem; transition: var(--transition); box-shadow: var(--shadow-sm); position: relative; overflow: hidden; }
        .what-nexora-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-lg); border-color: var(--border); }
        .card-number { font-family: var(--font-display); font-size: 4rem; font-weight: 800; color: var(--accent-light); margin-bottom: 1.5rem; line-height: 1; }
        .what-nexora-card h3 { font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-main); }
        .what-nexora-card p { color: var(--text-muted); font-size: 1rem; line-height: 1.6; }
        
        .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
        .product-card { background: var(--bg-surface); border: 1px solid var(--border); border-left: 4px solid transparent; border-radius: 8px; padding: 2.5rem; transition: var(--transition); display: block; color: inherit; box-shadow: var(--shadow-sm); }
        .product-card:hover { border-left-color: var(--accent); transform: translateY(-4px); box-shadow: var(--shadow-md); border-top-color: var(--border); border-right-color: var(--border); border-bottom-color: var(--border); }
        .product-card h3 { font-size: 1.25rem; margin-bottom: 0.75rem; }
        .product-card p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; }
        .product-card .card-arrow { display: inline-block; margin-top: 1.5rem; color: var(--accent); font-weight: 600; font-size: 0.9rem; font-family: var(--font-body); }
        
        .benefits-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2.5rem; }
        .benefit-item { display: flex; align-items: flex-start; gap: 1.5rem; }
        .benefit-num { font-family: var(--font-display); font-size: 3rem; font-weight: 800; color: var(--accent); line-height: 1; margin-top: -0.25rem; }
        .benefit-item h4 { font-size: 1.25rem; margin-bottom: 0.5rem; }
        .benefit-item p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; }
        
        .industries-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; }
        .industry-chip { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 1.5rem; font-size: 1rem; font-weight: 600; color: var(--text-main); transition: var(--transition); display: flex; align-items: center; justify-content: center; text-align: center; height: 100%; box-shadow: var(--shadow-sm); }
        .industry-chip:hover { color: var(--accent); border-color: var(--accent); box-shadow: var(--shadow-md); transform: translateY(-2px); }
        
        .dark-section { background: var(--accent); color: #ffffff; padding: 8rem 0; }
        .dark-section .section-label { color: var(--accent-light); }
        .dark-section .section-heading { color: #ffffff; }
        .dark-section p { color: var(--accent-light); }
        .story-box { max-width: 900px; margin: 0 auto; text-align: center; }
        .story-box p { font-size: 1.15rem; line-height: 1.8; margin-bottom: 1.5rem; }
        
        .timeline { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; box-shadow: var(--shadow-sm); }
        .timeline-step { background: var(--bg-surface); padding: 3rem 2.5rem; border-right: 1px solid var(--border); }
        .timeline-step:nth-child(even) { background: var(--bg-alt); }
        .timeline-step:last-child { border-right: none; }
        .timeline-step .step-num { font-family: var(--font-display); font-size: 1.5rem; font-weight: 800; color: var(--accent); margin-bottom: 1rem; }
        .timeline-step h3 { font-size: 1.25rem; margin-bottom: 1rem; }
        .timeline-step p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; }
        
        .cta-banner { background: var(--accent); border-radius: 16px; padding: 5rem 4rem; display: flex; align-items: center; justify-content: space-between; gap: 3rem; box-shadow: var(--shadow-lg); position: relative; overflow: hidden; }
        .cta-banner::before { content: ''; position: absolute; top: -50%; right: -10%; width: 50%; height: 200%; background: rgba(255,255,255,0.05); transform: rotate(15deg); }
        .cta-banner h2 { font-size: 2.5rem; color: #ffffff; margin-bottom: 1rem; max-width: 600px; position: relative; z-index: 1; }
        .cta-banner p { color: var(--accent-light); font-size: 1.1rem; position: relative; z-index: 1; }
        .cta-actions { display: flex; gap: 1rem; flex-shrink: 0; position: relative; z-index: 1; }
        .cta-actions .btn-primary { background: #ffffff; color: var(--accent); }
        .cta-actions .btn-primary:hover { background: var(--bg-alt); }
        .cta-actions .btn-outline { border-color: rgba(255,255,255,0.3); color: #ffffff; background: transparent; }
        .cta-actions .btn-outline:hover { background: rgba(255,255,255,0.1); border-color: #ffffff; }
        
        @media (max-width: 992px) {
          .hero-layout { grid-template-columns: 1fr; gap: 2rem; }
          .hero-visual { height: 300px; display: none; }
          .split-header { flex-direction: column; gap: 1.5rem; }
          .cta-banner { flex-direction: column; text-align: center; padding: 4rem 2rem; }
          .timeline { grid-template-columns: 1fr; }
          .timeline-step { border-right: none; border-bottom: 1px solid var(--border); }
        }
        @media (max-width: 768px) {
          .hero-title { font-size: 3rem; }
          .section-heading { font-size: 2.25rem; }
          .cta-actions { flex-direction: column; width: 100%; }
          .cta-actions a { width: 100%; }
        }
      `}</style>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-layout">
            <div className="hero-content">
              <div className="hero-tag">NEXORA LABS LLC — California</div>
              <h1 className="hero-title">
                Software systems for <span className="hero-title-accent">speed</span>, control, and clean data.
              </h1>
              <p className="hero-subtitle">
                Nexora Labs designs custom web applications, AI automation, dashboards, APIs, support portals, and operational platforms for teams that run complex daily work.
              </p>
              <div className="hero-actions">
                <Link to="/contact" className="btn-primary">Request Consultation</Link>
                <Link to="/products" className="btn-outline">Explore Products</Link>
              </div>
              <div style={{ display: 'flex', gap: '2rem', marginTop: '3rem', flexWrap: 'wrap' }}>
                {['Custom Programming', 'AI Workflows', 'Dashboards', 'Integrations'].map(t => (
                  <span key={t} style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)' }}></span>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="hero-visual reveal reveal-delay-2">
              <div className="geometric-shape-2"></div>
              <div className="geometric-shape"></div>
              <div className="geometric-shape-3"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What Nexora Builds */}
      <section className="section bg-gray">
        <div className="container">
          <div className="split-header reveal">
            <div>
              <span className="section-label">What Nexora Builds</span>
              <h2 className="section-heading">Complete digital products,<br/>not isolated screens.</h2>
            </div>
            <p className="section-sub">Nexora combines product strategy, engineering, data modeling, integration, and support workflows into systems that can grow with the business.</p>
          </div>
          <div className="grid-3">
            {[
              { num: '01', title: 'Operational Platforms', desc: 'Custom portals for field teams, managers, customers, suppliers, service agents, and executives.' },
              { num: '02', title: 'AI Automation', desc: 'Document extraction, ticket routing, recommendations, workflow triggers, and internal copilots.' },
              { num: '03', title: 'Business Intelligence', desc: 'Live dashboards, audit-ready reports, KPI tracking, and data pipelines connected to real systems.' },
            ].map((c, i) => (
              <div key={i} className={`what-nexora-card reveal reveal-delay-${i + 1}`}>
                <div className="card-number">{c.num}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section">
        <div className="container">
          <div className="split-header reveal">
            <div>
              <span className="section-label">Product Suite</span>
              <h2 className="section-heading">Operational software modules<br/>built for your business.</h2>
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
      <section className="section bg-gray">
        <div className="container">
          <div style={{ marginBottom: '4rem' }} className="reveal">
            <span className="section-label">Business Benefits</span>
            <h2 className="section-heading" style={{ maxWidth: '800px' }}>Better productivity, communication, and decision making.</h2>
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
                <div className="benefit-num">{b.n}</div>
                <div><h4>{b.title}</h4><p>{b.desc}</p></div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '3rem' }} className="reveal">
            <Link to="/benefits" className="btn-outline">View All Benefits</Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '3rem', textAlign: 'center' }} className="reveal">
            <span className="section-label">Industries</span>
            <h2 className="section-heading">Technical systems for organizations with daily pressure.</h2>
          </div>
          <div className="industries-grid">
            {industries.map((ind, i) => (
              <Link to={`/industries/${ind.slug}`} key={i} className={`industry-chip reveal reveal-delay-${(i % 3) + 1}`}>{ind.name}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="dark-section reveal">
        <div className="container">
          <div className="story-box">
            <span className="section-label" style={{ justifyContent: 'center' }}>Company Story</span>
            <h2 className="section-heading" style={{ marginBottom: '2.5rem' }}>Built for practical digital transformation.</h2>
            <p>Nexora Labs was formed around a simple idea: many organizations do not need more disconnected software. They need one calm technical partner who can understand the work, organize the data, and build systems that make daily operations easier to manage.</p>
            <p>From Sacramento, California, Nexora Labs focuses on custom programming, AI-assisted workflows, integrations, dashboards, and support tools for companies that want professional software without unnecessary complexity.</p>
            <div style={{ marginTop: '3rem' }}>
              <Link to="/about" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff', background: 'transparent' }}>Read the Full Story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="section bg-gray">
        <div className="container">
          <div style={{ marginBottom: '4rem', textAlign: 'center' }} className="reveal">
            <span className="section-label">Delivery Model</span>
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
