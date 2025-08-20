import React, { useState, useEffect } from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import { FaEthereum, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Update isMobile on resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className='navbar'>
      <div className="logo">
        <h1>CryptoVerse</h1>
        <FaEthereum color='orange' size={25} className="bounce" />
      </div>

      {/* Nav Links */}
      <div className={`nav-links ${menuOpen ? 'open' : ''} ${isMobile ? 'mobile' : ''}`}>
        <ul>
          <li><Link to='/' onClick={toggleMenu}>Home</Link></li>
          <li><Link to='/coins' onClick={toggleMenu}>Coins</Link></li>
        </ul>
      </div>

      {/* Hamburger icon only on mobile */}
      {isMobile && (
        <div className="hamburger" onClick={toggleMenu}>
          {menuOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
        </div>
      )}
    </nav>
  );
};

export default Header;
