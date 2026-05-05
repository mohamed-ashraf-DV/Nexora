import React, { useState } from 'react';
import PageTransition from '../components/PageTransition';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setSending(true);
    setStatus('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm({ name: '', email: '', company: '', phone: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  return (
    <PageTransition>
      <style>{`
        .contact-layout { display: grid; grid-template-columns: 1fr 400px; gap: 4rem; align-items: start; margin-top: -80px; position: relative; z-index: 10; }
        .contact-form { background: #ffffff; border: 1px solid var(--border); border-radius: 12px; padding: 3.5rem; box-shadow: var(--shadow-md); }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .contact-card { background: var(--bg-alt); border: 1px solid var(--border); border-radius: 12px; padding: 3rem; position: sticky; top: 100px; box-shadow: var(--shadow-sm); }
        .contact-card h2 { font-size: 1.5rem; margin-bottom: 2rem; color: var(--text-main); }
        .contact-detail { margin-bottom: 1.75rem; }
        .contact-detail strong { display: block; font-family: var(--font-body); font-weight: 700; font-size: 0.8rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 0.4rem; }
        .contact-detail a, .contact-detail span { color: var(--text-main); font-size: 1rem; font-weight: 500; }
        .contact-detail a { text-decoration: underline; text-decoration-color: transparent; transition: text-decoration-color 0.2s; }
        .contact-detail a:hover { text-decoration-color: var(--accent); color: var(--accent); }
        .status-msg { padding: 1rem; border-radius: 6px; font-weight: 600; font-size: 0.95rem; margin-top: 1.5rem; }
        .status-success { background: #ecfdf5; border: 1px solid #a7f3d0; color: #047857; }
        .status-error { background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; }
        .section-label { font-family: var(--font-body); font-weight: 700; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--accent); margin-bottom: 1rem; display: block; }
        .contact-banner { height: 300px; width: 100%; background: linear-gradient(135deg, rgba(67,56,202,0.85), rgba(124,58,237,0.8)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80') center/cover; }
        @media (max-width: 992px) { .contact-layout { grid-template-columns: 1fr; margin-top: -40px; } .contact-card { position: static; } }
        @media (max-width: 600px) { .form-row { grid-template-columns: 1fr; } .contact-form { padding: 2rem; } }
      `}</style>

      <div className="page-header" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <span className="section-label">Contact Nexora</span>
          <h1 className="page-title">Start a project, request a demo, or ask for a technical consultation.</h1>
          <p className="page-subtitle">Share the system you want to build, improve, or connect. Nexora Labs will respond through info@nxoralabs.com.</p>
        </div>
      </div>

      <div className="contact-banner"></div>

      <section className="section" style={{ background: 'var(--bg-alt)', paddingTop: '0' }}>
        <div className="container">
          <div className="contact-layout">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2 style={{ fontSize: '2rem', margin: '0 0 2.5rem' }}>Send a Message</h2>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name *</label>
                  <input className="form-control" name="name" value={form.name} onChange={handleChange} required autoComplete="name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input className="form-control" type="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Company</label>
                  <input className="form-control" name="company" value={form.company} onChange={handleChange} autoComplete="organization" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-control" name="phone" value={form.phone} onChange={handleChange} autoComplete="tel" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Subject *</label>
                <input className="form-control" name="subject" value={form.subject} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Project Details *</label>
                <textarea className="form-control" name="message" value={form.message} onChange={handleChange} required rows={7} />
              </div>
              <button type="submit" className="btn-primary" disabled={sending} style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}>
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              {status === 'success' && <p className="status-msg status-success">Message sent successfully. Nexora Labs will be in touch soon.</p>}
              {status === 'error' && <p className="status-msg status-error">Something went wrong. Please try again or email info@nxoralabs.com directly.</p>}
            </form>

            <aside className="contact-card">
              <h2>Company Details</h2>
              <div className="contact-detail">
                <strong>Email</strong>
                <a href="mailto:info@nxoralabs.com">info@nxoralabs.com</a>
              </div>
              <div className="contact-detail">
                <strong>Website</strong>
                <a href="https://nxoralabs.com" target="_blank" rel="noreferrer">nxoralabs.com</a>
              </div>
              <div className="contact-detail">
                <strong>Address</strong>
                <span>3400 Cottage Way, Ste G2 #34672<br />Sacramento, California 95825 US</span>
              </div>
              <div className="contact-detail">
                <strong>Business Type</strong>
                <span>Custom Computer Programming Services</span>
              </div>
              <div className="contact-detail">
                <strong>NAICS</strong>
                <span>541511</span>
              </div>
              <div className="contact-detail">
                <strong>Entity</strong>
                <span>NEXORA LABS LLC — Active / Good Standing</span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}