import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const industryData = {
  'information-technology': {
    name: 'Information Technology',
    headline: 'Internal tools, support portals, and SaaS products for technology teams.',
    intro: 'Nexora Labs builds software systems that help IT companies manage internal workflows, client-facing portals, integrations, and monitoring dashboards — all designed for technical teams that move fast.',
    points: [
      { title: 'Internal Tooling', desc: 'Custom dashboards, admin panels, and workflow automation for internal IT operations.' },
      { title: 'Support Portals', desc: 'Structured ticket intake, routing, SLA tracking, and resolution workflows for IT service teams.' },
      { title: 'Integration Hubs', desc: 'Connect disparate APIs, databases, and services into a single operational view.' },
      { title: 'SaaS Products', desc: 'End-to-end engineering of client-facing software products with multi-tenant architecture.' },
      { title: 'Monitoring Dashboards', desc: 'Real-time visibility into system health, uptime, incidents, and performance metrics.' },
      { title: 'Knowledge Workflows', desc: 'Structured documentation, knowledge base management, and information routing systems.' },
    ],
  },
  'logistics-supply-chain': {
    name: 'Logistics & Supply Chain',
    headline: 'Dispatch workflows, shipment visibility, and fleet integrations for logistics operations.',
    intro: 'From last-mile delivery to complex multi-node supply chains, Nexora builds the software that keeps goods, vehicles, and teams coordinated and visible.',
    points: [
      { title: 'Dispatch Workflows', desc: 'Structured job assignment, route optimization, and driver communication tools.' },
      { title: 'Shipment Visibility', desc: 'End-to-end tracking dashboards with status updates, alerts, and exception handling.' },
      { title: 'Fleet Integration', desc: 'GPS tracking, maintenance scheduling, and driver behavior analytics integrated into one platform.' },
      { title: 'Inventory Dashboards', desc: 'Real-time stock visibility, reorder triggers, and warehouse performance metrics.' },
      { title: 'Exception Handling', desc: 'Automated alerts, escalation workflows, and resolution tracking for operational disruptions.' },
      { title: 'Reporting & Analytics', desc: 'Operational KPIs, cost analysis, delivery performance, and carrier scorecards.' },
    ],
  },
  'maintenance': {
    name: 'Maintenance',
    headline: 'Work orders, technician tracking, and asset management for maintenance operations.',
    intro: 'Nexora builds maintenance management systems that give field technicians clear instructions, managers real-time visibility, and executives the data they need to make decisions.',
    points: [
      { title: 'Work Order Management', desc: 'Create, assign, track, and close work orders across teams and locations.' },
      { title: 'Technician Tracking', desc: 'Real-time location and status visibility for field maintenance staff.' },
      { title: 'Inspection Forms', desc: 'Digital checklists, photo evidence capture, and structured reporting for site inspections.' },
      { title: 'Asset Records', desc: 'Centralized asset registry with history, documents, and maintenance schedules.' },
      { title: 'Service History', desc: 'Complete audit trail of all maintenance activity per asset or location.' },
      { title: 'SLA Reporting', desc: 'Response time tracking, SLA compliance dashboards, and exception alerts.' },
    ],
  },
  'package-freight-delivery': {
    name: 'Package & Freight Delivery',
    headline: 'Route planning, delivery tracking, and proof of delivery for freight operations.',
    intro: 'Nexora builds delivery management platforms that give freight and parcel operations the operational control they need — from route planning through proof of delivery.',
    points: [
      { title: 'Route Planning', desc: 'Optimized multi-stop route assignment with real-time adjustment capabilities.' },
      { title: 'Delivery Tracking', desc: 'Live visibility into delivery status, location, and estimated arrival times.' },
      { title: 'Proof of Delivery', desc: 'Digital signature capture, photo documentation, and geo-stamped delivery confirmation.' },
      { title: 'Driver Management', desc: 'Performance tracking, behavior monitoring, and communication tools for delivery drivers.' },
      { title: 'Dispatch Automation', desc: 'Automated job assignment, load balancing, and exception handling for dispatch teams.' },
      { title: 'Customer Notifications', desc: 'Automated status updates, delivery windows, and self-service tracking links.' },
    ],
  },
  'fmcg': {
    name: 'Fast-Moving Consumer Goods (FMCG)',
    headline: 'Visit planning, store audits, and sales execution for FMCG companies.',
    intro: 'Nexora builds retail execution platforms that help FMCG companies plan field visits, audit store compliance, capture photo evidence, and report on sales team performance.',
    points: [
      { title: 'Visit Planning', desc: 'Scheduled store visits with geo-verification, task assignment, and completion tracking.' },
      { title: 'Store Audits', desc: 'Digital audit forms, shelf compliance checks, and planogram verification workflows.' },
      { title: 'Photo Evidence', desc: 'Geo-tagged photo capture for shelf conditions, displays, and competitor activity.' },
      { title: 'Competitor Tracking', desc: 'Structured data collection on competitor pricing, placement, and promotions.' },
      { title: 'Compliance Scoring', desc: 'Automated scoring of store compliance against brand standards and targets.' },
      { title: 'Sales Reporting', desc: 'Field activity dashboards, territory performance metrics, and executive scorecards.' },
    ],
  },
  'pharmaceuticals': {
    name: 'Pharmaceuticals Companies',
    headline: 'Secure workflows, compliance tracking, and audit-ready reporting for pharma operations.',
    intro: 'Nexora builds secure operational systems for pharmaceutical companies that require strict compliance, audit trails, scheduling tools, and structured reporting across regulated workflows.',
    points: [
      { title: 'Secure Workflows', desc: 'Role-based access control, encrypted data storage, and audit-ready process management.' },
      { title: 'Scheduling Tools', desc: 'Structured scheduling for field reps, inspections, sample management, and compliance activities.' },
      { title: 'Compliance Tracking', desc: 'Real-time monitoring of regulatory requirements, task completion, and policy adherence.' },
      { title: 'Audit Trails', desc: 'Complete immutable logs of all system activity for regulatory review and internal audit.' },
      { title: 'Reporting Systems', desc: 'Structured reports for management, regulatory bodies, and operational leadership.' },
      { title: 'Status Dashboards', desc: 'Real-time visibility into field activity, compliance scores, and operational health.' },
    ],
  },
};

export default function IndustryDetail() {
  const { slug } = useParams();
  const data = industryData[slug];

  if (!data) {
    return (
      <PageTransition>
        <div className="page-header">
          <div className="container">
            <h1 className="page-title">Industry Not Found</h1>
            <Link to="/industries" className="btn-outline" style={{ marginTop: '2rem' }}>View All Industries</Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <style>{`
        .points-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; margin-top: 3rem; }
        .point-card { background: var(--bg-surface); border: 1px solid var(--border); border-left: 4px solid var(--accent); border-radius: 8px; padding: 2.5rem; transition: var(--transition); box-shadow: var(--shadow-sm); }
        .point-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: var(--border); }
        .point-card h3 { font-size: 1.25rem; margin-bottom: 0.75rem; color: var(--text-main); }
        .point-card p { color: var(--text-muted); font-size: 1rem; line-height: 1.6; }
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
        .back-link { color: var(--text-muted); font-weight: 600; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem; transition: color 0.2s; }
        .back-link:hover { color: var(--accent); }
      `}</style>

      <div className="page-header">
        <div className="container">
          <Link to="/industries" className="back-link">← All Industries</Link>
          <span className="section-label">{data.name}</span>
          <h1 className="page-title">{data.headline}</h1>
          <p className="page-subtitle">{data.intro}</p>
        </div>
      </div>

      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container">
          <span className="section-label">What Nexora Builds for {data.name}</span>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Platform capabilities for this industry.</h2>
          <div className="points-grid">
            {data.points.map((p, i) => (
              <div key={i} className="point-card">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to build for {data.name}?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>Contact Nexora Labs to discuss your specific operational requirements and technical needs.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary">Contact Nexora</Link>
            <Link to="/products" className="btn-outline">View Products</Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}