
import React from 'react';

function Navbar({ currentPage, setCurrentPage, nickname }) {
  const navLinks = ['Home', 'Projects', 'Contact', 'About'];
  return (
    <nav className="navbar">
      <h2>
        {nickname}
        <span style={{ color: '#a78bfa' }}>.</span>
      </h2>
      <div className="nav-links">
        {navLinks.map((link) => (
          <a
            key={link}
            href="#" className={currentPage === link ? 'active' : ''} onClick={(e) => {e.preventDefault();setCurrentPage(link);}}
          >
            {link}
          </a>
        ))}
      </div>
    </nav>
  );
}
export default Navbar;
