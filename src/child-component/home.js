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
            Experience <br /> Timeless Luxury
          </h1>
          <p>
            Discover elegance, comfort, and unforgettable moments by the sea.
          </p>
          <button className="btn btn-dark mt-3">Explore</button>
        </div>

        <div className="right">
          <img src={img1} alt="hotel" />
        </div>
      </div>

       <div className="container py-5">
        <h2 className="text-center mb-4">Our Experiences</h2>
        <div className="row g-4">

          <div className="col-md-4">
            <div className="exp-card">
              <img src={img2} alt="pool" />
              <h5>Luxury Pool</h5>
              <p>Relax in our serene infinity pool.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="exp-card">
              <img src={img3} alt="garden" />
              <h5>Garden View</h5>
              <p>Enjoy peaceful nature surroundings.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="exp-card">
              <img src={img1} alt="rooms" />
              <h5>Royal Rooms</h5>
              <p>Experience unmatched comfort and style.</p>
            </div>
          </div>

        </div>
      </div>

      
      <div
        className="parallax-section"
        style={{ backgroundImage: `url(${img2})` }}
      >
        <div className="parallax-content">
          <h2>Escape to Paradise</h2>
          <button className="btn btn-light mt-3">Book Your Stay</button>
        </div>
      </div>

      
      <div className="container py-5">
        <div className="row align-items-center">

          <div className="col-md-6">
            <img src={img3} className="img-fluid rounded" alt="feature"/>
          </div>

          <div className="col-md-6">
            <h3>World Class Hospitality</h3>
            <p>
              From fine dining to luxury accommodations, every detail is crafted
              to give you a memorable stay.
            </p>
            <ul>
              <li>✔ 24/7 Room Service</li>
              <li>✔ Private Beach Access</li>
              <li>✔ Premium Spa & Wellness</li>
              <li>✔ Airport Pickup</li>
            </ul>
          </div>

        </div>
      </div>

      
      
      <div className="container py-5 text-center">
        <h2>Our Services</h2>

        <div className="row mt-4">

          <div className="col-md-3">
            <div className="service-card">
              <h5>🍽 Fine Dining</h5>
              <p>Experience world-class cuisine.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card">
              <h5>🏊 Swimming Pool</h5>
              <p>Infinity pool with ocean view.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card">
              <h5>💆 Spa</h5>
              <p>Relax and rejuvenate your body.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="service-card">
              <h5>🚗 Transport</h5>
              <p>Easy airport and city transfers.</p>
            </div>
          </div>

        </div>
      </div>

      <div className="container py-5 review-section">
        <h2 className="text-center mb-5">Guest Reviews</h2>

        <div id="reviewCarousel" className="carousel slide" data-bs-ride="carousel">

          <div className="carousel-inner">

            <div className="carousel-item active">
              <div className="review-card">
                <p>⭐⭐⭐⭐⭐</p>
                <p>"Absolutely amazing stay. Everything felt premium and well managed."</p>
                <h6>- Daniel</h6>
              </div>
            </div>

            <div className="carousel-item">
              <div className="review-card">
                <p>⭐⭐⭐⭐⭐</p>
                <p>"Clean rooms, great food, and very friendly staff."</p>
                <h6>- Priya</h6>
              </div>
            </div>

            <div className="carousel-item">
              <div className="review-card">
                <p>⭐⭐⭐⭐⭐</p>
                <p>"Best hotel experience I've had in years. Worth every penny."</p>
                <h6>- Arjun</h6>
              </div>
            </div>

          </div>

        </div>
      </div>

      
    </>
  );
}

export default Home;