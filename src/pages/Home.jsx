import React, { useEffect, useRef } from 'react';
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

const clients = [
  { name: 'Sanofi',         logo: 'https://logo.clearbit.com/sanofi.com' },
  { name: "Dunkin' Donuts", logo: 'https://logo.clearbit.com/dunkindonuts.com' },
  { name: 'La Zurdé',       logo: 'https://logo.clearbit.com/lazurde.com' },
  { name: 'Doha Bank',      logo: 'https://logo.clearbit.com/dohabank.com.qa' },
  { name: 'Unionair',       logo: 'https://logo.clearbit.com/unionair.com.eg' },
];

const allClients = [...clients, ...clients];

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); }
      }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function ClientLogo({ name, logo }) {
  const imgRef = useRef(null);
  const fallbackRef = useRef(null);
  return (
    <div className="client-logo-card">
      <img
        ref={imgRef}
        src={logo}
        alt={name}
        className="client-logo-img"
        onError={() => {
          if (imgRef.current) imgRef.current.style.display = 'none';
          if (fallbackRef.current) fallbackRef.current.style.display = 'flex';
        }}
      />
      <span ref={fallbackRef} className="client-logo-fallback" style={{ display: 'none' }}>{name}</span>
    </div>
  );
}

export default function Home() {
  useScrollReveal();

  return (
    <PageTransition>
      <style>{`
        /* ─── Scroll reveal ─── */
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .revealed { opacity: 1; transform: none; }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.18s; }
        .reveal-delay-3 { transition-delay: 0.26s; }
        .reveal-delay-4 { transition-delay: 0.34s; }

        /* ─── Video Hero ─── */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: #07101f;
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
          opacity: 0.55;
        }
        .hero-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            120deg,
            rgba(4,12,30,0.88) 0%,
            rgba(8,18,45,0.72) 55%,
            rgba(4,12,30,0.50) 100%
          );
        }
        .hero-inner {
          position: relative;
          z-index: 1;
          width: 100%;
          padding: 130px 0 90px;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.18);
          color: rgba(255,255,255,0.85);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 0.45rem 1rem;
          border-radius: 999px;
          margin-bottom: 1.75rem;
          font-family: var(--font-body);
          backdrop-filter: blur(8px);
        }
        .hero-badge::before {
          content: '';
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #00f0ff;
          animation: blink 2s infinite;
          flex-shrink: 0;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.25} }
        .hero-title {
          font-size: clamp(2rem, 3.5vw, 3.25rem);
          font-weight: 800;
          color: #ffffff;
          line-height: 1.12;
          margin-bottom: 1.25rem;
          max-width: 780px;
          letter-spacing: -0.025em;
        }
        .hero-accent { color: #00f0ff; }
        .hero-sub {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.68);
          max-width: 580px;
          line-height: 1.75;
          margin-bottom: 2.25rem;
        }
        .hero-btns { display: flex; gap: 0.85rem; flex-wrap: wrap; }
        .btn-hero-primary {
          background: var(--accent);
          color: #fff;
          padding: 0.75rem 1.75rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          transition: var(--transition);
          box-shadow: 0 4px 14px rgba(67,56,202,0.45);
        }
        .btn-hero-primary:hover { background: var(--accent-hover); transform: translateY(-2px); color: #fff; }
        .btn-hero-ghost {
          color: rgba(255,255,255,0.85);
          padding: 0.75rem 1.75rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          border: 1.5px solid rgba(255,255,255,0.25);
          transition: var(--transition);
        }
        .btn-hero-ghost:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.5); color: #fff; }
        .hero-chips {
          display: flex;
          gap: 1.5rem;
          margin-top: 2.75rem;
          flex-wrap: wrap;
        }
        .hero-chips span {
          color: rgba(255,255,255,0.5);
          font-size: 0.82rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          letter-spacing: 0.03em;
        }
        .hero-chips .dot {
          display: inline-block;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #00f0ff;
          flex-shrink: 0;
        }

        /* ─── Stats ─── */
        .stats-section { padding: 3.5rem 0; border-bottom: 1px solid var(--border); background: #fff; }
        .stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 0; }
        .stat-item {
          padding: 1.5rem 2rem;
          text-align: center;
          border-right: 1px solid var(--border);
          transition: background 0.2s;
        }
        .stat-item:last-child { border-right: none; }
        .stat-item:hover { background: var(--bg-alt); }
        .stat-value { font-size: 2.6rem; font-weight: 800; font-family: var(--font-display); color: var(--accent); line-height: 1; margin-bottom: 0.4rem; }
        .stat-label { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.07em; }

        /* ─── Clients ─── */
        .clients-section {
          padding: 4rem 0;
          background: var(--bg-alt);
          border-bottom: 1px solid var(--border);
          overflow: hidden;
        }
        .clients-eyebrow {
          text-align: center;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 2.5rem;
          font-family: var(--font-body);
        }
        .clients-marquee-wrap {
          position: relative;
          overflow: hidden;
        }
        .clients-marquee-wrap::before,
        .clients-marquee-wrap::after {
          content: '';
          position: absolute;
          top: 0; bottom: 0;
          width: 140px;
          z-index: 2;
          pointer-events: none;
        }
        .clients-marquee-wrap::before { left: 0; background: linear-gradient(to right, var(--bg-alt), transparent); }
        .clients-marquee-wrap::after { right: 0; background: linear-gradient(to left, var(--bg-alt), transparent); }
        .clients-track {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: clients-scroll 28s linear infinite;
        }
        .clients-track:hover { animation-play-state: paused; }
        @keyframes clients-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .client-logo-card {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 180px;
          height: 80px;
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 1rem 1.5rem;
          transition: border-color 0.2s, box-shadow 0.2s;
          flex-shrink: 0;
        }
        .client-logo-card:hover { border-color: var(--accent); box-shadow: var(--shadow-md); }
        .client-logo-img {
          max-width: 120px;
          max-height: 44px;
          object-fit: contain;
          filter: grayscale(1) opacity(0.65);
          transition: filter 0.3s;
        }
        .client-logo-card:hover .client-logo-img { filter: grayscale(0) opacity(1); }
        .client-logo-fallback {
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text-muted);
          text-align: center;
        }

        /* ─── Section commons ─── */
        .h-section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.78rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.75rem; display: block; }
        .h-section-title { font-size: 2rem; font-weight: 800; color: var(--text-main); line-height: 1.2; letter-spacing: -0.02em; margin-bottom: 0.75rem; }
        .h-section-sub { color: var(--text-muted); font-size: 1rem; line-height: 1.7; max-width: 640px; }
        .split-hdr { display: flex; align-items: flex-start; justify-content: space-between; gap: 3rem; margin-bottom: 3rem; }

        /* ─── What we build ─── */
        .build-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px,1fr)); gap: 1.5rem; }
        .build-card { background: #fff; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; transition: var(--transition); box-shadow: var(--shadow-sm); }
        .build-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
        .build-card-img { height: 180px; overflow: hidden; }
        .build-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .build-card:hover .build-card-img img { transform: scale(1.06); }
        .build-card-body { padding: 1.5rem 1.75rem 2rem; }
        .build-card-num { font-size: 0.7rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.6rem; font-family: var(--font-body); }
        .build-card-body h3 { font-size: 1.15rem; margin-bottom: 0.6rem; }
        .build-card-body p { color: var(--text-muted); font-size: 0.93rem; line-height: 1.65; }

        /* ─── Products ─── */
        .prod-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px,1fr)); gap: 1.25rem; }
        .prod-card { background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 1.75rem 2rem; transition: var(--transition); display: block; color: inherit; box-shadow: var(--shadow-sm); }
        .prod-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: var(--accent); }
        .prod-icon { width: 36px; height: 36px; border-radius: 8px; background: var(--accent-light); color: var(--accent); display: flex; align-items: center; justify-content: center; font-weight: 800; margin-bottom: 1.25rem; font-size: 0.75rem; font-family: var(--font-display); }
        .prod-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; }
        .prod-card p { color: var(--text-muted); font-size: 0.88rem; line-height: 1.65; }
        .prod-card .arrow { display: inline-block; margin-top: 1.25rem; color: var(--accent); font-weight: 600; font-size: 0.82rem; }

        /* ─── Dark CTA ─── */
        .dark-cta {
          background: linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%);
          padding: 6rem 0;
        }
        .dark-cta h2 { font-size: 2rem; color: #fff; margin-bottom: 0.75rem; max-width: 640px; letter-spacing: -0.02em; }
        .dark-cta p { color: rgba(255,255,255,0.65); font-size: 1rem; margin-bottom: 2.25rem; }
        .dark-cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 3rem; }
        .dark-cta-btns { display: flex; gap: 0.85rem; flex-shrink: 0; }
        .btn-white { background: #fff; color: var(--accent); padding: 0.75rem 1.75rem; border-radius: 8px; font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; transition: var(--transition); }
        .btn-white:hover { background: var(--bg-alt); color: var(--accent); }
        .btn-ghost-white { color: rgba(255,255,255,0.85); padding: 0.75rem 1.75rem; border-radius: 8px; font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; border: 1.5px solid rgba(255,255,255,0.3); transition: var(--transition); }
        .btn-ghost-white:hover { background: rgba(255,255,255,0.1); color: #fff; border-color: rgba(255,255,255,0.6); }

        /* ─── Delivery ─── */
        .delivery-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px,1fr)); gap: 0; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
        .delivery-step { background: #fff; padding: 2.25rem 2rem; border-right: 1px solid var(--border); transition: var(--transition); }
        .delivery-step:last-child { border-right: none; }
        .delivery-step:hover { background: var(--accent); }
        .delivery-step:hover .step-num, .delivery-step:hover h3, .delivery-step:hover p, .delivery-step:hover .step-ico { color: #fff !important; }
        .step-ico { font-size: 1.75rem; margin-bottom: 0.85rem; color: var(--accent); }
        .step-num { font-size: 0.7rem; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.6rem; font-family: var(--font-body); }
        .delivery-step h3 { font-size: 1rem; font-weight: 700; margin-bottom: 0.6rem; }
        .delivery-step p { color: var(--text-muted); font-size: 0.88rem; line-height: 1.65; }

        /* ─── Responsive ─── */
        @media (max-width: 992px) {
          .split-hdr { flex-direction: column; gap: 1rem; }
          .stats-grid { grid-template-columns: 1fr 1fr; }
          .dark-cta-inner { flex-direction: column; text-align: center; align-items: flex-start; }
          .delivery-grid { grid-template-columns: 1fr 1fr; }
          .delivery-step { border-bottom: 1px solid var(--border); }
        }
        @media (max-width: 640px) {
          .hero-inner { padding: 100px 0 70px; }
          .stats-grid { grid-template-columns: 1fr 1fr; gap: 0; }
          .stat-item { border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); }
          .delivery-grid { grid-template-columns: 1fr; }
          .dark-cta-btns { flex-direction: column; }
          .dark-cta-inner { gap: 2rem; }
          .dark-cta h2 { font-size: 1.65rem; }
        }
      `}</style>

      {/* ── Video Hero ── */}
      <section className="hero">
        <div className="hero-video-bg">
          <video
            autoPlay muted loop playsInline
            poster="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=60"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-traffic-in-the-city-at-night-11-large.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-traffic-at-night-11-large.mp4" type="video/mp4" />
          </video>
          <div className="hero-gradient" />
        </div>
        <div className="hero-inner">
          <div className="container">
            <div className="hero-badge">NEXORA LABS — Nasr City, Egypt</div>
            <h1 className="hero-title">
              Fleet &amp; workforce intelligence<br />
              built for <span className="hero-accent">operational scale.</span>
            </h1>
            <p className="hero-sub">
              GPS tracking, fleet control, field workforce management, and AI-powered dashboards — deployed across 11 countries for 38,000+ users since 2009.
            </p>
            <div className="hero-btns">
              <Link to="/contact" className="btn-hero-primary">Request a Demo</Link>
              <Link to="/products" className="btn-hero-ghost">Explore Platform</Link>
            </div>
            <div className="hero-chips">
              {['GPS Tracking', 'Fleet Management', 'Workforce Control', 'Live Dashboards'].map(t => (
                <span key={t}><span className="dot" />{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-section">
        <div className="container" style={{ padding: 0 }}>
          <div className="stats-grid">
            {[
              { val: 38000, suf: '+', label: 'Users' },
              { val: 11,    suf: '',  label: 'Countries' },
              { val: 58,    suf: '',  label: 'Distributors' },
              { val: 12,    suf: '+', label: 'Years of Growth' },
            ].map((s, i) => (
              <div key={i} className="stat-item">
                <div className="stat-value"><AnimatedCounter target={s.val} suffix={s.suf} /></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Clients ── */}
      <section className="clients-section">
        <p className="clients-eyebrow">Companies we've worked with</p>
        <div className="clients-marquee-wrap">
          <div className="clients-track">
            {allClients.map((c, i) => (
              <ClientLogo key={i} name={c.name} logo={c.logo} />
            ))}
          </div>
        </div>
      </section>

      {/* ── What Nexora Builds ── */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="split-hdr reveal">
            <div>
              <span className="h-section-label">What We Build</span>
              <h2 className="h-section-title">Complete operational platforms,<br />not isolated tools.</h2>
            </div>
            <p className="h-section-sub">Nexora combines GPS intelligence, workforce automation, and business dashboards into unified systems that scale with your operations.</p>
          </div>
          <div className="build-grid">
            {[
              { num: '01', title: 'Fleet & Field Platforms', desc: 'Real-time vehicle tracking, route planning, driver behavior, and field workforce coordination.', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80' },
              { num: '02', title: 'Command & Control Centers', desc: 'Live incident management, video surveillance, map overlays, and supervisory dashboards.', img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80' },
              { num: '03', title: 'Business Intelligence', desc: 'AI-powered dashboards, audit-ready reports, KPI tracking, and real-time data pipelines.', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80' },
            ].map((c, i) => (
              <div key={i} className={`build-card reveal reveal-delay-${i + 1}`}>
                <div className="build-card-img"><img src={c.img} alt={c.title} loading="lazy" /></div>
                <div className="build-card-body">
                  <div className="build-card-num">{c.num}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section className="section" style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div className="split-hdr reveal">
            <div>
              <span className="h-section-label">Platform Modules</span>
              <h2 className="h-section-title">Nine powerful modules,<br />one connected platform.</h2>
            </div>
            <p className="h-section-sub">From field visits to fleet routes, command rooms to compliance — every module is built to integrate with the others.</p>
          </div>
          <div className="prod-grid">
            {products.map((p, i) => (
              <Link to={`/products/${p.slug}`} key={i} className={`prod-card reveal reveal-delay-${(i % 4) + 1}`}>
                <div className="prod-icon">{p.initial}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="arrow">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Delivery Process ── */}
      <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ marginBottom: '2.5rem', maxWidth: '560px' }} className="reveal">
            <span className="h-section-label">How We Deliver</span>
            <h2 className="h-section-title">From idea to production — with support beyond launch.</h2>
          </div>
          <div className="delivery-grid">
            {[
              { n: '01 — Discover', ico: '🔍', title: 'Discover', desc: 'Map goals, users, workflows, data sources, and success metrics.' },
              { n: '02 — Design',   ico: '📐', title: 'Design',   desc: 'Architecture, screens, data model, API contracts, and roadmap.' },
              { n: '03 — Build',    ico: '⚙️', title: 'Build',    desc: 'Secure frontends, backends, integrations, automations, and admin tools.' },
              { n: '04 — Support',  ico: '🛡️', title: 'Support',  desc: 'Monitor, extend, and document the system as requirements evolve.' },
            ].map((s, i) => (
              <div key={i} className={`delivery-step reveal reveal-delay-${i + 1}`}>
                <div className="step-ico">{s.ico}</div>
                <div className="step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dark CTA ── */}
      <section className="dark-cta">
        <div className="container">
          <div className="dark-cta-inner reveal">
            <div>
              <h2>Tell us what system you need. We'll build it to scale.</h2>
              <p>Start with your challenge. Get a clear technical plan from Nexora.</p>
            </div>
            <div className="dark-cta-btns">
              <Link to="/contact" className="btn-white">Contact Nexora</Link>
              <Link to="/products" className="btn-ghost-white">View Modules</Link>
            </div>
          </div>
        </div>
      </section>

    </PageTransition>
  );
}
