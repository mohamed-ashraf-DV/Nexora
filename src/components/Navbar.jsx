import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const productLinks = [
  { label: 'VMS Platform', to: '/products/vms-platform' },
  { label: 'Fleet & IoT Platform', to: '/products/fleet-iot-platform' },
  { label: 'Field Service Management', to: '/products/field-service-management' },
  { label: 'Retail AI Optimization', to: '/products/retail-ai-optimization' },
  { label: 'Custom AI Solutions', to: '/products/custom-ai-solutions' },
];

const industryLinks = [
  { label: 'Security & Facilities', to: '/industries/security-facilities' },
  { label: 'Logistics & Transport', to: '/industries/logistics-transport' },
  { label: 'Retail & FMCG', to: '/industries/retail-fmcg' },
  { label: 'Field Services', to: '/industries/field-services' },
  { label: 'Cold Chain', to: '/industries/cold-chain' },
  { label: 'Utilities & Telecom', to: '/industries/utilities-telecom' },
  { label: 'Smart Cities', to: '/industries/smart-cities' },
];

function NavDropdown({ label, to, links, isActive }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [open]);

  return (
    <div className="dropdown" ref={ref}>
      <button
        className={`nav-link dropdown-trigger ${isActive ? 'active' : ''}`}
        onClick={() => setOpen(prev => !prev)}
        aria-expanded={open}
      >
        {label} <span className={`dropdown-arrow ${open ? 'open' : ''}`}>▾</span>
      </button>
      {open && (
        <div className="dropdown-menu dropdown-menu-open">
          <Link to={to} className="dropdown-item dropdown-view-all" onClick={() => setOpen(false)}>
            View All {label}
          </Link>
          <div className="dropdown-divider" />
          {links.map(l => (
            <Link key={l.to} to={l.to} className="dropdown-item" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <img src="/assets/logo.png" alt="Nixora Logo" onError={(e) => { e.target.style.display = 'none'; }} />
          Nixora
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`}>About Us</Link>
          <Link to="/benefits" className={`nav-link ${isActive('/benefits')}`}>Benefits</Link>

          <NavDropdown
            label="Products"
            to="/products"
            links={productLinks}
            isActive={location.pathname.startsWith('/products')}
          />

          <NavDropdown
            label="Industries"
            to="/industries"
            links={industryLinks}
            isActive={location.pathname.startsWith('/industries')}
          />

          <Link to="/contact" className="btn-primary">Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
