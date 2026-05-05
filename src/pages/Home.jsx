import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import AnimatedCounter from '../components/AnimatedCounter';

const products = [
  { title: 'Field Staff Management', slug: 'field-staff-management', desc: 'Plan visits, assign tasks, track attendance, collect geo-tagged evidence, and report daily activity.', initial: 'FS' },
  { title: 'Fleet Management', slug: 'fleet-management', desc: 'Track vehicles, routes, geofences, driver behavior, fuel, maintenance, and fleet cost performance.', initial: 'FL' },
  { title: 'MDVR & Command Control', slug: 'mdvr-command-control', desc: 'Centralize video, incidents, alerts, maps, emergency events, and supervisory dashboards.', initial: 'MD' },
  { title: 'Facility Management', slug: 'facility-management', desc: 'Manage assets, maintenance schedules, work orders, inspections, vendor tasks, and compliance records.', initial: 'FM' },
  { title: 'Perfect Store', slug: 'perfect-store', desc: 'Support perfect-store audits, merchandising checks, photo evidence, and visit scoring.', initial: 'PS' },
  { title: 'Accident Prevention', slug: 'accident-prevention', desc: 'Real-time monitoring, risk detection, alerts, incident reporting, and safety analytics.', initial: 'AP' },
  { title: 'Corps Monitoring', slug: 'corps-monitoring', desc: 'Workforce monitoring, compliance tracking, performance metrics, and team oversight dashboards.', initial: 'CM' },
  { title: 'Smart Irrigation', slug: 'smart-irrigation', desc: 'Sensor-driven irrigation scheduling, water usage analytics, zone control, and field monitoring.', initial: 'SI' },
  { title: 'Waste Management', slug: 'waste-management', desc: 'Route optimization, collection tracking, compliance reporting, and operational dashboards.', initial: 'WM' },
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
    <PageTransition>
      <style>{`
        .reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .revealed { opacity: 1; transform: none; }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }
        
        .hero { min-height: 100vh; display: flex; align-items: center; padding-top: 80px; position: relative; overflow: hidden; background: var(--bg-main); }
        .hero-layout { display: grid; grid-template-columns: 1.2fr 1fr; gap: 4rem; align-items: center; }
        .hero-content { position: relative; z-index: 1; padding: 4rem 0; }
        .hero-tag { display: inline-block; background: var(--accent-light); color: var(--accent); font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.5rem 1rem; border-radius: 999px; margin-bottom: 2rem; font-family: var(--font-body); }
        .hero-title { font-size: 4.5rem; margin-bottom: 1.5rem; color: var(--text-main); line-height: 1.1; }
        .hero-title-accent { color: var(--accent); }
        .hero-subtitle { font-size: 1.25rem; color: var(--text-muted); margin-bottom: 2.5rem; max-width: 600px; }
        .hero-actions { display: flex; gap: 1rem; }
        
        .hero-visual { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .hero-visual img { border-radius: 12px; width: 100%; height: 240px; object-fit: cover; box-shadow: var(--shadow-md); }
        .hero-visual img:nth-child(2) { margin-top: 24px; }
        .hero-visual img:nth-child(4) { margin-top: 24px; }

        .stats-section { padding: 4rem 0; background: var(--bg-alt); border-bottom: 1px solid var(--border); }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; text-align: center; }
        .stat-item { padding: 1rem; }
        .stat-value { font-size: 3.5rem; font-weight: 800; font-family: var(--font-display); color: var(--accent); line-height: 1; margin-bottom: 0.5rem; }
        .stat-label { font-size: 1rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }

        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
        .section-heading { font-size: 3rem; margin-bottom: 1rem; color: var(--text-main); }
        .section-sub { color: var(--text-muted); max-width: 700px; font-size: 1.15rem; line-height: 1.7; }
        .split-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 4rem; margin-bottom: 4rem; }
        
        .bg-gray { background-color: var(--bg-alt); }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        
        .what-nexora-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 12px; padding: 2rem 2.5rem 3rem; transition: var(--transition); box-shadow: var(--shadow-sm); position: relative; overflow: hidden; }
        .what-nexora-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-lg); border-color: var(--border); }
        .card-number { font-family: var(--font-display); font-size: 3rem; font-weight: 800; color: var(--accent-light); margin-bottom: 1rem; line-height: 1; }
        .what-nexora-card h3 { font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-main); }
        .what-nexora-card p { color: var(--text-muted); font-size: 1rem; line-height: 1.6; }
        
        .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
        .product-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2.5rem; transition: var(--transition); display: block; color: inherit; box-shadow: var(--shadow-sm); position: relative; }
        .product-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: var(--accent); }
        .product-icon { width: 40px; height: 40px; border-radius: 8px; background: var(--accent); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; margin-bottom: 1.5rem; font-family: var(--font-display); }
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
        
        .dark-section { 
          background: linear-gradient(135deg, rgba(67,56,202,0.95), rgba(124,58,237,0.9)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80') center/cover;
          color: #ffffff; padding: 8rem 0; 
        }
        .dark-section .section-label { color: var(--accent-light); }
        .dark-section .section-heading { color: #ffffff; }
        .dark-section p { color: var(--accent-light); }
        .story-box { max-width: 900px; margin: 0 auto; text-align: center; }
        .story-box p { font-size: 1.15rem; line-height: 1.8; margin-bottom: 1.5rem; }
        
        .timeline { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; box-shadow: var(--shadow-sm); }
        .timeline-step { background: var(--bg-surface); padding: 3rem 2.5rem; border-right: 1px solid var(--border); position: relative; transition: var(--transition); }
        .timeline-step:nth-child(even) { background: var(--bg-alt); }
        .timeline-step:hover { background: var(--accent); color: white; transform: scale(1.02); z-index: 10; border-radius: 12px; box-shadow: var(--shadow-lg); border: none; }
        .timeline-step:hover .step-num, .timeline-step:hover h3, .timeline-step:hover p, .timeline-step:hover .step-icon { color: white; }
        .timeline-step:last-child { border-right: none; }
        .step-icon { font-size: 2rem; margin-bottom: 1rem; color: var(--accent); }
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
          .hero-visual { display: none; }
          .split-header { flex-direction: column; gap: 1.5rem; }
          .cta-banner { flex-direction: column; text-align: center; padding: 4rem 2rem; }
          .timeline { grid-template-columns: 1fr; }
          .timeline-step { border-right: none; border-bottom: 1px solid var(--border); }
          .stats-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 768px) {
          .hero-title { font-size: 3rem; }
          .section-heading { font-size: 2.25rem; }
          .cta-actions { flex-direction: column; width: 100%; }
          .cta-actions a { width: 100%; }
          .stats-grid { grid-template-columns: 1fr; }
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
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80" alt="Field worker" loading="lazy" />
              <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&q=80" alt="Fleet" loading="lazy" />
              <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=80" alt="Command Center" loading="lazy" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" alt="Dashboard" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value"><AnimatedCounter target={99} suffix=".2%" /></div>
              <div className="stat-label">Workflow Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-value"><AnimatedCounter target={2} suffix=".4M+" /></div>
              <div className="stat-label">Data syncs processed</div>
            </div>
            <div className="stat-item">
              <div className="stat-value"><AnimatedCounter target={9} /></div>
              <div className="stat-label">Product modules</div>
            </div>
            <div className="stat-item">
              <div className="stat-value"><AnimatedCounter target={6} /></div>
              <div className="stat-label">Industries served</div>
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
              { num: '01', title: 'Operational Platforms', desc: 'Custom portals for field teams, managers, customers, suppliers, service agents, and executives.', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80' },
              { num: '02', title: 'AI Automation', desc: 'Document extraction, ticket routing, recommendations, workflow triggers, and internal copilots.', img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80' },
              { num: '03', title: 'Business Intelligence', desc: 'Live dashboards, audit-ready reports, KPI tracking, and data pipelines connected to real systems.', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80' },
            ].map((c, i) => (
              <div key={i} className={`what-nexora-card reveal reveal-delay-${i + 1}`}>
                <div className="card-img"><img src={c.img} alt={c.title} className="img-cover" loading="lazy" /></div>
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
                <div className="product-icon">{p.initial}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="card-arrow">Explore module →</span>
              </Link>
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
              { n: '01', icon: '🔍', title: 'Discover', desc: 'Map business goals, users, workflows, data sources, compliance needs, and success metrics.' },
              { n: '02', icon: '📐', title: 'Design', desc: 'Create the information architecture, screens, data model, API contracts, and implementation roadmap.' },
              { n: '03', icon: '⚙️', title: 'Build', desc: 'Develop secure frontends, backends, databases, integrations, automations, dashboards, and admin tools.' },
              { n: '04', icon: '🛡️', title: 'Support', desc: 'Monitor, improve, document, and extend the system as new requirements appear.' },
            ].map((s, i) => (
              <div key={i} className={`timeline-step reveal reveal-delay-${i + 1}`}>
                <div className="step-icon">{s.icon}</div>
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
    </PageTransition>
  );
}