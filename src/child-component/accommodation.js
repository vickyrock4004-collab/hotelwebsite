import React, { useEffect, useState } from "react";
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
import game from "../assets/game-area.webp";
import game1 from "../assets/game-1.webp";

function Accommodation() {

  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const rooms1 = [
    { img: executive, name: "Executive Palace Suite", price: 5000 },
    { img: palace, name: "Premium Palace Suite", price: 7000 },
    { img: royal, name: "Royal Villa", price: 12000 }
  ];

  const rooms2 = [
    { img: garden, name: "Garden Suite", price: 4000 },
    { img: king, name: "Luxury Room", price: 6000 },
    { img: ocean, name: "Ocean View Suite", price: 9000 }
  ];

  return (
    <>
      {/* SECTION 1 */}
      <div className="container py-5">
        <div className="row align-items-center">

          <div className="col-12 col-md-6 mb-4 mb-md-0" data-aos="fade-right">
            <img src={pool} alt="pool view" className="img-fluid rounded w-100"/>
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
          </div>

          <div className="col-12 col-md-6 mb-4 mb-md-0" data-aos="zoom-in">
            <img src={garden} alt="garden view" className="img-fluid rounded w-100"/>
          </div>

        </div>
      </div>

      {/* ROOMS */}
      <div className="container mb-5">
        <h2 className="text-center mb-4">Our Rooms</h2>

        <div className="row">
          {[...rooms1, ...rooms2].map((room, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="card shadow-sm h-100">
                <img src={room.img} className="card-img-top" alt={room.name}/>
                <div className="card-body text-center">
                  <h6>{room.name}</h6>
                  <p>₹{room.price}</p>

                  <button
                    className="btn btn-dark"
                    onClick={() => setSelectedRoom(room)}
                  >
                    Select
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SELECTED ROOM DISPLAY */}
        {selectedRoom && (
          <div className="text-center mt-4">
            <h4>Selected Room:</h4>
            <p>{selectedRoom.name}</p>
            <p>₹{selectedRoom.price} / night</p>
          </div>
        )}
      </div>

      {/* ACTIVITIES */}
      <div className="container">
        <div className="row align-items-start">

          <div className="col-lg-6 mb-4">
            <h2>ACTIVITIES FOR ALL AGES</h2>
            <p className="text-muted mt-3">
            Among the beach resorts in Mahabalipuram, our palace stands out as the best,
            thanks to the diverse range of activities we offer. Children can enjoy a
            variety of fun activities at our Kids Club, including a Ball Pit, Building
            Blocks, Legos, and more. Meanwhile, adults seeking relaxation can partake in
            indoor games like Carrom and Monopoly, as well as outdoor activities such as
            Beach Volleyball and Kite Flying.
            </p>
          </div>

          <div className="col-lg-6">
            <div className="row g-4">
              <div className="col-md-6">
                <img src={game} className="img-fluid w-100" alt="game"/>
              </div>
              <div className="col-md-6">
                <img src={game1} className="img-fluid w-100" alt="game"/>
              </div>
            </div>
          </div>

        </div>
      </div>

    </>
  );
}

export default Accommodation;