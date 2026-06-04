import "./style/Hero.css";
import bgVideo from "../img/bg_video1.mp4"; // path check kar
import Navbar from "./Navbar";
const HeroSection = () => {
  return (
    <section className="hero">
      {/* Background Video */}
      <video className="bg-video" autoPlay muted loop playsInline>
        <source src={bgVideo} type="video/mp4" />
      </video>
      <Navbar />
      <div className="overlay"></div>

      <div className="hero-content">
        <h1>HAKKASAN</h1>

        <p className="hero-desc">
          In 2001, the Michelin-starred, modern Chinese cuisine restaurant brand
          was born in London. Today, Hakkasan has locations worldwide throughout
          Europe, the U.S., Middle East and Asia.
        </p>

        <button className="hero-btn">RESERVATIONS</button>
      </div>

      <div className="scroll-arrow">▼</div>
    </section>
  );
};

export default HeroSection;
