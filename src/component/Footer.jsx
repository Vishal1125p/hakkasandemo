import "./style/Footer.css";

const Footer = () => {
  return (
    <footer className="lux-footer">
      <div className="lux-footer-top">
        <div className="lux-brand">
          <h1>HAKKASAN</h1>
          <p>Luxury Dining Experience Since 2001</p>
        </div>

        <div className="lux-links">
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/gallery">Gallery</a>
          <a href="/reservation">Reservations</a>
        </div>

        <div className="lux-contact">
          <h3>Contact</h3>
          <p>Mumbai, India</p>
          <p>info@hakkasan.com</p>
          <p>+91 98765 43210</p>
        </div>

        <div className="lux-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <span>📷</span>
            <span>📘</span>
            <span>▶️</span>
            <span>🐦</span>
          </div>
        </div>
      </div>

      <div className="lux-footer-bottom">
        © 2026 Hakkasan Restaurant. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
