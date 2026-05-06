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

const whoWeAre = [
  {
    year: '2009',
    text: 'Nexora is a leading player in fleet management solutions since 2009. A GPS based solution that makes it possible and easy to track vehicles for individuals and an entire fleet for companies.',
  },
  {
    year: '2012',
    text: 'By 2012 Nexora crossed 1K tracked elements of 300+ companies in 5 countries. By 2016 Nexora developed an advanced Fleet Management Solution which enables companies to control fleet expenses, enhance the value of their mobile assets, and reduce depreciation rate.',
  },
  {
    year: '2018',
    text: 'By 2018 Nexora crossed 10K tracked elements of 1200+ companies in 11 countries. By end of 2018 Nexora joined United Group and developed a complete platform based on GPS tracking of vehicles, entire fleet, and workforce processes — automating the supply and demand cycle of sales, services, and product delivery.',
  },
];

const clients = [
  'Doha', "Dunkin' Donuts", 'Unionair', 'La Zurdé', 'Sanofi',
  'Doha', "Dunkin' Donuts", 'Unionair', 'La Zurdé', 'Sanofi',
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

        /* ── Video Hero ── */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .hero-video-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-video-bg video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .hero-video-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(6,9,19,0.82) 0%, rgba(15,21,36,0.70) 60%, rgba(0,7,30,0.60) 100%);
        }
        .hero-content-wrap {
          position: relative;
          z-index: 1;
          width: 100%;
          padding: 120px 0 80px;
        }
        .hero-tag {
          display: inline-block;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.5rem 1.1rem;
          border-radius: 999px;
          margin-bottom: 2rem;
          font-family: var(--font-body);
          backdrop-filter: blur(6px);
        }
        .hero-title {
          font-size: clamp(2.4rem, 5vw, 5rem);
          margin-bottom: 1.5rem;
          color: #ffffff;
          line-height: 1.08;
          max-width: 820px;
        }
        .hero-title-accent { color: #00f0ff; }
        .hero-subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.75);
          margin-bottom: 2.5rem;
          max-width: 640px;
          line-height: 1.7;
        }
        .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
        .hero-actions .btn-primary { background: #4338ca; color: #fff; animation: none; }
        .hero-actions .btn-primary:hover { background: #3730a3; }
        .hero-actions .btn-outline-white {
          background: transparent;
          border: 1.5px solid rgba(255,255,255,0.5);
          color: #ffffff;
          padding: 0.75rem 1.5rem;
          border-radius: 999px;
          font-weight: 600;
          font-size: 0.95rem;
          display: inline-flex;
          align-items: center;
          transition: var(--transition);
        }
        .hero-actions .btn-outline-white:hover {
          background: rgba(255,255,255,0.12);
          border-color: #fff;
        }
        .hero-chips {
          display: flex;
          gap: 1.5rem;
          margin-top: 3rem;
          flex-wrap: wrap;
        }
        .hero-chips span {
          color: rgba(255,255,255,0.6);
          font-size: 0.88rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }
        .hero-chips .dot {
          display: inline-block;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #00f0ff;
        }

        /* ── Stats ── */
        .stats-section { padding: 4rem 0; background: var(--bg-main); border-bottom: 1px solid var(--border); }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; text-align: center; }
        .stat-item { padding: 1rem; }
        .stat-value { font-size: 3.5rem; font-weight: 800; font-family: var(--font-display); color: var(--accent); line-height: 1; margin-bottom: 0.5rem; }
        .stat-label { font-size: 0.9rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }

        /* ── Who We Are ── */
        .who-we-are { padding: 6rem 0; background: var(--bg-alt); }
        .who-timeline { position: relative; margin-top: 4rem; padding-left: 2rem; }
        .who-timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 3px;
          background: linear-gradient(to bottom, var(--accent), #7c3aed, transparent);
          border-radius: 2px;
        }
        .who-item {
          position: relative;
          padding: 0 0 3.5rem 2.5rem;
        }
        .who-item:last-child { padding-bottom: 0; }
        .who-year-badge {
          position: absolute;
          left: -22px;
          top: 0;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--accent);
          color: #fff;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 0.7rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 0 4px var(--bg-alt), 0 0 0 6px var(--accent);
          letter-spacing: 0.02em;
        }
        .who-year-label {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--accent);
          margin-bottom: 0.75rem;
          line-height: 1;
        }
        .who-item p {
          color: var(--text-muted);
          font-size: 1.05rem;
          line-height: 1.8;
          max-width: 760px;
        }

        /* ── Clients Marquee ── */
        .clients-section { padding: 4rem 0; background: var(--bg-surface); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); overflow: hidden; }
        .clients-label { text-align: center; font-family: var(--font-body); font-weight: 700; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 2.5rem; }
        .marquee-outer { overflow: hidden; position: relative; }
        .marquee-outer::before, .marquee-outer::after {
          content: '';
          position: absolute;
          top: 0; bottom: 0;
          width: 120px;
          z-index: 2;
        }
        .marquee-outer::before { left: 0; background: linear-gradient(to right, var(--bg-surface), transparent); }
        .marquee-outer::after { right: 0; background: linear-gradient(to left, var(--bg-surface), transparent); }
        .marquee-track {
          display: flex;
          gap: 2rem;
          width: max-content;
          animation: marquee-scroll 22s linear infinite;
        }
        .marquee-track:hover { animation-play-state: paused; }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .client-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem 2.5rem;
          border: 1.5px solid var(--border);
          border-radius: 10px;
          background: var(--bg-alt);
          min-width: 160px;
          height: 72px;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.05rem;
          color: var(--text-muted);
          letter-spacing: -0.01em;
          white-space: nowrap;
          transition: border-color 0.2s, color 0.2s, box-shadow 0.2s;
          flex-shrink: 0;
        }
        .client-logo:hover { border-color: var(--accent); color: var(--accent); box-shadow: var(--shadow-md); }

        /* ── General sections ── */
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
        .section-heading { font-size: 3rem; margin-bottom: 1rem; color: var(--text-main); }
        .section-sub { color: var(--text-muted); max-width: 700px; font-size: 1.15rem; line-height: 1.7; }
        .split-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 4rem; margin-bottom: 4rem; }
        .bg-gray { background-color: var(--bg-alt); }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        .what-nexora-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 12px; padding: 2rem 2.5rem 3rem; transition: var(--transition); box-shadow: var(--shadow-sm); position: relative; overflow: hidden; }
        .what-nexora-card:hover { transform: translateY(-8px); box-shadow: var(--shadow-lg); }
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
        .cta-actions .btn-primary { background: #ffffff; color: var(--accent); animation: none; }
        .cta-actions .btn-primary:hover { background: var(--bg-alt); }
        .cta-actions .btn-outline { border-color: rgba(255,255,255,0.3); color: #ffffff; background: transparent; }
        .cta-actions .btn-outline:hover { background: rgba(255,255,255,0.1); border-color: #ffffff; }

        @media (max-width: 992px) {
          .split-header { flex-direction: column; gap: 1.5rem; }
          .cta-banner { flex-direction: column; text-align: center; padding: 4rem 2rem; }
          .timeline { grid-template-columns: 1fr; }
          .timeline-step { border-right: none; border-bottom: 1px solid var(--border); }
          .stats-grid { grid-template-columns: 1fr 1fr; }
          .who-timeline { padding-left: 1.5rem; }
          .who-year-label { font-size: 1.8rem; }
        }
        @media (max-width: 768px) {
          .section-heading { font-size: 2.25rem; }
          .cta-actions { flex-direction: column; width: 100%; }
          .cta-actions a { width: 100%; }
          .stats-grid { grid-template-columns: 1fr 1fr; }
          .who-timeline::before { left: 0; }
          .who-item { padding-left: 2rem; }
          .who-year-badge { left: -20px; width: 40px; height: 40px; font-size: 0.6rem; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr 1fr; gap: 1rem; }
          .stat-value { font-size: 2.5rem; }
          .hero-content-wrap { padding: 100px 0 60px; }
        }
      `}</style>

      {/* ── Hero with Video Background ── */}
      <section className="hero">
        <div className="hero-video-bg">
          <video autoPlay muted loop playsInline preload="auto">
            <source src="https://assets.mixkit.co/videos/preview/mixkit-busy-highway-at-night-4079-large.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-traffic-at-night-11-large.mp4" type="video/mp4" />
          </video>
          <div className="hero-video-overlay" />
        </div>
        <div className="hero-content-wrap">
          <div className="container">
            <div className="hero-tag">NEXORA LABS LLC — Nasr City</div>
            <h1 className="hero-title">
              Software systems for <span className="hero-title-accent">speed</span>, control, and clean data.
            </h1>
            <p className="hero-subtitle">
              Nexora Labs designs custom web applications, AI automation, dashboards, APIs, support portals, and operational platforms for teams that run complex daily work.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn-primary">Request Consultation</Link>
              <Link to="/products" className="btn-outline-white">Explore Products</Link>
            </div>
            <div className="hero-chips">
              {['GPS Tracking', 'Fleet Management', 'AI Workflows', 'Dashboards'].map(t => (
                <span key={t}><span className="dot" />{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value"><AnimatedCounter target={38000} suffix="+" /></div>
              <div className="stat-label">Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-value"><AnimatedCounter target={11} /></div>
              <div className="stat-label">Countries</div>
            </div>
            <div className="stat-item">
              <div className="stat-value"><AnimatedCounter target={58} /></div>
              <div className="stat-label">Distributors</div>
            </div>
            <div className="stat-item">
              <div className="stat-value"><AnimatedCounter target={12} suffix="+" /></div>
              <div className="stat-label">Years of Growth</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Who We Are ── */}
      <section className="who-we-are reveal">
        <div className="container">
          <span className="section-label">Who We Are</span>
          <h2 className="section-heading">Tracking the future since 2009.</h2>
          <div className="who-timeline">
            {whoWeAre.map((item, i) => (
              <div key={i} className={`who-item reveal reveal-delay-${i + 1}`}>
                <div className="who-year-badge">{item.year}</div>
                <div className="who-year-label">{item.year}</div>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Companies We Worked With ── */}
      <section className="clients-section">
        <p className="clients-label">Companies we worked with</p>
        <div className="marquee-outer">
          <div className="marquee-track">
            {clients.map((name, i) => (
              <div key={i} className="client-logo">{name}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What Nexora Builds ── */}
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

      {/* ── Products ── */}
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

      {/* ── Company Story ── */}
      <section className="dark-section reveal">
        <div className="container">
          <div className="story-box">
            <span className="section-label" style={{ justifyContent: 'center' }}>Company Story</span>
            <h2 className="section-heading" style={{ marginBottom: '2.5rem' }}>Built for practical digital transformation.</h2>
            <p>Nexora Labs was formed around a simple idea: many organizations do not need more disconnected software. They need one calm technical partner who can understand the work, organize the data, and build systems that make daily operations easier to manage.</p>
            <p>From Nasr City, Nexora Labs focuses on custom programming, AI-assisted workflows, integrations, dashboards, and support tools for companies that want professional software without unnecessary complexity.</p>
            <div style={{ marginTop: '3rem' }}>
              <Link to="/about" className="btn-outline" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff', background: 'transparent' }}>Read the Full Story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Delivery Process ── */}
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

      {/* ── CTA ── */}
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
