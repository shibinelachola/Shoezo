import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <h1>
            SHOEZO<span>.</span>
          </h1>
          <p>
            Step into your style. Discover premium sneakers designed for
            comfort, confidence and everyday life.
          </p>

          <div className="footer-socials">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">Pinterest</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/wishlist">Wishlist</a>
          <a href="/cart">Cart</a>
        </div>

        {/* Customer Service */}
        <div className="footer-links">
          <h3>Customer Care</h3>
          <a href="#">Contact Us</a>
          <a href="#">Shipping Information</a>
          <a href="#">Returns & Refunds</a>
          <a href="#">FAQs</a>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Stay In The Loop</h3>
          <p>
            Subscribe to get updates about new arrivals and exclusive offers.
          </p>

          <form onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 SHOEZO. All rights reserved.</p>
        <p>Designed for every step.</p>
      </div>
    </footer>
  );
}

export default Footer;
