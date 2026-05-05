import React, { useState } from 'react';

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
    <div>
      <style>{`
        .contact-layout { display: grid; grid-template-columns: 1fr 380px; gap: 4rem; align-items: start; }
        .contact-form { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 3rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .contact-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 2.5rem; position: sticky; top: 100px; }
        .contact-card h2 { font-size: 1.25rem; margin-bottom: 2rem; }
        .contact-detail { margin-bottom: 1.75rem; }
        .contact-detail strong { display: block; font-family: var(--font-display); font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.4rem; }
        .contact-detail a, .contact-detail span { color: #fff; font-size: 0.95rem; }
        .contact-detail a:hover { color: var(--accent); }
        .status-msg { padding: 0.75rem 1rem; border-radius: 4px; font-size: 0.875rem; margin-top: 1rem; }
        .status-success { background: rgba(0,240,100,0.1); border: 1px solid rgba(0,240,100,0.3); color: #4ade80; }
        .status-error { background: rgba(240,60,60,0.1); border: 1px solid rgba(240,60,60,0.3); color: #f87171; }
        @media (max-width: 900px) { .contact-layout { grid-template-columns: 1fr; } .contact-card { position: static; } }
        @media (max-width: 600px) { .form-row { grid-template-columns: 1fr; } }
      `}</style>

      <div className="page-header">
        <div className="container">
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>Contact Nexora</p>
          <h1 className="page-title">Start a project, request a demo, or ask for a technical consultation.</h1>
          <p className="page-subtitle">Share the system you want to build, improve, or connect. Nexora Labs will respond through info@nxoralabs.com.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Send a Message</h2>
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
                <textarea className="form-control" name="message" value={form.message} onChange={handleChange} required rows={7} style={{ minHeight: '160px', resize: 'vertical' }} />
              </div>
              <button type="submit" className="btn-primary" disabled={sending} style={{ width: '100%', padding: '1rem', fontSize: '0.95rem' }}>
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
    </div>
  );
}
