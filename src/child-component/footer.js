import React from "react";
import logo from "../assets/logo.webp";
import "./wholechild.css";

function Footer() {
  return (
    <footer className="footer text-white pt-5">
      <div className="container">

        {/* Logo */}
        <div className="text-center mb-5">
          <img src={logo} alt="Kaldan Samudhra" height="60" />
        </div>

        <div className="row text-center text-md-start">

          {/* Address */}
          <div className="col-md-4 mb-4">
            <h6 className="footer-title">ADDRESS</h6>
            <p>
              16/3B, East Coast Road, Devaneri,<br/>
              Mahabalipuram, Tamil Nadu – 603104
            </p>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h6 className="footer-title">CONTACT US</h6>
            <p>Email: reservations@gradan.com</p>
            <p>Phone: +91 91500 56789</p>
          </div>

          {/* Social */}
          <div className="col-md-4 mb-4 text-center text-md-end">
            <h6 className="footer-title">FOLLOW US</h6>
            <div className="social-icons">
              <a href="#"><i className="bi bi-facebook"></i></a>
              <a href="#"><i className="bi bi-instagram"></i></a>
              <a href="#"><i className="bi bi-youtube"></i></a>
              <a href="#"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

        </div>

        <hr />

        {/* Navigation Links */}
        <div className="text-center">
          <a href="/">Home</a> | 
          <a href="/about"> About</a> | 
          <a href="/accommodation"> Accommodation</a> | 
          <a href="/dining"> Dining</a>
        </div>

        <div className="text-center mt-3 small">
          © 2026 gradan
        </div>

      </div>
    </footer>
  );
}

export default Footer;