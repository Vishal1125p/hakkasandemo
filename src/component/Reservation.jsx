import "../component/style/Reservation.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Reservation = () => {
  return (
    <>
      <Navbar />

      <section className="reservation-page">
        <div className="reservation-content">
          <h4>DINE AT HAKKASAN</h4>

          <h1>Make a Reservation</h1>

          <h3>SELECT A RESTAURANT</h3>

          <div className="location-grid">
            <div className="region">
              <h4>EUROPE</h4>
              <p>Mayfair London</p>
              <p>Bodrum, Turkey</p>
            </div>

            <div className="region">
              <h4>US</h4>
              <p>Las Vegas</p>
              <p>Miami</p>
            </div>

            <div className="region">
              <h4>MIDDLE EAST</h4>
              <p>Abu Dhabi</p>
              <p>Doha</p>
              <p>Dubai</p>
              <p>Muscat</p>
            </div>

            <div className="region">
              <h4>ASIA</h4>
              <p>Mumbai</p>
              <p>Shanghai</p>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
      
</>
  );
};

export default Reservation;
