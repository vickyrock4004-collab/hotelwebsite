import React, { useState } from "react";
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

import Starter from "../assets/starter.jpg";
import Maincourse from "../assets/main-course.jpg";
import Dessert from "../assets/dessert.jpg";
import Beverage from "../assets/beverage.jpg";

function Dining() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      {/* HERO */}
      <div
        className="dining"
        style={{ backgroundImage: `url(${dine})` }}
      >
        <div className="overlay"></div>
        <div className="title-text">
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

          {[ 
            { img: buffet, title: "Buffet Dining", text: "Enjoy a wide variety of dishes." },
            { img: fine, title: "Fine Dining", text: "Elegant gourmet experience." },
            { img: outdoor, title: "Outdoor Dining", text: "Dine under the stars." }
          ].map((item, i) => (
            <div className="col-md-4" key={i}>
              <div className="dining-card">
                <img src={item.img} alt={item.title}/>
                <div className="card-content">
                  <h5>{item.title}</h5>
                  <p>{item.text}</p>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* FOOD SLIDER */}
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
                <div className="food-overlay">Chef Special</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* MENU SLIDER */}
      <div className="container py-5">
        <h2 className="text-center mb-4">Our Menu</h2>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2500 }}
          spaceBetween={20}
          breakpoints={{
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {[
            { img: Starter, title: "Starters", items: "Paneer Tikka, Soup, Chicken Wings" },
            { img: Maincourse, title: "Main Course", items: "Biryani, Pasta, Grilled Fish" },
            { img: Dessert, title: "Desserts", items: "Ice Cream, Gulab Jamun, Cake" },
            { img: Beverage, title: "Beverages", items: "Cocktails, Mocktails, Juice" },
          ].map((menu, i) => (
            <SwiperSlide key={i}>
              <div className="menu-card">
                <img src={menu.img} alt={menu.title} />
                <div className="menu-content">
                  <h5>{menu.title}</h5>
                  <p>{menu.items}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* HOURS */}
      <div className="container py-5 text-center">
        <h2>Opening Hours</h2>
        <p className="text-muted mt-3">
          Breakfast: 7AM – 10:30AM <br/>
          Lunch: 12:30PM – 3:30PM <br/>
          Dinner: 7PM – 11PM
        </p>
      </div>

      {/* LOCATION */}
      <div className="container py-5 text-center">
        <h2>Location</h2>
        <p className="text-muted">
          Near Mahabalipuram Beach with ocean view.
        </p>
      </div>

      {/* CTA */}
      <div className="highlight-section">
        <div className="container text-center text-white">
          <h2>Signature Dining Moments</h2>
          <p className="mt-3">Luxury dining experience awaits you.</p>

          <button
            className="btn btn-light mt-3 px-4"
            onClick={() => setShowModal(true)}
          >
            Reserve a Table
          </button>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h3>Reserve a Table</h3>

            <input type="text" placeholder="Your Name" className="form-control mb-2" />
            <input type="date" className="form-control mb-2" />
            <input type="time" className="form-control mb-2" />
            <input type="number" placeholder="Guests" className="form-control mb-3" />

            <button
              className="btn btn-dark w-100 mb-2"
              onClick={() => {
                alert("Reservation submitted!");
                setShowModal(false);
              }}
            >
              Submit
            </button>

            <button
              className="btn btn-outline-dark w-100"
              onClick={() => setShowModal(false)}
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default Dining;