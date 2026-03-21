import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css';
import Logo from "./images/logo.webp";
import Home from "./child-component/home";
import About from "./child-component/about";
import Accommodation from "./child-component/accommodation";
import Offer from "./child-component/offer";
import Dining from "./child-component/dining";
import Events from "./child-component/events";

function App() {
  return (
    <Router>
      <div className="App">

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-light  sticky-top header custom-navbar">
          <div className="container d-flex justify-content-between">

            <a className="navbar-brand ms-3" href="#">
              <img src={Logo} alt="logo" style={{ width: "60px" }} className="rounded-pill" />
            </a>

            <button
              className="navbar-toggler button-color"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
              <ul className="navbar-nav">

                <li className="nav-item">
                  <Link className="nav-link" to="/">
                     <span>Home</span>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/about">
                     <span>About</span> 
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/accommodation">
                     <span>Accommodation</span>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/offer">
                     <span>Offer</span>
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/dining">
                     <span>Dining</span>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/events">
                     <span>Events</span>
                  </Link>
                </li>
            

              </ul>
            </div>

                <div className="d-flex gap-3">
                  <button class="btn btn-dark px-4">BOOK NOW</button>
                </div>

           

          </div>
        </nav>

        {/* Pages render here */}
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/accommodation" element={<Accommodation />} />
            <Route path="/offer" element={<Offer />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/events" element={<Events />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;
