import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Create this css file for styling

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">🌿 SehatSaathi</Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/education">Education</Link></li>
        <li><Link to="/login/Doctor">Doctor</Link></li>
        <li><Link to="/login/volunteer">Volunteer </Link></li>
        <li><Link to="/impact">impact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;