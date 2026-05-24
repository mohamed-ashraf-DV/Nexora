import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';

const industryData = {
  'security-facilities': {
    name: 'Security & Facilities',
    headline: 'AI surveillance, access control, and facility operations for security-critical environments.',
    intro: 'Nexora builds integrated security and facility management platforms that combine AI video analytics, incident response workflows, access control, and asset management into one operational command system.',
    points: [
      { title: 'AI Video Surveillance', desc: 'Computer vision-powered monitoring with real-time anomaly detection, perimeter alerts, and incident flagging.' },
      { title: 'Access Control Integration', desc: 'Unified management of entry points, credential systems, visitor logs, and access audit trails.' },
      { title: 'Incident Response Workflows', desc: 'Structured escalation paths, operator task queues, and resolution tracking for security events.' },
      { title: 'Facility Asset Management', desc: 'Track and maintain critical facility infrastructure, equipment schedules, and compliance documentation.' },
      { title: 'Guard Tour Management', desc: 'Digital patrol tracking, checkpoint verification, and shift reporting for security personnel.' },
      { title: 'Compliance & Audit Logs', desc: 'Immutable activity records and evidence-chain documentation for regulatory and insurance requirements.' },
    ],
  },
  'logistics-transport': {
    name: 'Logistics & Transport',
    headline: 'Fleet visibility, dispatch workflows, and real-time operations for logistics companies.',
    intro: 'From last-mile delivery to complex multi-node transport networks, Nexora builds the platforms that keep vehicles, drivers, cargo, and operations coordinated and visible.',
    points: [
      { title: 'Fleet Tracking & Telemetry', desc: 'Real-time GPS location, sensor data, and vehicle status for every asset in the fleet.' },
      { title: 'Dispatch & Route Optimization', desc: 'Intelligent job assignment, route planning, and dynamic rerouting for transport operations.' },
      { title: 'Driver Performance Monitoring', desc: 'Behavior scoring, coaching alerts, and safety compliance tracking for all drivers.' },
      { title: 'Cargo & Load Monitoring', desc: 'IoT sensors for weight, temperature, door status, and seal integrity across transport assets.' },
      { title: 'Delivery Proof & Documentation', desc: 'Digital signature capture, photo evidence, geo-stamped confirmation, and customer notifications.' },
      { title: 'Operational Analytics', desc: 'KPI dashboards covering on-time performance, cost-per-km, fleet utilization, and exception rates.' },
    ],
  },
  'retail-fmcg': {
    name: 'Retail & FMCG',
    headline: 'Store execution, shelf analytics, and field rep management for retail and FMCG operations.',
    intro: 'Nexora builds retail execution platforms that combine AI shelf analytics with structured store visit workflows — helping brands enforce standards, measure compliance, and improve sell-through at scale.',
    points: [
      { title: 'AI Shelf Analytics', desc: 'Computer vision detection of out-of-stock, planogram violations, and share-of-shelf metrics.' },
      { title: 'Store Visit Management', desc: 'Scheduled visits with geo-verification, rep task lists, photo audits, and completion tracking.' },
      { title: 'Perfect Store Scoring', desc: 'Composite compliance scoring per store and territory against brand execution standards.' },
      { title: 'Promotion Execution Tracking', desc: 'Verify in-store promotions are live with photo evidence, location stamping, and compliance rates.' },
      { title: 'Competitor Intelligence', desc: 'Structured field capture of competitor pricing, placement, and promotional activity.' },
      { title: 'Sales Rep Analytics', desc: 'Territory performance, visit frequency, task completion, and store scoring by rep and region.' },
    ],
  },
  'field-services': {
    name: 'Field Services',
    headline: 'Work orders, technician dispatch, and SLA management for field service organizations.',
    intro: 'Nexora builds field service management systems that give technicians clear job instructions, dispatchers real-time visibility, and executives the operational data they need to meet service commitments.',
    points: [
      { title: 'Smart Dispatching', desc: 'AI-assisted job assignment based on skill, location, and priority to minimize travel and SLA risk.' },
      { title: 'Technician Mobile App', desc: 'Field-ready app for job details, navigation, checklists, photo capture, and digital sign-off.' },
      { title: 'Work Order Lifecycle', desc: 'Create, assign, track, escalate, and close work orders with full history and resolution notes.' },
      { title: 'SLA & Response Tracking', desc: 'Monitor first-time fix rate, response times, and job completion against configurable SLA targets.' },
      { title: 'Parts & Inventory Control', desc: 'Link van stock to work orders, track parts consumption, and trigger automatic replenishment.' },
      { title: 'Customer Communication', desc: 'Automated appointment notifications, arrival ETAs, and post-service satisfaction surveys.' },
    ],
  },
  'cold-chain': {
    name: 'Cold Chain',
    headline: 'Temperature monitoring, compliance tracking, and fleet visibility for cold chain operations.',
    intro: 'Nexora builds cold chain management platforms that give logistics providers, pharmaceutical distributors, and food companies complete temperature visibility — from depot to final delivery.',
    points: [
      { title: 'Continuous Temperature Logging', desc: 'Real-time sensor data from refrigerated vehicles, containers, and storage units with threshold alerts.' },
      { title: 'Cold Chain Fleet Tracking', desc: 'Live GPS location of all refrigerated assets with status, route history, and geofence monitoring.' },
      { title: 'Automated Breach Alerts', desc: 'Instant notifications and escalation workflows when temperature, humidity, or door status deviates.' },
      { title: 'Regulatory Compliance Reports', desc: 'Audit-ready temperature logs, chain-of-custody documentation, and compliance dashboards.' },
      { title: 'Pre-Trip Inspection Workflows', desc: 'Digital checklists to verify refrigeration unit status, seal integrity, and load conditions before departure.' },
      { title: 'Excursion Management', desc: 'Structured incident tracking for temperature excursions including root cause analysis and corrective action.' },
    ],
  },
  'utilities-telecom': {
    name: 'Utilities & Telecom',
    headline: 'Asset management, field crew coordination, and outage response for utility and telecom operators.',
    intro: 'Nexora builds operational platforms for utility and telecom companies that must coordinate distributed field crews, manage critical infrastructure assets, and respond rapidly to service disruptions.',
    points: [
      { title: 'Infrastructure Asset Registry', desc: 'Centralized records for poles, cables, meters, substations, and network equipment with maintenance history.' },
      { title: 'Field Crew Dispatch', desc: 'Assign and track field technicians across service zones with real-time location and job status visibility.' },
      { title: 'Outage & Incident Response', desc: 'Structured escalation workflows, crew mobilization, and resolution tracking for service disruptions.' },
      { title: 'Inspection & Compliance', desc: 'Digital inspection forms, photo capture, regulatory checklists, and compliance reporting.' },
      { title: 'Preventive Maintenance Scheduling', desc: 'Calendar and condition-based maintenance plans with automated work order creation and tracking.' },
      { title: 'Network Operations Dashboard', desc: 'Real-time visibility into field activity, asset health, crew utilization, and SLA performance.' },
    ],
  },
  'smart-cities': {
    name: 'Smart Cities',
    headline: 'Integrated operational platforms for city services, infrastructure, and public safety.',
    intro: 'Nexora builds smart city operational systems that help municipalities and public sector organizations coordinate services, monitor infrastructure, manage field resources, and deliver data-driven governance.',
    points: [
      { title: 'Public Safety & Surveillance', desc: 'AI video monitoring, incident detection, and command & control for city-wide security operations.' },
      { title: 'City Asset Management', desc: 'Track and maintain public infrastructure including roads, lighting, utilities, and municipal equipment.' },
      { title: 'Field Service Coordination', desc: 'Dispatch and track municipal crews for maintenance, inspections, waste collection, and emergency response.' },
      { title: 'IoT Sensor Networks', desc: 'Integrate environmental, traffic, energy, and infrastructure sensors into a unified city operations platform.' },
      { title: 'Citizen Service Management', desc: 'Structured intake, routing, and resolution tracking for citizen service requests and complaints.' },
      { title: 'City Operations Dashboard', desc: 'Executive-level visibility into service levels, incident response times, asset health, and operational KPIs.' },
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
