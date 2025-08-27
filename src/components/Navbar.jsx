import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>CurtainCraft</h2>
        </div>
        
        <div className={isOpen ? "nav-menu active" : "nav-menu"}>
          <a href="#home" className="nav-link" onClick={toggleMenu}>
            Home
          </a>
          <a href="#products" className="nav-link" onClick={toggleMenu}>
            Products
          </a>
          <a href="#collections" className="nav-link" onClick={toggleMenu}>
            Collections
          </a>
          <a href="#services" className="nav-link" onClick={toggleMenu}>
            Services
          </a>
          <a href="#about" className="nav-link" onClick={toggleMenu}>
            About
          </a>
          <a href="#contact" className="nav-link" onClick={toggleMenu}>
            Contact
          </a>
        </div>
        
        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;