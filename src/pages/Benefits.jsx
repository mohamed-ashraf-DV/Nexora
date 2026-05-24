import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const productBenefits = [
  {
    product: 'VMS Platform',
    subtitle: 'AI Video Management & Surveillance',
    slug: 'vms-platform',
    icon: '📹',
    color: '#6366f1',
    headline: 'See everything. Miss nothing.',
    benefits: [
      { title: 'Proactive Threat Detection', desc: 'AI identifies anomalies, perimeter breaches, and suspicious behavior before incidents escalate — replacing passive recording with active protection.' },
      { title: 'Centralized Multi-Site Control', desc: 'Manage hundreds of cameras across all locations from one dashboard, eliminating the need for on-site security staff at every point.' },
      { title: 'Faster Incident Response', desc: 'Automated alert queues and escalation workflows cut response time from minutes to seconds when security events occur.' },
      { title: 'Audit-Ready Evidence', desc: 'Immutable logs and evidence-chain documentation satisfy regulatory, insurance, and legal requirements without manual effort.' },
    ],
    industries: ['Security & Facilities', 'Logistics & Transport', 'Smart Cities'],
  },
  {
    product: 'Fleet & IoT Platform',
    subtitle: 'Fleet Tracking + Sensors + Monitoring',
    slug: 'fleet-iot-platform',
    icon: '🚛',
    color: '#0ea5e9',
    headline: 'Every vehicle. Every sensor. One view.',
    benefits: [
      { title: 'Reduced Fuel & Operating Costs', desc: 'Real-time visibility into consumption, idle time, and route efficiency drives measurable reductions in fleet operating costs.' },
      { title: 'Cargo Integrity Assurance', desc: 'IoT sensors continuously monitor temperature, humidity, and load status — protecting cargo value and preventing compliance failures.' },
      { title: 'Predictive Maintenance', desc: 'Condition-based maintenance alerts prevent unexpected breakdowns, reduce repair costs, and extend vehicle lifespan.' },
      { title: 'Driver Safety & Accountability', desc: 'Behavior scoring and coaching tools reduce accidents, insurance claims, and liability exposure across the fleet.' },
    ],
    industries: ['Logistics & Transport', 'Cold Chain', 'Utilities & Telecom'],
  },
  {
    product: 'Field Service Management',
    subtitle: 'Dispatching & Technician Operations',
    slug: 'field-service-management',
    icon: '🔧',
    color: '#8b5cf6',
    headline: 'Right technician. Right job. Right now.',
    benefits: [
      { title: 'Higher First-Time Fix Rates', desc: 'AI-assisted dispatching matches technician skills to job requirements, reducing repeat visits and customer frustration.' },
      { title: 'SLA Compliance at Scale', desc: 'Real-time job tracking and automated escalations ensure service commitments are met even as team size and volume grow.' },
      { title: 'Paperless Field Operations', desc: 'Mobile checklists, digital sign-off, and photo capture eliminate paper, reduce disputes, and speed up billing cycles.' },
      { title: 'Executive Operational Clarity', desc: 'Live dashboards give leadership visibility into technician utilization, response times, and cost-per-job without chasing status updates.' },
    ],
    industries: ['Field Services', 'Utilities & Telecom', 'Security & Facilities'],
  },
  {
    product: 'Retail AI Optimization',
    subtitle: 'Shelf Analytics & Store Execution',
    slug: 'retail-ai-optimization',
    icon: '🏪',
    color: '#f59e0b',
    headline: 'Perfect shelf. Every store. Every visit.',
    benefits: [
      { title: 'Increased On-Shelf Availability', desc: 'AI shelf detection catches out-of-stock and misplaced items before they cost you a sale — at scale and without manual audits.' },
      { title: 'Proven Brand Standard Compliance', desc: 'Photo evidence and planogram scoring give brand teams documented proof of execution across every store and territory.' },
      { title: 'Sales Rep Accountability', desc: 'Visit completion rates, task scores, and territory coverage data hold reps accountable and surface coaching opportunities.' },
      { title: 'Faster Promo Execution', desc: 'Structured workflows and real-time compliance tracking ensure promotions go live on time and are documented correctly.' },
    ],
    industries: ['Retail & FMCG', 'Field Services'],
  },
  {
    product: 'Custom AI Solutions',
    subtitle: 'AI Integrations & Enterprise Automation',
    slug: 'custom-ai-solutions',
    icon: '🤖',
    color: '#10b981',
    headline: 'AI that fits your operations — not the other way around.',
    benefits: [
      { title: 'Eliminate High-Volume Manual Work', desc: 'Intelligent automation pipelines replace repetitive data entry, routing, and processing tasks — freeing teams for higher-value work.' },
      { title: 'Smarter, Faster Decisions', desc: 'Predictive models surface the right information at the right time, enabling faster and more confident operational decisions.' },
      { title: 'Enterprise System Unification', desc: 'AI connectors bridge siloed databases, ERPs, and platforms into a single operational view without costly system replacements.' },
      { title: 'Competitive AI Advantage', desc: 'Purpose-built models trained on your data outperform generic AI tools and deliver outcomes directly tied to your business metrics.' },
    ],
    industries: ['All Industries'],
  },
];

const industryBenefitSummary = [
  { name: 'Security & Facilities', slug: 'security-facilities', icon: '🛡️', summary: 'AI surveillance, incident response, and facility asset management.' },
  { name: 'Logistics & Transport', slug: 'logistics-transport', icon: '🚚', summary: 'Fleet visibility, dispatch efficiency, and cargo integrity.' },
  { name: 'Retail & FMCG', slug: 'retail-fmcg', icon: '🏬', summary: 'Store execution, shelf analytics, and rep performance.' },
  { name: 'Field Services', slug: 'field-services', icon: '🔧', summary: 'Smart dispatching, SLA compliance, and technician tracking.' },
  { name: 'Cold Chain', slug: 'cold-chain', icon: '❄️', summary: 'Temperature monitoring, compliance, and breach prevention.' },
  { name: 'Utilities & Telecom', slug: 'utilities-telecom', icon: '⚡', summary: 'Infrastructure assets, field crews, and outage response.' },
  { name: 'Smart Cities', slug: 'smart-cities', icon: '🏙️', summary: 'City services, IoT sensors, and public safety operations.' },
];

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); }
      }),
      { threshold: 0.07 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Benefits() {
  useScrollReveal();

  return (
    <PageTransition>
      <style>{`
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.65s ease, transform 0.65s ease; }
        .revealed { opacity: 1; transform: none; }
        .rd1{transition-delay:.08s} .rd2{transition-delay:.16s} .rd3{transition-delay:.24s} .rd4{transition-delay:.32s} .rd5{transition-delay:.40s}

        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }

        /* Product benefit blocks */
        .pb-block {
          border: 1px solid var(--border);
          border-radius: 14px;
          overflow: hidden;
          background: var(--bg-surface);
          box-shadow: var(--shadow-sm);
          margin-bottom: 2.5rem;
          transition: box-shadow 0.3s;
        }
        .pb-block:hover { box-shadow: var(--shadow-lg); }
        .pb-header {
          display: flex; align-items: center; gap: 1.5rem;
          padding: 2rem 2.5rem;
          border-bottom: 1px solid var(--border);
          background: #fff;
        }
        .pb-icon {
          width: 56px; height: 56px; border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.6rem; flex-shrink: 0;
        }
        .pb-header-text h2 { font-size: 1.4rem; font-weight: 800; margin-bottom: 0.2rem; color: var(--text-main); }
        .pb-header-text span { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent); }
        .pb-headline { padding: 1.5rem 2.5rem 0; font-size: 1.1rem; font-weight: 700; color: var(--text-main); }
        .pb-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1px;
          background: var(--border);
          margin: 1.5rem 0 0;
        }
        .pb-item {
          background: var(--bg-surface);
          padding: 1.75rem 2rem;
          transition: background 0.2s;
        }
        .pb-item:hover { background: var(--bg-alt); }
        .pb-item h3 { font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--text-main); display: flex; align-items: center; gap: 0.5rem; }
        .pb-item h3::before { content: '✓'; color: var(--accent); font-weight: 800; font-size: 0.9rem; }
        .pb-item p { color: var(--text-muted); font-size: 0.88rem; line-height: 1.65; }
        .pb-footer {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1.25rem 2.5rem;
          border-top: 1px solid var(--border);
          background: var(--bg-alt);
          flex-wrap: wrap; gap: 1rem;
        }
        .pb-industries { display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center; }
        .pb-industries span { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-muted); margin-right: 0.25rem; }
        .pb-ind-tag { background: #fff; border: 1px solid var(--border); border-radius: 999px; padding: 0.3rem 0.75rem; font-size: 0.78rem; font-weight: 600; color: var(--text-muted); }
        .pb-link { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.88rem; font-weight: 700; color: var(--accent); white-space: nowrap; }
        .pb-link:hover { gap: 0.7rem; }

        /* Industry summary grid */
        .ind-sum-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.25rem; }
        .ind-sum-card {
          background: #fff; border: 1px solid var(--border); border-radius: 10px;
          padding: 1.5rem 1.75rem; display: flex; gap: 1rem; align-items: flex-start;
          transition: var(--transition); box-shadow: var(--shadow-sm);
          text-decoration: none; color: inherit;
        }
        .ind-sum-card:hover { border-color: var(--accent); transform: translateY(-4px); box-shadow: var(--shadow-md); }
        .ind-sum-icon { font-size: 1.5rem; flex-shrink: 0; margin-top: 0.1rem; }
        .ind-sum-card h3 { font-size: 0.95rem; font-weight: 700; margin-bottom: 0.35rem; color: var(--text-main); }
        .ind-sum-card p { font-size: 0.82rem; color: var(--text-muted); line-height: 1.55; }

        @media(max-width: 768px) {
          .pb-header { flex-wrap: wrap; gap: 1rem; padding: 1.5rem; }
          .pb-headline { padding: 1.25rem 1.5rem 0; }
          .pb-footer { padding: 1rem 1.5rem; }
        }
      `}</style>

      <div className="page-header">
        <div className="container">
          <span className="section-label">Platform Benefits</span>
          <h1 className="page-title">What Nexora's platforms deliver for your operations.</h1>
          <p className="page-subtitle">Each Nexora platform is purpose-built to solve specific operational problems — and deliver measurable outcomes for the industries that rely on them.</p>
        </div>
      </div>

      {/* Product Benefits */}
      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <span className="section-label">By Product Platform</span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>What each platform delivers.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1rem' }}>Click any platform to explore full capabilities.</p>

          {productBenefits.map((pb, i) => (
            <div key={i} className={`pb-block reveal rd${i + 1}`}>
              <div className="pb-header">
                <div className="pb-icon" style={{ background: pb.color + '18' }}>
                  <span>{pb.icon}</span>
                </div>
                <div className="pb-header-text">
                  <h2>{pb.product}</h2>
                  <span>{pb.subtitle}</span>
                </div>
              </div>

              <p className="pb-headline">{pb.headline}</p>

              <div className="pb-grid">
                {pb.benefits.map((b, j) => (
                  <div key={j} className="pb-item">
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pb-footer">
                <div className="pb-industries">
                  <span>Used in:</span>
                  {pb.industries.map((ind, k) => (
                    <span key={k} className="pb-ind-tag">{ind}</span>
                  ))}
                </div>
                <Link to={`/products/${pb.slug}`} className="pb-link">
                  Explore platform →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Industry Summary */}
      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <span className="section-label">By Industry</span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Industries Nexora serves.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1rem' }}>Nexora's platforms are deployed across these operational verticals.</p>
          <div className="ind-sum-grid">
            {industryBenefitSummary.map((ind, i) => (
              <Link to={`/industries/${ind.slug}`} key={i} className={`ind-sum-card reveal rd${(i % 5) + 1}`}>
                <span className="ind-sum-icon">{ind.icon}</span>
                <div>
                  <h3>{ind.name}</h3>
                  <p>{ind.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to see these benefits in your operation?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Tell us about your operational challenge and Nexora will show you the right platform fit.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">Start a Conversation</Link>
            <Link to="/products" className="btn-outline">View All Platforms</Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
