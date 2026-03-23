import React from "react";
import "./wholechild.css";

import img1 from "../assets/hotel.jpg";
import img2 from "../assets/pool.webp";
import img3 from "../assets/garden.webp";

function Home() {
  return (
    <>

      <div className="split-home">

        <div className="left">
          <h1>
            Experience <br/> Timeless Luxury
          </h1>
          <p>
            Discover elegance, comfort, and unforgettable moments by the sea.
          </p>
          <button className="btn btn-dark mt-3">Explore</button>
        </div>

        <div className="right">
          <img src={img1} alt="hotel"/>
        </div>

      </div>


      {/* EXPERIENCE CARDS */}
      <div className="container py-5">
        <div className="row g-4">

          <div className="col-md-4">
            <div className="exp-card">
              <img src={img2} alt="pool"/>
              <h5>Luxury Pool</h5>
              <p>Relax in our serene infinity pool.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="exp-card">
              <img src={img3} alt="garden"/>
              <h5>Garden View</h5>
              <p>Enjoy peaceful nature surroundings.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="exp-card">
              <img src={img1} alt="rooms"/>
              <h5>Royal Rooms</h5>
              <p>Experience unmatched comfort and style.</p>
            </div>
          </div>

        </div>
      </div>


      {/* FULL WIDTH PARALLAX */}
      <div 
        className="parallax-section"
        style={{ backgroundImage: `url(${img2})` }}
      >
        <div className="parallax-content">
          <h2>Escape to Paradise</h2>
          <button className="btn btn-light mt-3">Book Your Stay</button>
        </div>
      </div>


      {/* FEATURE SECTION */}
      <div className="container py-5">
        <div className="row align-items-center">

          <div className="col-md-6">
            <img src={img3} className="img-fluid rounded"/>
          </div>

          <div className="col-md-6">
            <h3>World Class Hospitality</h3>
            <p>
              From fine dining to luxury accommodations, every detail is crafted
              to give you a memorable stay.
            </p>
          </div>

        </div>
      </div>

    </>
  );
}

export default Home;