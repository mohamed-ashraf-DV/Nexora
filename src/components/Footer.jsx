import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>NEXORA LABS LLC</h3>
            <p>3400 Cottage Way, Ste G2 #34672</p>
            <p>Sacramento, CA 95825 US</p>
            <p style={{ marginTop: '1rem', color: 'var(--text-main)', fontWeight: '600' }}>info@nxoralabs.com</p>
          </div>
          
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/benefits">Benefits</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Products</h4>
            <ul>
              <li><Link to="/products/vms-platform">VMS Platform</Link></li>
              <li><Link to="/products/fleet-iot-platform">Fleet & IoT</Link></li>
              <li><Link to="/products/field-service-management">Field Service</Link></li>
              <li><Link to="/products">View All Products</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Industries</h4>
            <ul>
              <li><Link to="/industries/security-facilities">Security & Facilities</Link></li>
              <li><Link to="/industries/logistics-transport">Logistics & Transport</Link></li>
              <li><Link to="/industries/retail-fmcg">Retail & FMCG</Link></li>
              <li><Link to="/industries">View All Industries</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nexora Labs LLC. All rights reserved. | NAICS 541511</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
