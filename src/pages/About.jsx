import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const principles = [
  { title: 'Business First', desc: 'Every feature must support a real operational, financial, or customer outcome.' },
  { title: 'Data Clarity', desc: 'Clean database design and reporting logic are treated as core product work.' },
  { title: 'Security Aware', desc: 'Authentication, access control, auditability, and deployment practices are considered early.' },
  { title: 'Supportable Builds', desc: 'Systems are documented and structured so they can be maintained after launch.' },
];

const milestones = [
  {
    year: '2009',
    title: 'Founded with a GPS vision',
    body: 'Nexora was established as a leading player in fleet management solutions. A GPS-based platform that makes it possible and easy to track vehicles for individuals and entire fleets for companies of all sizes.',
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&q=80',
  },
  {
    year: '2012',
    title: 'Crossing 1K tracked elements',
    body: 'By 2012 Nexora crossed 1,000 tracked elements across 300+ companies in 5 countries. By 2016, Nexora developed an advanced Fleet Management Solution enabling companies to control fleet expenses, enhance mobile asset value, and reduce depreciation rate.',
    img: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=700&q=80',
  },
  {
    year: '2018',
    title: 'Joining United Group — a complete platform',
    body: 'By 2018 Nexora crossed 10,000 tracked elements across 1,200+ companies in 11 countries. Nexora joined United Group and launched a complete platform based on GPS tracking of vehicles, entire fleets, and workforce processes — automating the full supply and demand cycle of sales, services, and product delivery.',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700&q=80',
  },
];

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

export default function About() {
  useScrollReveal();
  return (
    <PageTransition>
      <style>{`
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .revealed { opacity: 1; transform: none; }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.18s; }
        .reveal-delay-3 { transition-delay: 0.26s; }

        .about-section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.78rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.75rem; display: block; }

        /* ─ Company profile grid ─ */
        .detail-table { display: grid; grid-template-columns: 1fr 1fr; background: var(--border); border-radius: 10px; overflow: hidden; border: 1px solid var(--border); gap: 1px; }
        .detail-row { background: var(--bg-surface); padding: 1.25rem 1.5rem; display: flex; flex-direction: column; gap: 0.4rem; transition: background 0.15s; }
        .detail-row:hover { background: var(--bg-alt); }
        .detail-row dt { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); font-family: var(--font-body); }
        .detail-row dd { color: var(--text-main); font-size: 0.95rem; font-weight: 500; }
        .detail-row dd a { color: var(--accent); }
        .detail-row dd a:hover { text-decoration: underline; }
        .about-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start; }

        /* ─ Who We Are timeline ─ */
        .who-section {
          padding: 6rem 0;
          background: var(--bg-alt);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }
        .who-intro { max-width: 560px; margin-bottom: 4rem; }
        .who-intro h2 { font-size: 2rem; font-weight: 800; margin-bottom: 0.75rem; letter-spacing: -0.02em; }
        .who-intro p { color: var(--text-muted); font-size: 1rem; line-height: 1.7; }
        .who-timeline { display: flex; flex-direction: column; gap: 0; }
        .who-item {
          display: grid;
          grid-template-columns: 100px 1fr;
          gap: 0;
          border-top: 1px solid var(--border);
        }
        .who-item:last-child { border-bottom: 1px solid var(--border); }
        .who-year-col {
          padding: 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: flex-start;
          border-right: 1px solid var(--border);
          background: #fff;
        }
        .who-year {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--accent);
          letter-spacing: -0.03em;
        }
        .who-content {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 2.5rem;
          padding: 2.5rem;
          background: #fff;
          transition: background 0.2s;
        }
        .who-item:hover .who-content { background: var(--bg-alt); }
        .who-item:hover .who-year-col { background: var(--bg-alt); }
        .who-content h3 { font-size: 1.1rem; font-weight: 700; margin-bottom: 0.65rem; }
        .who-content p { color: var(--text-muted); font-size: 0.92rem; line-height: 1.7; }
        .who-img { border-radius: 8px; overflow: hidden; height: 160px; }
        .who-img img { width: 100%; height: 100%; object-fit: cover; }

        /* ─ Principles ─ */
        .principles-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px,1fr)); gap: 1.25rem; }
        .principle-card { background: #fff; border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 8px; padding: 1.75rem 2rem; transition: var(--transition); }
        .principle-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
        .principle-card h3 { font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; }
        .principle-card p { color: var(--text-muted); font-size: 0.88rem; line-height: 1.7; }

        /* ─ Story card ─ */
        .story-card { background: #fff; border: 1px solid var(--border); border-radius: 12px; padding: 3rem; box-shadow: var(--shadow-sm); }
        .story-card p { color: var(--text-muted); margin-bottom: 1.25rem; line-height: 1.8; font-size: 0.96rem; }
        .team-img { width: 100%; border-radius: 10px; box-shadow: var(--shadow-lg); object-fit: cover; height: 100%; min-height: 350px; }

        /* ─ Responsive ─ */
        @media (max-width: 900px) {
          .about-2col { grid-template-columns: 1fr; gap: 2.5rem; }
          .detail-table { grid-template-columns: 1fr; }
          .who-item { grid-template-columns: 1fr; }
          .who-year-col { border-right: none; border-bottom: 1px solid var(--border); padding: 1.5rem 2rem; }
          .who-content { grid-template-columns: 1fr; }
          .who-img { height: 200px; }
          .story-card { padding: 2rem; }
          .team-img { min-height: 250px; }
        }
        @media (max-width: 640px) {
          .who-section { padding: 4rem 0; }
          .who-intro { margin-bottom: 2.5rem; }
          .who-intro h2 { font-size: 1.65rem; }
        }
      `}</style>

      {/* ── Hero banner ── */}
      <div style={{
        background: 'linear-gradient(to right, rgba(255,255,255,0.95) 40%, rgba(255,255,255,0.7)), url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400&q=80) center/cover',
        padding: '9rem 0 5rem',
        borderBottom: '1px solid var(--border)',
      }}>
        <div className="container">
          <div style={{ maxWidth: '580px' }}>
            <span className="about-section-label">About Nexora</span>
            <h1 className="page-title">Fleet &amp; workforce software built from the ground up since 2009.</h1>
            <p className="page-subtitle">Nexora helps organizations move from disconnected tools and manual work to unified, GPS-powered systems that are measurable and easy to operate.</p>
          </div>
        </div>
      </div>

      {/* ── Company profile ── */}
      <section className="section">
        <div className="container">
          <div className="about-2col reveal">
            <div>
              <span className="about-section-label">Company Profile</span>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Built around practical engineering.</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '1rem', fontSize: '0.96rem' }}>NEXORA LABS LLC focuses on professional, scientific, and technical services — specifically custom computer programming under NAICS 541511.</p>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '0.96rem' }}>The approach is simple: understand the workflow, model the data correctly, build the product carefully, and support the system after launch.</p>
            </div>
            <div>
              <dl className="detail-table">
                {[
                  ['Legal Name', 'NEXORA LABS LLC'],
                  ['Status', 'Active / Good Standing'],
                  ['Entity', 'LLC'],
                  ['NAICS', 'Custom Computer Programming (541511)'],
                  ['EIN', '35-2955297'],
                  ['Email', <a href="mailto:info@nxoralabs.com">info@nxoralabs.com</a>],
                  ['Address', '3400 Cottage Way, Ste G2 #34672, Sacramento, CA 95825 US'],
                  ['Website', <a href="https://nxoralabs.com" target="_blank" rel="noreferrer">nxoralabs.com</a>],
                ].map(([label, val], i) => (
                  <div key={i} className="detail-row"><dt>{label}</dt><dd>{val}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── Who We Are ── */}
      <section className="who-section">
        <div className="container">
          <div className="who-intro reveal">
            <span className="about-section-label">Who We Are</span>
            <h2>Tracking the future since 2009.</h2>
            <p>From a GPS startup to a complete operational platform trusted by 38,000+ users across 11 countries — this is the Nexora story.</p>
          </div>
          <div className="who-timeline">
            {milestones.map((m, i) => (
              <div key={i} className={`who-item reveal reveal-delay-${i + 1}`}>
                <div className="who-year-col">
                  <span className="who-year">{m.year}</span>
                </div>
                <div className="who-content">
                  <div>
                    <h3>{m.title}</h3>
                    <p>{m.body}</p>
                  </div>
                  <div className="who-img">
                    <img src={m.img} alt={m.title} loading="lazy" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Story + Photo ── */}
      <section className="section">
        <div className="container">
          <div className="about-2col reveal">
            <div className="story-card">
              <span className="about-section-label">Company Story</span>
              <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', fontWeight: 800 }}>Why Nexora exists.</h2>
              <p>Nexora was created for companies that have outgrown manual operations but don't want software that becomes another source of confusion.</p>
              <p>The goal: move clients from scattered spreadsheets, disconnected tools, and unclear reports into systems that are easier to use and easier to trust.</p>
              <p>Based in Sacramento, CA, Nexora serves clients who need practical technical execution — secure web applications, dashboards, IoT integrations, AI-assisted workflows, and dependable support.</p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80" alt="Nexora team" className="team-img" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="section" style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <span className="about-section-label">Principles</span>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '2.5rem', letterSpacing: '-0.02em' }}>How Nexora thinks about software.</h2>
          <div className="principles-grid">
            {principles.map((p, i) => (
              <div key={i} className={`principle-card reveal reveal-delay-${i + 1}`}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section" style={{ background: '#fff', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.75rem' }}>Ready to work with Nexora?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1rem' }}>Start a conversation about your next system or project.</p>
          <Link to="/contact" className="btn-primary">Contact Nexora</Link>
        </div>
      </section>
    </PageTransition>
  );
}
