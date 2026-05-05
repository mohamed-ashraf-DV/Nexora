import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          <img src="/assets/logo.png" alt="Nixora Logo" onError={(e) => { e.target.style.display = 'none'; }} />
          Nixora
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`}>About Us</Link>
          <Link to="/benefits" className={`nav-link ${isActive('/benefits')}`}>Benefits</Link>
          
          <div className="dropdown">
            <Link to="/products" className={`nav-link ${location.pathname.startsWith('/products') ? 'active' : ''}`}>
              Products ▾
            </Link>
            <div className="dropdown-menu">
              <Link to="/products/field-staff-management" className="dropdown-item">Field Staff Management</Link>
              <Link to="/products/fleet-management" className="dropdown-item">Fleet Management</Link>
              <Link to="/products/mdvr-command-control" className="dropdown-item">MDVR & Command Control</Link>
              <Link to="/products/facility-management" className="dropdown-item">Facility Management</Link>
              <Link to="/products/perfect-store" className="dropdown-item">Perfect Store</Link>
              <Link to="/products/accident-prevention" className="dropdown-item">Accident Prevention</Link>
              <Link to="/products/corps-monitoring" className="dropdown-item">Corps Monitoring</Link>
              <Link to="/products/smart-irrigation" className="dropdown-item">Smart Irrigation</Link>
              <Link to="/products/waste-management" className="dropdown-item">Waste Management</Link>
            </div>
          </div>

          <div className="dropdown">
            <Link to="/industries" className={`nav-link ${location.pathname.startsWith('/industries') ? 'active' : ''}`}>
              Industries ▾
            </Link>
            <div className="dropdown-menu">
              <Link to="/industries/information-technology" className="dropdown-item">Information Technology</Link>
              <Link to="/industries/logistics-supply-chain" className="dropdown-item">Logistics & Supply Chain</Link>
              <Link to="/industries/maintenance" className="dropdown-item">Maintenance</Link>
              <Link to="/industries/package-freight-delivery" className="dropdown-item">Package & Freight Delivery</Link>
              <Link to="/industries/fmcg" className="dropdown-item">FMCG</Link>
              <Link to="/industries/pharmaceuticals" className="dropdown-item">Pharmaceuticals</Link>
            </div>
          </div>

          <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
