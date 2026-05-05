import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const principles = [
  { title: 'Business First', desc: 'Every feature must support a real operational, financial, or customer outcome.' },
  { title: 'Data Clarity', desc: 'Clean database design and reporting logic are treated as core product work.' },
  { title: 'Security Aware', desc: 'Authentication, access control, auditability, and deployment practices are considered early.' },
  { title: 'Supportable Builds', desc: 'Systems are documented and structured so they can be maintained after launch.' },
];

export default function About() {
  return (
    <PageTransition>
      <style>{`
        .detail-table { display: grid; grid-template-columns: 1fr 1fr; background: var(--border); border-radius: 12px; overflow: hidden; margin-top: 2rem; border: 1px solid var(--border); gap: 1px; }
        .detail-row { background: var(--bg-surface); padding: 1.5rem 2rem; display: flex; flex-direction: column; gap: 0.5rem; transition: background 0.2s ease; }
        .detail-row:hover { background: var(--bg-alt); }
        .detail-row dt { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); font-family: var(--font-body); }
        .detail-row dd { color: var(--text-main); font-size: 1rem; font-weight: 500; }
        .detail-row dd a { color: var(--accent); text-decoration: underline; text-decoration-color: transparent; transition: text-decoration-color 0.2s; }
        .detail-row dd a:hover { text-decoration-color: var(--accent); }
        .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start; }
        .principles-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
        .principle-card { background: var(--bg-surface); border: 1px solid var(--border); border-left: 4px solid var(--accent); border-radius: 8px; padding: 2.5rem; transition: var(--transition); box-shadow: var(--shadow-sm); }
        .principle-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
        .principle-card h3 { font-size: 1.25rem; margin-bottom: 0.75rem; }
        .principle-card p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.7; }
        .story-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px; padding: 4rem; box-shadow: var(--shadow-md); }
        .story-card p { color: var(--text-muted); margin-bottom: 1.5rem; line-height: 1.8; font-size: 1.05rem; }
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
        .page-header-banner { background: linear-gradient(to right, rgba(255,255,255,0.95) 40%, transparent), url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400&q=80') center/cover; padding: 6rem 0; }
        .team-values-img { width: 100%; border-radius: 12px; box-shadow: var(--shadow-lg); object-fit: cover; height: 100%; min-height: 400px; }
        @media (max-width: 768px) { .about-grid { grid-template-columns: 1fr; } .detail-table { grid-template-columns: 1fr; } .story-card { padding: 2.5rem; } }
      `}</style>

      <div className="page-header page-header-banner">
        <div className="container">
          <div style={{ maxWidth: '600px' }}>
            <span className="section-label">About Nexora Labs</span>
            <h1 className="page-title" style={{ fontSize: '2.8rem' }}>California LLC for custom programming and technical product delivery.</h1>
            <p className="page-subtitle">Nexora Labs LLC helps organizations replace scattered tools, manual work, and fragile spreadsheets with secure software systems that are clear, measurable, and easier to operate.</p>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Company Profile</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '1.5rem', fontSize: '1.05rem' }}>NEXORA LABS LLC is an active California limited liability company focused on professional, scientific, and technical services, including custom computer programming services under NAICS subcode 541511.</p>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem' }}>The company is built around practical engineering: understand the workflow, model the data correctly, build the product carefully, and support the system after launch.</p>
            </div>
            <div>
              <dl className="detail-table">
                {[
                  ['Legal Name', 'NEXORA LABS LLC'],
                  ['State Status', 'Active / Good Standing'],
                  ['Formation State', 'California'],
                  ['Entity Type', 'LLC'],
                  ['NAICS Code', 'Professional, Scientific, and Technical Services (54)'],
                  ['NAICS Subcode', 'Custom Computer Programming Services (541511)'],
                  ['EIN', '35-2955297'],
                  ['Email', <a href="mailto:info@nxoralabs.com">info@nxoralabs.com</a>],
                  ['Address', '3400 Cottage Way, Ste G2 #34672, Sacramento, California 95825 US'],
                  ['Website', <a href="https://nxoralabs.com" target="_blank" rel="noreferrer">nxoralabs.com</a>],
                ].map(([label, val], i) => (
                  <div key={i} className="detail-row"><dt>{label}</dt><dd>{val}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="about-grid" style={{ alignItems: 'stretch' }}>
            <div className="story-card" style={{ height: '100%' }}>
              <span className="section-label">Company Story</span>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Why Nexora Labs exists.</h2>
              <p>Nexora Labs was created for companies that have outgrown manual operations but do not want software that becomes another source of confusion. The company brings together custom programming, workflow design, automation, data organization, and support thinking in one delivery model.</p>
              <p>The goal is to help clients move from scattered spreadsheets, disconnected tools, repeated data entry, and unclear reports into systems that are easier to use and easier to trust.</p>
              <p>Nexora Labs LLC is based in California and serves clients that need practical technical execution: secure web applications, dashboards, integrations, AI-assisted workflows, and dependable support processes.</p>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80" alt="Team values" className="team-values-img" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section-label">Principles</span>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>How Nexora thinks about software.</h2>
          <div className="principles-grid">
            {principles.map((p, i) => (
              <div key={i} className="principle-card">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to work with Nexora?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>Start a conversation about your next system or project.</p>
          <Link to="/contact" className="btn-primary">Contact Nexora</Link>
        </div>
      </section>
    </PageTransition>
  );
}