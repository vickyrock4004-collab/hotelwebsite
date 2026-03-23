import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./wholechild.css";


import pool from "../assets/pool.webp";
import executive from "../assets/executive.webp";
import palace from "../assets/palace.webp";
import royal from "../assets/royal.webp";
import garden from "../assets/garden.webp";
import king from "../assets/king.webp";
import ocean from "../assets/ocean.webp";

function Accommodation() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
    AOS.refresh();
  }, []);

  return (
    <>

      {/* SECTION 1 */}
      <div className="container py-5">
        <div className="row align-items-center">

          <div className="col-12 col-md-6 mb-4 mb-md-0" data-aos="fade-right">
            <img src={pool} alt="Hotel" className="img-fluid rounded w-100"/>
          </div>

          <div className="col-12 col-md-6 text-center text-md-start" data-aos="fade-left">
            <h1 className="fw-bold display-6">
              KALDAN SAMUDHRA PALACE <br/>
              <span className="fs-5">AN IMMORTAL PALACE BY THE SEA</span>
            </h1>

            <p className="text-muted mt-3">
              Palace is a shimmering 10-acre oasis of Rajasthani culture and architecture, exquisitely brought to life by the shores of the Bay of Bengal in the city of Mahabalipuram. Every corner of our palace, from the grand chandeliers that greet you at the entrance to the intricate floral patterns adorning the sparkling pool beneath your playful splashes, reflects the skilled craftsmanship of our artisans. The culture? It's pure Rajasthani, from the traditional welcome with musicians playing instruments to the enchanting accommodations featuring Jharokhas that frame your views. The crown jewel of our palace is its prime location along the East Coast Road offering easy access to the captivating Shore Temple, the serene Mahabalipuram Beach, and other iconic attractions making us the most sought-after stay in the city.
            </p>

            <button className="btn btn-dark mt-3 px-4">Know More</button>
          </div>

        </div>
      </div>


      {/* SECTION 2 */}
      <div className="container py-5">
        <div className="row align-items-center flex-column-reverse flex-md-row">

          <div className="col-12 col-md-6 text-center text-md-start" data-aos="fade-up">
            <h2 className="fw-bold">SOLANKI-STYLED SPACES</h2>

            <p className="text-muted mt-3">
               Our accommodations offer an array of choices to cater to every discerning guest, making us a standout among 5 Star Hotels in Mahabalipuram. Our chic rooms feature exquisite Rajasthani artistry and provide serene views of the pool and garden. Our suites are perfect for longer stays, complete with private balconies that offer a unique perspective of our meticulously crafted palace and indulgent bathtubs for relaxation. For families planning a wedding, we invite you to our Premium Luxury Villas—choose between the Yuvaraani Villa, adorned with silver accents, or the Yuvaraaja Villa, with its golden accents. Each of these villas provides a magnificent gateway to our outdoor wedding lawn, where celebrations are nothing short of grand.
            </p>

            <button className="btn btn-outline-dark mt-3 px-4">Explore</button>
          </div>

          <div className="col-12 col-md-6 mb-4 mb-md-0" data-aos="zoom-in">
            <img src={garden} alt="Rooms" className="img-fluid rounded w-100"/>
          </div>

        </div>
      </div>


      {/* CAROUSEL */}
      <div className="container mb-5">
        <div id="luxuryCarousel" className="carousel slide" data-bs-ride="carousel">

          <div className="carousel-inner">

            {/* Slide 1 */}
            <div className="carousel-item active">
              <div className="row g-3">

                {[executive, palace, royal].map((img, i) => (
                  <div
                    className="col-12 col-sm-6 col-lg-4"
                    key={i}
                    data-aos="fade-up"
                    data-aos-delay={i * 100}
                  >
                    <div className="card border-0 shadow-sm h-100">
                      <img src={img} className="card-img-top img-fluid" alt="room"/>
                      <div className="card-body text-center">
                        <h6 className="mb-0">
                          {["Executive Palace Suite", "Premium Palace Suite", "Royal Villa"][i]}
                        </h6>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <div className="row g-3">

                {[garden, king, ocean].map((img, i) => (
                  <div
                    className="col-12 col-sm-6 col-lg-4"
                    key={i}
                    data-aos="fade-up"
                    data-aos-delay={i * 100}
                  >
                    <div className="card border-0 shadow-sm h-100">
                      <img src={img} className="card-img-top img-fluid" alt="room"/>
                      <div className="card-body text-center">
                        <h6 className="mb-0">
                          {["Garden Suite", "Luxury Room", "Ocean View Suite"][i]}
                        </h6>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            </div>

          </div>

          {/* Controls */}
          <button className="carousel-control-prev" type="button" data-bs-target="#luxuryCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button className="carousel-control-next" type="button" data-bs-target="#luxuryCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>

        </div>
      </div>

    </>
  );
}

export default Accommodation;