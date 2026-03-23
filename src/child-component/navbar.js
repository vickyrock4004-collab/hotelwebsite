import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.webp";
import "./wholechild.css";

function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? "nav-dark" : "nav-transparent"}`}>
      <div className="container">

        <NavLink className="navbar-brand" to="/">
          <img src={logo} width="60" className="rounded-pill" />
        </NavLink>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="nav">
          <ul className="navbar-nav">

            <li><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li><NavLink className="nav-link" to="/accommodation">Accommodation</NavLink></li>
            <li><NavLink className="nav-link" to="/dining">Dining</NavLink></li>

          </ul>
        </div>

        <button className="btn btn-outline-light px-4">
          BOOK NOW
        </button>

      </div>
    </nav>
  );
}

export default Navbar;