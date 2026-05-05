import React from 'react';
import { Link } from 'react-router-dom';

const industries = [
  { name: 'Information Technology', slug: 'information-technology', desc: 'Internal tools, support portals, integrations, monitoring, knowledge workflows, and client-facing SaaS products.' },
  { name: 'Logistics & Supply Chain', slug: 'logistics-supply-chain', desc: 'Dispatch workflows, shipment visibility, fleet integrations, inventory dashboards, and exception handling.' },
  { name: 'Maintenance', slug: 'maintenance', desc: 'Work orders, technician tracking, inspection forms, asset records, service history, and SLA reporting.' },
  { name: 'Package & Freight Delivery', slug: 'package-freight-delivery', desc: 'Route planning, delivery tracking, proof of delivery, driver management, and dispatch automation.' },
  { name: 'Fast-Moving Consumer Goods (FMCG)', slug: 'fmcg', desc: 'Visit planning, store audits, photo evidence, competitor tracking, compliance scoring, and sales reports.' },
  { name: 'Pharmaceuticals Companies', slug: 'pharmaceuticals', desc: 'Secure admin workflows, scheduling tools, compliance tracking, audit trails, and reporting systems.' },
];

export default function Industries() {
  return (
    <div>
      <style>{`
        .industry-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2.5rem; transition: var(--transition); display: block; color: inherit; }
        .industry-card:hover { border-color: var(--accent); transform: translateY(-4px); }
        .industry-card h2 { font-size: 1.25rem; margin-bottom: 1rem; }
        .industry-card p { color: var(--text-muted); font-size: 0.9rem; line-height: 1.7; }
        .industry-card .explore-link { display: inline-block; margin-top: 1.25rem; color: var(--accent); font-size: 0.85rem; font-family: var(--font-display); }
        .industries-grid-full { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem; }
      `}</style>

      <div className="page-header">
        <div className="container">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>Industries</p>
          <h1 className="page-title">Technical systems for organizations with daily operational pressure.</h1>
          <p className="page-subtitle">Nexora Labs works best where software must coordinate people, data, assets, requests, and reporting.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="industries-grid-full">
            {industries.map((ind, i) => (
              <Link to={`/industries/${ind.slug}`} key={i} className="industry-card">
                <h2>{ind.name}</h2>
                <p>{ind.desc}</p>
                <span className="explore-link">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Is your industry not listed?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Nexora builds for any organization that needs operational clarity. Contact us to discuss your specific context.</p>
          <Link to="/contact" className="btn-primary">Talk to Nexora</Link>
        </div>
      </section>
    </div>
  );
}
