import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/logo.png';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      <div className="menu-icon" onClick={toggleMenu}>
        ☰
      </div>

      <ul className={`navbar-right ${isOpen ? 'active' : ''}`}>
        <li><Link to="/" onClick={() => setIsOpen(false)}>HOME</Link></li>
        <li><Link to="/about" onClick={() => setIsOpen(false)}>ABOUT</Link></li>
        <li><Link to="/projects" onClick={() => setIsOpen(false)}>PROJECTS</Link></li>
        <li><Link to="/contact" onClick={() => setIsOpen(false)}>CONTACTS</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
