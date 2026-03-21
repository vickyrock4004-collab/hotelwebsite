import Main from "../assets/hotel.mp4";
import "./wholechild.css";

function Home() {
  return (
    <>
      <video autoPlay muted loop playsInline className="bg-video">
        <source src={Main} type="video/mp4" />
      </video>

      <div className="video-overlay"></div>

      <div className="container booking-wrapper">
        <div className="row justify-content-center">
          <div className="col-lg-10">

            <form className="booking-form shadow" onSubmit={(e) => e.preventDefault()}>
              <div className="row g-3 align-items-end">

                <div className="col-md">
                  <label className="form-label">Check In</label>
                  <input type="date" className="form-control"/>
                </div>

                <div className="col-md">
                  <label className="form-label">Check Out</label>
                  <input type="date" className="form-control"/>
                </div>

                <div className="col-md">
                  <label className="form-label">Adults</label>
                  <select className="form-select">
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>

                <div className="col-md">
                  <label className="form-label">Children</label>
                  <select className="form-select">
                    {[0,1,2,3].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>

                <div className="col-md">
                  <label className="form-label">Promo Code</label>
                  <input type="text" className="form-control"/>
                </div>

                <div className="col-md-auto">
                  <button type="submit" className="btn btn-dark px-4">
                    BOOK NOW
                  </button>
                </div>

              </div>
            </form>

          </div>
        </div>
      </div>

    </>
  );
}

export default Home;