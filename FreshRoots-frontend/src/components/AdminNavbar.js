import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
      <header className="navbar">
        <div className="container">
          <div className="navbar-content">
            <a href="/home" className="logo">
              <img src="/FreshRoots-logo-bg.png" alt="Logo" className="logo-image" />
              <span className="logo-fli">FRESH</span>
              <span className="logo-super">ROOTS</span>
            </a>

            <ul className="nav-links">
              <li><Link to="/admin/Dashboard" className="nav-link">Home</Link></li>
              <li><Link to="/adminproducts" className="nav-link">Products</Link></li>
              <li><Link to="/orders" className="nav-link">Orders</Link></li>
              <li><Link to="/viewpromocodes" className="nav-link">Offers</Link></li>
              <li><Link to="/seller-requests" className="nav-link">Sellers</Link></li>
            </ul>

            <div className="nav-actions">
              <Link to="/adminprofile" className="profile-button">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
                     fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M4 21v-2a4 4 0 0 1 3-3.87"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </Link>
            </div>

            <button className="menu-toggle" onClick={toggleMenu}>
              {isMenuOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                       fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
              ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                       fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
              )}
            </button>
          </div>

          {isMenuOpen && (
              <div className="nav-mobile">
                <ul className="mobile-links">
                  <li><Link to="/" className="mobile-link" onClick={toggleMenu}>Home</Link></li>
                  <li><Link to="/products" className="mobile-link" onClick={toggleMenu}>Products</Link></li>
                  <li><Link to="/categories" className="mobile-link" onClick={toggleMenu}>Categories</Link></li>
                  <li><Link to="/offers" className="mobile-link" onClick={toggleMenu}>Special Offers</Link></li>
                  <li><Link to="/about" className="mobile-link" onClick={toggleMenu}>About Us</Link></li>
                  <li><Link to="/profile" className="mobile-link" onClick={toggleMenu}>Profile</Link></li>
                </ul>
                <div className="mobile-search">
                  <input type="text" placeholder="Search products..." className="mobile-search-input" />
                  <button className="mobile-search-button">Search</button>
                </div>
              </div>
          )}
        </div>
      </header>
  );
}

export default Navbar;
