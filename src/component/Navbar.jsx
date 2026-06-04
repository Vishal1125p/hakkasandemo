import { Link } from "react-router-dom";
import "./style/Navbar.css";

const Navbar = () => {
  return (
    <nav className="custom-navbar">
      <div className="custom-logo">✳</div>

      <ul className="custom-nav-links">
        <li>
          <Link to="/" className="nav-item">
            HOME
          </Link>
        </li>
        <li>
          <Link to="/about" className="nav-item">
            ABOUT
          </Link>
        </li>

        <li>
          <Link to="/gallery" className="nav-item">
            GALLERY
          </Link>
        </li>

        <li className="custom-dropdown">
          <span className="nav-item">LOCATIONS ▼</span>

          <div className="custom-dropdown-menu">
            <p>MAYFAIR, LONDON</p>
            <p>DUBAI</p>
            <p>MUMBAI</p>
            <p>DOHA</p>
            <p>MIAMI</p>
          </div>
        </li>

        <Link to="/reservation" className="custom-reserve-btn">
          RESERVATIONS
        </Link>
      </ul>
    </nav>
  );
};

export default Navbar;
