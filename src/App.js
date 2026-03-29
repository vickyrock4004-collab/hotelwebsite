
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import "./App.css";

import Navbar from "./child-component/navbar";
import Footer from "./child-component/footer";

import Home from "./child-component/home";
import Accommodation from "./child-component/accommodation";

import Dining from "./child-component/dining";


function App() {
  return (
    <Router>

      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/dining" element={<Dining />} />
         
        </Routes>
      </div>

      <Footer />

    </Router>
  );
}

export default App;