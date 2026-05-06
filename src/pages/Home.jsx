import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import AnimatedCounter from '../components/AnimatedCounter';

const products = [
  { title: 'Field Staff Management',   slug: 'field-staff-management',   desc: 'Plan visits, assign tasks, track attendance, and collect geo-tagged evidence.',     icon: '👤', color: '#6366f1' },
  { title: 'Fleet Management',         slug: 'fleet-management',          desc: 'Track vehicles, routes, driver behavior, fuel, and fleet cost performance.',          icon: '🚛', color: '#0ea5e9' },
  { title: 'MDVR & Command Control',   slug: 'mdvr-command-control',      desc: 'Centralize video, incidents, alerts, maps, and supervisory dashboards.',             icon: '📡', color: '#8b5cf6' },
  { title: 'Facility Management',      slug: 'facility-management',       desc: 'Manage assets, maintenance schedules, work orders, and compliance records.',         icon: '🏢', color: '#10b981' },
  { title: 'Perfect Store',            slug: 'perfect-store',             desc: 'Support store audits, merchandising checks, photo evidence, and visit scoring.',     icon: '🏪', color: '#f59e0b' },
  { title: 'Accident Prevention',      slug: 'accident-prevention',       desc: 'Real-time monitoring, risk detection, alerts, and safety analytics.',                icon: '🛡️', color: '#ef4444' },
  { title: 'Corps Monitoring',         slug: 'corps-monitoring',          desc: 'Workforce monitoring, compliance tracking, and performance dashboards.',             icon: '📊', color: '#06b6d4' },
  { title: 'Smart Irrigation',         slug: 'smart-irrigation',          desc: 'Sensor-driven irrigation scheduling, water analytics, and zone control.',            icon: '🌿', color: '#22c55e' },
  { title: 'Waste Management',         slug: 'waste-management',          desc: 'Route optimization, collection tracking, and operational dashboards.',               icon: '♻️', color: '#84cc16' },
];

const clients = [
  { name: 'Sanofi',         logo: 'https://logo.clearbit.com/sanofi.com',           color: '#6B21A8' },
  { name: "Dunkin'",        logo: 'https://logo.clearbit.com/dunkindonuts.com',      color: '#FF6600' },
  { name: 'La Zurdé',       logo: 'https://logo.clearbit.com/lazurde.com',           color: '#B8860B' },
  { name: 'Doha Bank',      logo: 'https://logo.clearbit.com/dohabank.com.qa',       color: '#00529B' },
  { name: 'Unionair',       logo: 'https://logo.clearbit.com/unionair.com.eg',       color: '#DC2626' },
];

const allClients = [...clients, ...clients, ...clients];

const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: Math.random() * 3 + 1.5,
  delay: Math.random() * 12,
  dur: Math.random() * 10 + 12,
  opacity: Math.random() * 0.45 + 0.15,
}));

function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); }
      }),
      { threshold: 0.07 }
    );
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function LogoCard({ name, logo, color }) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  return (
    <div className="cbar-card">
      {!errored ? (
        <img
          src={logo}
          alt={name}
          className="cbar-img"
          style={{ display: loaded ? 'block' : 'none' }}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
        />
      ) : null}
      {(!loaded || errored) && (
        <span className="cbar-name" style={{ '--brand': color }}>
          {name}
        </span>
      )}
    </div>
  );
}

export default function Home() {
  useScrollReveal();

  return (
    <PageTransition>
      <style>{`
        /* ─── Global reveal ─── */
        .reveal { opacity:0; transform:translateY(28px); transition:opacity .7s ease, transform .7s ease; }
        .revealed { opacity:1; transform:none; }
        .rd1{transition-delay:.08s} .rd2{transition-delay:.16s} .rd3{transition-delay:.24s}
        .rd4{transition-delay:.32s} .rd5{transition-delay:.40s} .rd6{transition-delay:.48s}

        /* ─── Hero ─── */
        .hero {
          position:relative; min-height:100vh;
          display:flex; align-items:center; overflow:hidden;
          background:#040c1e;
        }

        /* slow-motion video */
        .hero-video {
          position:absolute; inset:0; z-index:0;
          width:100%; height:100%;
          object-fit:cover; object-position:center;
          opacity:.38;
          filter: blur(1px) brightness(0.75);
          animation: vid-breathe 8s ease-in-out infinite alternate;
        }
        @keyframes vid-breathe {
          from { opacity:.32; transform:scale(1); }
          to   { opacity:.44; transform:scale(1.03); }
        }

        /* animated gradient overlay */
        .hero-grad {
          position:absolute; inset:0; z-index:1;
          background: linear-gradient(
            125deg,
            rgba(4,12,30,.95) 0%,
            rgba(10,22,64,.80) 40%,
            rgba(4,12,30,.70) 70%,
            rgba(10,20,55,.90) 100%
          );
          background-size:300% 300%;
          animation: grad-shift 12s ease infinite alternate;
        }
        @keyframes grad-shift {
          0%   { background-position:0% 0%;   }
          50%  { background-position:60% 40%; }
          100% { background-position:100% 100%; }
        }

        /* grid dot texture */
        .hero-grid {
          position:absolute; inset:0; z-index:1;
          background-image:
            radial-gradient(circle, rgba(99,102,241,.18) 1px, transparent 1px);
          background-size:36px 36px;
          animation: grid-drift 20s linear infinite;
        }
        @keyframes grid-drift {
          from { background-position:0 0; }
          to   { background-position:36px 36px; }
        }

        /* glow orb */
        .hero-orb {
          position:absolute; z-index:1; pointer-events:none;
          border-radius:50%; filter:blur(90px);
          animation: orb-pulse 6s ease-in-out infinite alternate;
        }
        .orb-a { width:600px;height:600px; top:-120px;right:-100px; background:rgba(67,56,202,.28); }
        .orb-b { width:400px;height:400px; bottom:-80px;left:-80px;  background:rgba(0,240,255,.12); animation-delay:3s; }
        @keyframes orb-pulse {
          from { transform:scale(1) translateY(0); opacity:.6; }
          to   { transform:scale(1.15) translateY(-24px); opacity:1; }
        }

        /* floating particles */
        .hero-particles { position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden; }
        .particle {
          position:absolute; bottom:-10px; border-radius:50%;
          background:rgba(0,240,255,.7);
          animation: float-up linear infinite;
        }
        @keyframes float-up {
          0%   { transform:translateY(0) translateX(0) scale(1); opacity:0; }
          10%  { opacity:1; }
          80%  { opacity:.5; }
          100% { transform:translateY(-110vh) translateX(30px) scale(.5); opacity:0; }
        }

        /* hero content */
        .hero-inner { position:relative;z-index:3;width:100%;padding:140px 0 100px; }
        .hero-badge {
          display:inline-flex; align-items:center; gap:.55rem;
          background:rgba(255,255,255,.07);
          border:1px solid rgba(255,255,255,.15);
          backdrop-filter:blur(10px);
          color:rgba(255,255,255,.85);
          font-size:.7rem; font-weight:700;
          letter-spacing:.14em; text-transform:uppercase;
          padding:.45rem 1.1rem; border-radius:999px;
          margin-bottom:2rem; font-family:var(--font-body);
          animation:badge-glow 3s ease-in-out infinite alternate;
        }
        @keyframes badge-glow {
          from { box-shadow:0 0 0 rgba(0,240,255,0); border-color:rgba(255,255,255,.15); }
          to   { box-shadow:0 0 14px rgba(0,240,255,.3); border-color:rgba(0,240,255,.4); }
        }
        .hero-badge::before {
          content:''; width:7px; height:7px; border-radius:50%;
          background:#00f0ff; flex-shrink:0;
          animation:blink 2s ease infinite;
          box-shadow:0 0 8px #00f0ff;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.2} }

        .hero-title {
          font-size:clamp(2rem,3.8vw,3.5rem);
          font-weight:800; color:#fff; line-height:1.1;
          margin-bottom:1.25rem; max-width:820px;
          letter-spacing:-.03em;
          animation:title-enter .9s cubic-bezier(.22,1,.36,1) both;
        }
        @keyframes title-enter {
          from { opacity:0; transform:translateY(30px); }
          to   { opacity:1; transform:none; }
        }
        .hero-accent {
          color:#00f0ff;
          text-shadow: 0 0 40px rgba(0,240,255,.6);
          animation:cyan-glow 4s ease-in-out infinite alternate;
        }
        @keyframes cyan-glow {
          from { text-shadow:0 0 20px rgba(0,240,255,.4); }
          to   { text-shadow:0 0 60px rgba(0,240,255,.9); }
        }
        .hero-sub {
          font-size:1.05rem; color:rgba(255,255,255,.62);
          max-width:560px; line-height:1.8; margin-bottom:2.5rem;
          animation:title-enter .9s .2s cubic-bezier(.22,1,.36,1) both;
        }
        .hero-btns {
          display:flex; gap:.9rem; flex-wrap:wrap;
          animation:title-enter .9s .35s cubic-bezier(.22,1,.36,1) both;
        }
        .btn-h-primary {
          background:var(--accent); color:#fff;
          padding:.8rem 2rem; border-radius:9px;
          font-weight:700; font-size:.9rem;
          display:inline-flex; align-items:center;
          transition:var(--transition);
          box-shadow:0 4px 20px rgba(67,56,202,.5);
          position:relative; overflow:hidden;
        }
        .btn-h-primary::before {
          content:''; position:absolute; inset:0;
          background:linear-gradient(to right,transparent,rgba(255,255,255,.18),transparent);
          transform:translateX(-100%);
          transition:transform .5s ease;
        }
        .btn-h-primary:hover::before { transform:translateX(100%); }
        .btn-h-primary:hover { transform:translateY(-3px); box-shadow:0 8px 28px rgba(67,56,202,.7); color:#fff; }
        .btn-h-ghost {
          color:rgba(255,255,255,.85); padding:.8rem 2rem;
          border-radius:9px; font-weight:600; font-size:.9rem;
          border:1.5px solid rgba(255,255,255,.22);
          display:inline-flex; align-items:center;
          transition:var(--transition);
          backdrop-filter:blur(6px);
        }
        .btn-h-ghost:hover { background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.5); color:#fff; transform:translateY(-2px); }
        .hero-chips {
          display:flex; gap:1.5rem; margin-top:3rem; flex-wrap:wrap;
          animation:title-enter .9s .5s cubic-bezier(.22,1,.36,1) both;
        }
        .hero-chips span {
          color:rgba(255,255,255,.45); font-size:.8rem; font-weight:600;
          display:flex; align-items:center; gap:.45rem; letter-spacing:.04em;
        }
        .chip-dot {
          width:5px; height:5px; border-radius:50%;
          background:#00f0ff; box-shadow:0 0 6px #00f0ff;
        }

        /* scroll indicator */
        .scroll-hint {
          position:absolute; bottom:2.5rem; left:50%; transform:translateX(-50%);
          z-index:3; display:flex; flex-direction:column; align-items:center; gap:.5rem;
          color:rgba(255,255,255,.3); font-size:.7rem; letter-spacing:.1em; text-transform:uppercase;
          animation:bounce-y 2.5s ease infinite;
        }
        .scroll-arrow { font-size:1.2rem; }
        @keyframes bounce-y {
          0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(8px)}
        }

        /* ─── Stats ─── */
        .stats-band {
          background:#fff; border-bottom:1px solid var(--border);
          position:relative; overflow:hidden;
        }
        .stats-band::before {
          content:''; position:absolute; top:0; left:0; right:0; height:3px;
          background:linear-gradient(90deg,var(--accent),#00f0ff,var(--accent));
          background-size:200%;
          animation:shimmer-bar 3s linear infinite;
        }
        @keyframes shimmer-bar {
          from { background-position:0% 0; }
          to   { background-position:200% 0; }
        }
        .stats-grid { display:grid; grid-template-columns:repeat(4,1fr); }
        .stat-item {
          padding:2.5rem 2rem; text-align:center;
          border-right:1px solid var(--border);
          transition:background .25s, transform .25s;
          cursor:default;
        }
        .stat-item:last-child { border-right:none; }
        .stat-item:hover { background:var(--accent-light); transform:translateY(-2px); }
        .stat-val {
          font-size:2.8rem; font-weight:800;
          font-family:var(--font-display); color:var(--accent);
          line-height:1; margin-bottom:.4rem;
          background:linear-gradient(135deg,var(--accent),#00f0ff);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }
        .stat-label { font-size:.75rem; color:var(--text-muted); font-weight:700; text-transform:uppercase; letter-spacing:.1em; }

        /* ─── Logo crossbar ─── */
        .cbar {
          background:#050e22;
          border-top:1px solid rgba(255,255,255,.06);
          border-bottom:1px solid rgba(255,255,255,.06);
          padding:3rem 0 3.25rem;
          overflow:hidden; position:relative;
        }
        .cbar::before, .cbar::after {
          content:''; position:absolute; top:0; bottom:0; width:200px; z-index:2; pointer-events:none;
        }
        .cbar::before { left:0;  background:linear-gradient(to right, #050e22, transparent); }
        .cbar::after  { right:0; background:linear-gradient(to left,  #050e22, transparent); }
        .cbar-eyebrow {
          text-align:center; font-size:.65rem; font-weight:700;
          letter-spacing:.2em; text-transform:uppercase;
          color:rgba(255,255,255,.25); margin-bottom:2.25rem;
          font-family:var(--font-body); position:relative; z-index:3;
        }
        .cbar-eyebrow::before, .cbar-eyebrow::after {
          content:''; display:inline-block; width:50px; height:1px;
          background:rgba(255,255,255,.15); margin:0 .85rem; vertical-align:middle;
        }
        .cbar-track {
          display:flex; gap:1.25rem; width:max-content;
          animation:cbar-scroll 30s linear infinite;
        }
        .cbar-track:hover { animation-play-state:paused; }
        @keyframes cbar-scroll {
          from { transform:translateX(0); }
          to   { transform:translateX(-33.3333%); }
        }
        .cbar-card {
          display:flex; align-items:center; justify-content:center;
          width:192px; height:80px; flex-shrink:0;
          background:rgba(255,255,255,.04);
          border:1px solid rgba(255,255,255,.08);
          border-radius:10px; padding:.75rem 1.5rem;
          transition:border-color .3s, background .3s, transform .3s, box-shadow .3s;
          cursor:pointer;
        }
        .cbar-card:hover {
          background:rgba(255,255,255,.09);
          border-color:rgba(0,240,255,.4);
          transform:translateY(-3px);
          box-shadow:0 8px 24px rgba(0,240,255,.12);
        }
        .cbar-img {
          max-width:120px; max-height:40px;
          object-fit:contain;
          filter:brightness(0) invert(1) opacity(.5);
          transition:filter .35s;
        }
        .cbar-card:hover .cbar-img { filter:brightness(1) invert(0) opacity(1); }
        .cbar-name {
          font-weight:800; font-size:.95rem;
          font-family:var(--font-display); letter-spacing:-.02em;
          color:rgba(255,255,255,.45);
          transition:color .3s;
        }
        .cbar-card:hover .cbar-name { color:var(--brand, #fff); }

        /* ─── Section commons ─── */
        .sl { display:block; font-family:var(--font-body); font-weight:700; font-size:.72rem; letter-spacing:.14em; text-transform:uppercase; color:var(--accent); margin-bottom:.65rem; }
        .sh { font-size:2rem; font-weight:800; color:var(--text-main); line-height:1.18; letter-spacing:-.025em; margin-bottom:.7rem; }
        .sp { color:var(--text-muted); font-size:.98rem; line-height:1.75; max-width:620px; }
        .split { display:flex; align-items:flex-start; justify-content:space-between; gap:3rem; margin-bottom:3.5rem; }

        /* ─── What We Build ─── */
        .build-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:1.5rem; }
        .build-card {
          background:#fff; border:1px solid var(--border);
          border-radius:14px; overflow:hidden;
          transition:transform .35s, box-shadow .35s;
          box-shadow:var(--shadow-sm);
        }
        .build-card:hover { transform:translateY(-8px); box-shadow:0 24px 48px rgba(0,0,0,.12); }
        .build-img { height:200px; overflow:hidden; position:relative; }
        .build-img img { width:100%; height:100%; object-fit:cover; transition:transform .6s ease; }
        .build-card:hover .build-img img { transform:scale(1.08); }
        .build-img-overlay {
          position:absolute; inset:0;
          background:linear-gradient(to bottom, transparent 50%, rgba(0,0,0,.45));
        }
        .build-body { padding:1.75rem 2rem 2rem; }
        .build-num { font-size:.65rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:var(--accent); margin-bottom:.6rem; font-family:var(--font-body); }
        .build-body h3 { font-size:1.1rem; font-weight:700; margin-bottom:.5rem; }
        .build-body p { color:var(--text-muted); font-size:.9rem; line-height:1.7; }

        /* ─── Products ─── */
        .prod-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:1.1rem; }
        .prod-card {
          background:#fff; border:1px solid var(--border);
          border-radius:12px; padding:1.75rem;
          transition:transform .3s, box-shadow .3s, border-color .3s;
          display:block; color:inherit;
          box-shadow:var(--shadow-sm); position:relative; overflow:hidden;
        }
        .prod-card::after {
          content:''; position:absolute; bottom:0; left:0; right:0; height:3px;
          background:var(--card-accent, var(--accent));
          transform:scaleX(0); transform-origin:left;
          transition:transform .35s ease;
        }
        .prod-card:hover::after { transform:scaleX(1); }
        .prod-card:hover { transform:translateY(-5px); box-shadow:var(--shadow-lg); border-color:transparent; }
        .prod-icon {
          width:42px; height:42px; border-radius:10px;
          background:var(--card-light, var(--accent-light));
          display:flex; align-items:center; justify-content:center;
          font-size:1.25rem; margin-bottom:1.25rem;
          transition:transform .3s;
        }
        .prod-card:hover .prod-icon { transform:scale(1.15) rotate(-4deg); }
        .prod-card h3 { font-size:.98rem; font-weight:700; margin-bottom:.45rem; }
        .prod-card p  { color:var(--text-muted); font-size:.85rem; line-height:1.65; }
        .prod-arrow { display:inline-flex; align-items:center; gap:.3rem; margin-top:1.1rem; color:var(--accent); font-weight:600; font-size:.8rem; transition:gap .25s; }
        .prod-card:hover .prod-arrow { gap:.6rem; }

        /* ─── Delivery steps ─── */
        .delivery-row { display:grid; grid-template-columns:repeat(4,1fr); }
        .d-step {
          background:#fff; border:1px solid var(--border);
          border-right:none; padding:2.5rem 2rem;
          position:relative; overflow:hidden;
          transition:background .3s, transform .2s;
          cursor:default;
        }
        .d-step:last-child { border-right:1px solid var(--border); }
        .d-step::before {
          content:''; position:absolute; inset:0;
          background:var(--accent);
          transform:translateY(100%); transition:transform .4s ease;
          z-index:0;
        }
        .d-step:hover::before { transform:translateY(0); }
        .d-step > * { position:relative; z-index:1; transition:color .3s; }
        .d-step:hover .step-ico, .d-step:hover .step-num, .d-step:hover h3, .d-step:hover p { color:#fff !important; }
        .step-ico { font-size:2rem; margin-bottom:.9rem; display:block; }
        .step-num { font-size:.65rem; font-weight:800; letter-spacing:.12em; text-transform:uppercase; color:var(--accent); margin-bottom:.6rem; font-family:var(--font-body); }
        .d-step h3 { font-size:1rem; font-weight:700; margin-bottom:.5rem; }
        .d-step p  { color:var(--text-muted); font-size:.87rem; line-height:1.65; }

        /* ─── Dark CTA ─── */
        .cta-dark {
          background:#040c1e; padding:7rem 0; position:relative; overflow:hidden;
        }
        .cta-dark::before {
          content:''; position:absolute; inset:0;
          background:
            radial-gradient(ellipse at 20% 50%, rgba(67,56,202,.3) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(0,240,255,.12) 0%, transparent 60%);
          animation:cta-shift 8s ease-in-out infinite alternate;
        }
        @keyframes cta-shift {
          from { opacity:.6; } to { opacity:1; }
        }
        .cta-dark-grid {
          position:absolute; inset:0;
          background-image: radial-gradient(circle, rgba(99,102,241,.12) 1px, transparent 1px);
          background-size:32px 32px;
        }
        .cta-inner { position:relative; z-index:1; display:flex; align-items:center; justify-content:space-between; gap:3rem; }
        .cta-dark h2 { font-size:2rem; color:#fff; margin-bottom:.7rem; max-width:560px; letter-spacing:-.025em; font-weight:800; line-height:1.2; }
        .cta-dark p  { color:rgba(255,255,255,.55); font-size:.98rem; margin-bottom:2rem; }
        .cta-btns { display:flex; gap:.85rem; flex-shrink:0; }
        .btn-cta-w {
          background:#fff; color:var(--accent);
          padding:.8rem 2rem; border-radius:9px;
          font-weight:700; font-size:.9rem;
          display:inline-flex; align-items:center;
          transition:var(--transition);
          box-shadow:0 4px 16px rgba(0,0,0,.25);
        }
        .btn-cta-w:hover { transform:translateY(-3px); box-shadow:0 10px 28px rgba(0,0,0,.35); color:var(--accent); }
        .btn-cta-g {
          color:rgba(255,255,255,.8); padding:.8rem 2rem;
          border-radius:9px; font-weight:600; font-size:.9rem;
          border:1.5px solid rgba(255,255,255,.2);
          display:inline-flex; align-items:center;
          transition:var(--transition); backdrop-filter:blur(6px);
        }
        .btn-cta-g:hover { background:rgba(255,255,255,.1); color:#fff; border-color:rgba(255,255,255,.5); }

        /* ─── Responsive ─── */
        @media(max-width:1024px) {
          .split { flex-direction:column; gap:1rem; }
          .stats-grid { grid-template-columns:1fr 1fr; }
          .stat-item:nth-child(2) { border-right:none; }
          .stat-item:nth-child(1), .stat-item:nth-child(2) { border-bottom:1px solid var(--border); }
          .delivery-row { grid-template-columns:1fr 1fr; }
          .d-step { border-right:1px solid var(--border); }
          .d-step:nth-child(even) { border-right:none; }
          .cta-inner { flex-direction:column; align-items:flex-start; }
        }
        @media(max-width:640px) {
          .hero-inner { padding:110px 0 80px; }
          .hero-title { font-size:2rem; }
          .stats-grid { grid-template-columns:1fr 1fr; }
          .delivery-row { grid-template-columns:1fr; }
          .d-step { border-right:none; border-bottom:1px solid var(--border); }
          .cta-btns { flex-direction:column; }
          .sh { font-size:1.6rem; }
        }
      `}</style>

      {/* ── Video Hero ── */}
      <section className="hero">
        {/* slow-motion background video */}
        <video className="hero-video" autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=60">
          <source src="https://assets.mixkit.co/videos/preview/mixkit-traffic-in-the-city-at-night-11-large.mp4" type="video/mp4" />
        </video>

        <div className="hero-grad" />
        <div className="hero-grid" />
        <div className="hero-orb orb-a" />
        <div className="hero-orb orb-b" />

        {/* floating particles */}
        <div className="hero-particles">
          {PARTICLES.map(p => (
            <span key={p.id} className="particle" style={{
              left: `${p.left}%`,
              width: `${p.size}px`, height: `${p.size}px`,
              opacity: p.opacity,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
            }} />
          ))}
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
              <Link to="/contact" className="btn-h-primary">Request a Demo</Link>
              <Link to="/products" className="btn-h-ghost">Explore Platform</Link>
            </div>
            <div className="hero-chips">
              {['GPS Tracking','Fleet Management','Workforce Control','Live Dashboards'].map(t => (
                <span key={t}><span className="chip-dot" />{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="scroll-hint">
          <span>Scroll</span>
          <span className="scroll-arrow">↓</span>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-band">
        <div className="container" style={{ padding:0 }}>
          <div className="stats-grid">
            {[
              { val:38000, suf:'+', label:'Users Served' },
              { val:11,    suf:'',  label:'Countries' },
              { val:58,    suf:'',  label:'Distributors' },
              { val:12,    suf:'+', label:'Years of Growth' },
            ].map((s,i) => (
              <div key={i} className="stat-item">
                <div className="stat-val"><AnimatedCounter target={s.val} suffix={s.suf} /></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Logo Crossbar ── */}
      <section className="cbar">
        <p className="cbar-eyebrow">Companies We've Worked With</p>
        <div style={{ overflow:'hidden' }}>
          <div className="cbar-track">
            {allClients.map((c,i) => (
              <LogoCard key={i} name={c.name} logo={c.logo} color={c.color} />
            ))}
          </div>
        </div>
      </section>

      {/* ── What We Build ── */}
      <section className="section" style={{ background:'#fff' }}>
        <div className="container">
          <div className="split reveal">
            <div>
              <span className="sl">What We Build</span>
              <h2 className="sh">Complete operational platforms,<br />not isolated tools.</h2>
            </div>
            <p className="sp">Nexora combines GPS intelligence, workforce automation, and business dashboards into unified systems that scale with your operations.</p>
          </div>
          <div className="build-grid">
            {[
              { num:'01', title:'Fleet & Field Platforms',    desc:'Real-time vehicle tracking, route planning, driver behavior, and field workforce coordination.',   img:'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80' },
              { num:'02', title:'Command & Control Centers',  desc:'Live incident management, video surveillance, map overlays, and supervisory dashboards.',           img:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80' },
              { num:'03', title:'Business Intelligence',      desc:'AI-powered dashboards, audit-ready reports, KPI tracking, and real-time data pipelines.',           img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80' },
            ].map((c,i) => (
              <div key={i} className={`build-card reveal rd${i+1}`}>
                <div className="build-img">
                  <img src={c.img} alt={c.title} loading="lazy" />
                  <div className="build-img-overlay" />
                </div>
                <div className="build-body">
                  <div className="build-num">{c.num}</div>
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section className="section" style={{ background:'var(--bg-alt)', borderTop:'1px solid var(--border)' }}>
        <div className="container">
          <div className="split reveal">
            <div>
              <span className="sl">Platform Modules</span>
              <h2 className="sh">Nine powerful modules,<br />one connected platform.</h2>
            </div>
            <p className="sp">From field visits to fleet routes, command rooms to compliance — every module is built to integrate with the others.</p>
          </div>
          <div className="prod-grid">
            {products.map((p,i) => (
              <Link
                to={`/products/${p.slug}`} key={i}
                className={`prod-card reveal rd${(i%6)+1}`}
                style={{ '--card-accent':p.color, '--card-light':p.color+'22' }}
              >
                <div className="prod-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="prod-arrow">Explore <span>→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Delivery Process ── */}
      <section className="section" style={{ background:'#fff', borderTop:'1px solid var(--border)' }}>
        <div className="container">
          <div style={{ maxWidth:'560px', marginBottom:'3rem' }} className="reveal">
            <span className="sl">How We Deliver</span>
            <h2 className="sh">From idea to production —<br />with support beyond launch.</h2>
          </div>
          <div className="delivery-row" style={{ borderRadius:12, overflow:'hidden', border:'1px solid var(--border)' }}>
            {[
              { n:'01', ico:'🔍', t:'Discover', d:'Map goals, users, workflows, data sources, and success metrics.' },
              { n:'02', ico:'📐', t:'Design',   d:'Architecture, screens, data model, API contracts, and roadmap.' },
              { n:'03', ico:'⚙️', t:'Build',    d:'Secure frontends, backends, integrations, automations, and admin tools.' },
              { n:'04', ico:'🛡️', t:'Support',  d:'Monitor, extend, and document the system as requirements evolve.' },
            ].map((s,i) => (
              <div key={i} className={`d-step reveal rd${i+1}`}>
                <span className="step-ico">{s.ico}</span>
                <div className="step-num">{s.n} — {s.t}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Dark CTA ── */}
      <section className="cta-dark">
        <div className="cta-dark-grid" />
        <div className="container">
          <div className="cta-inner reveal">
            <div>
              <h2>Tell us what system you need.<br />We'll build it to scale.</h2>
              <p>Start with your challenge. Get a clear technical plan from Nexora.</p>
            </div>
            <div className="cta-btns">
              <Link to="/contact" className="btn-cta-w">Contact Nexora</Link>
              <Link to="/products" className="btn-cta-g">View Modules</Link>
            </div>
          </div>
        </div>
      </section>

    </PageTransition>
  );
}
