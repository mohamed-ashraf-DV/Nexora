import React from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const industries = [
  { name: 'Security & Facilities', slug: 'security-facilities', img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=700&q=80' },
  { name: 'Logistics & Transport', slug: 'logistics-transport', img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=700&q=80' },
  { name: 'Retail & FMCG', slug: 'retail-fmcg', img: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=700&q=80' },
  { name: 'Field Services', slug: 'field-services', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80' },
  { name: 'Cold Chain', slug: 'cold-chain', img: 'https://images.unsplash.com/photo-1565117662950-6e2b0fdcaa1d?w=700&q=80' },
  { name: 'Utilities & Telecom', slug: 'utilities-telecom', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80' },
  { name: 'Smart Cities', slug: 'smart-cities', img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=700&q=80' },
];

export default function Industries() {
  return (
    <PageTransition>
      <style>{`
        .industry-card { height: 280px; border-radius: 12px; transition: var(--transition); display: flex; align-items: flex-end; color: white; box-shadow: var(--shadow-md); position: relative; overflow: hidden; text-decoration: none; background-color: #000; }
        .industry-card-bg { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-size: cover; background-position: center; transition: transform 0.5s ease; z-index: 0; }
        .industry-card-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(to top, rgba(0,0,0,0.9), transparent); z-index: 1; }
        .industry-card-content { position: relative; z-index: 2; padding: 2rem; width: 100%; }
        
        .industry-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
        .industry-card:hover .industry-card-bg { transform: scale(1.05); }
        .industry-card h2 { font-size: 1.5rem; margin-bottom: 0.5rem; color: #fff; }
        .industry-card .explore-link { display: inline-block; color: var(--accent-light); font-weight: 600; font-size: 0.95rem; }
        .industries-grid-full { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem; }
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
      `}</style>

      <div className="page-header">
        <div className="container">
          <span className="section-label">Industries</span>
          <h1 className="page-title">Platforms built for the industries that keep the world moving.</h1>
          <p className="page-subtitle">Nexora Labs builds operational software for organizations where people, assets, data, and decisions must work together under daily pressure.</p>
        </div>
      </div>

      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <div className="industries-grid-full">
            {industries.map((ind, i) => (
              <Link to={`/industries/${ind.slug}`} key={i} className="industry-card">
                <div className="industry-card-bg" style={{ backgroundImage: `url(${ind.img})` }}></div>
                <div className="industry-card-overlay"></div>
                <div className="industry-card-content">
                  <h2>{ind.name}</h2>
                  <span className="explore-link">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Is your industry not listed?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Nexora builds for any organization that needs operational clarity. Contact us to discuss your specific context.</p>
          <Link to="/contact" className="btn-primary">Talk to Nexora</Link>
        </div>
      </section>
    </PageTransition>
  );
}
