import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// IMPORT YOUR IMAGES PROPERLY
import Pool from "../images/pool.jpg";
import execImg from "../images/executive.jpg";
import palaceImg from "../images/premium.jpg";
import royalImg from "../images/royal.jpg";
import gardenImg from "../images/garden.jpg";
import kingImg from "../images/luxury.jpg";
import oceanImg from "../images/ocean.jpg";

function Home() {

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <>

      {/* SECTION 1 */}
      

    </>
  );
}

export default Home;