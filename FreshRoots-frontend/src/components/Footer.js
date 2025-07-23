import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer compact-footer">
      <div className="container footer-flex">
        {/* Logo & Description */}
        <div className="footer-col">
          <a href="/" className="logo">
            <span className="logo-fli">FreshRoots</span>
          </a>
          <p>Fresh groceries & essentials in one place.</p>
        </div>

        {/* Links */}
        <div className="footer-col">
          <h4>Links</h4>
          <a href="/about">About</a>
          <a href="/products">Products</a>
          <a href="/offers">Offers</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <p>📍 123 New Kandy Rd, Malabe</p>
          <p>📞 081 234 5432</p>
          <p>📧 freshroots@gmail.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} FreshRoots</p>
      </div>
    </footer>
  );
};

export default Footer;
