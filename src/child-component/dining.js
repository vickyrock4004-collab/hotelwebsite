import React from "react";
import "./wholechild.css";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// Images
import dine from "../assets/dining-hall.webp";
import buffet from "../assets/buffet-hall.webp";
import fine from "../assets/palace.webp";
import outdoor from "../assets/garden.webp";

import food1 from "../assets/buffet-hall.webp";
import food2 from "../assets/hall-1.webp";
import food3 from "../assets/hall-2.webp";
import food4 from "../assets/bar.webp";

function Dining() {
  return (
    <>

      {/* HERO */}
      <div 
        className="dining-hero"
        style={{ backgroundImage: `url(${dine})` }}
      >
        <div className="overlay"></div>
        <div className="hero-text">
          <h1>Dining Experience</h1>
          <p>Indulge in flavors crafted to perfection</p>
        </div>
      </div>


      {/* INTRO */}
      <div className="container py-5 text-center">
        <h2 className="fw-bold">A Culinary Journey</h2>
        <p className="text-muted mt-3">
          From traditional Indian delicacies to global cuisine, every dish is a masterpiece.
        </p>
      </div>


      {/* DINING CARDS */}
      <div className="container pb-5">
        <div className="row g-4">

          <div className="col-md-4">
            <div className="dining-card">
              <img src={buffet} alt="buffet"/>
              <div className="card-content">
                <h5>Buffet Dining</h5>
                <p>Enjoy a wide variety of international dishes.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dining-card">
              <img src={fine} alt="fine dining"/>
              <div className="card-content">
                <h5>Fine Dining</h5>
                <p>Elegant ambiance with curated gourmet meals.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dining-card">
              <img src={outdoor} alt="outdoor"/>
              <div className="card-content">
                <h5>Outdoor Dining</h5>
                <p>Dine under the stars with a sea breeze.</p>
              </div>
            </div>
          </div>

        </div>
      </div>


      {/* FOOD GALLERY SLIDER */}
      <div className="container py-5">
        <h2 className="text-center mb-4">Our Special Dishes</h2>

        <Swiper
          modules={[Autoplay, Navigation]}
          navigation
          autoplay={{ delay: 3000 }}
          spaceBetween={20}
          breakpoints={{
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >

          {[food1, food2, food3, food4].map((img, i) => (
            <SwiperSlide key={i}>
              <div className="food-card">
                <img src={img} alt="food"/>
              </div>
            </SwiperSlide>
          ))}

        </Swiper>
      </div>


      {/* HIGHLIGHT SECTION */}
      <div className="highlight-section">
        <div className="container text-center text-white">
          <h2>Signature Dining Moments</h2>
          <p className="mt-3">
            Experience unforgettable meals in a luxurious setting.
          </p>
          <button className="btn btn-light mt-3 px-4">
            Reserve a Table
          </button>
        </div>
      </div>

    </>
  );
}

export default Dining;