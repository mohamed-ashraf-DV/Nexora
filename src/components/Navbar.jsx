import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const productLinks = [
  { label: 'Field Staff Management', to: '/products/field-staff-management' },
  { label: 'Fleet Management', to: '/products/fleet-management' },
  { label: 'MDVR & Command Control', to: '/products/mdvr-command-control' },
  { label: 'Facility Management', to: '/products/facility-management' },
  { label: 'Perfect Store', to: '/products/perfect-store' },
  { label: 'Accident Prevention', to: '/products/accident-prevention' },
  { label: 'Corps Monitoring', to: '/products/corps-monitoring' },
  { label: 'Smart Irrigation', to: '/products/smart-irrigation' },
  { label: 'Waste Management', to: '/products/waste-management' },
];

const industryLinks = [
  { label: 'Information Technology', to: '/industries/information-technology' },
  { label: 'Logistics & Supply Chain', to: '/industries/logistics-supply-chain' },
  { label: 'Maintenance', to: '/industries/maintenance' },
  { label: 'Package & Freight Delivery', to: '/industries/package-freight-delivery' },
  { label: 'FMCG', to: '/industries/fmcg' },
  { label: 'Pharmaceuticals', to: '/industries/pharmaceuticals' },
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
