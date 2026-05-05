import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path ? 'active' : '';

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
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/')}`} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
          <Link to="/benefits" className={`nav-link ${isActive('/benefits')}`} onClick={() => setIsMobileMenuOpen(false)}>Benefits</Link>
          
          <div className="dropdown">
            <Link to="/products" className={`nav-link ${location.pathname.startsWith('/products') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
              Products ▾
            </Link>
            <div className="dropdown-menu">
              <Link to="/products/field-staff-management" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Field Staff Management</Link>
              <Link to="/products/fleet-management" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Fleet Management</Link>
              <Link to="/products/mdvr-command-control" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>MDVR & Command Control</Link>
              <Link to="/products/facility-management" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Facility Management</Link>
              <Link to="/products/perfect-store" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Perfect Store</Link>
              <Link to="/products/accident-prevention" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Accident Prevention</Link>
              <Link to="/products/corps-monitoring" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Corps Monitoring</Link>
              <Link to="/products/smart-irrigation" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Smart Irrigation</Link>
              <Link to="/products/waste-management" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Waste Management</Link>
            </div>
          </div>

          <div className="dropdown">
            <Link to="/industries" className={`nav-link ${location.pathname.startsWith('/industries') ? 'active' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
              Industries ▾
            </Link>
            <div className="dropdown-menu">
              <Link to="/industries/information-technology" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Information Technology</Link>
              <Link to="/industries/logistics-supply-chain" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Logistics & Supply Chain</Link>
              <Link to="/industries/maintenance" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Maintenance</Link>
              <Link to="/industries/package-freight-delivery" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Package & Freight Delivery</Link>
              <Link to="/industries/fmcg" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>FMCG</Link>
              <Link to="/industries/pharmaceuticals" className="dropdown-item" onClick={() => setIsMobileMenuOpen(false)}>Pharmaceuticals</Link>
            </div>
          </div>

          <Link to="/contact" className="btn-primary" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
