import Navbar from "./Navbar";
import "./style/GalleryScroll.css";

import g1 from "../assets/gallery/g1.jpg";
import g2 from "../assets/gallery/g2.jpg";
import g3 from "../assets/gallery/g3.jpg";
import g4 from "../assets/gallery/g4.jpg";
import g5 from "../assets/gallery/g5.jpg";
import g6 from "../assets/gallery/g6.jpg";
import g7 from "../assets/gallery/g7.jpg";
import g8 from "../assets/gallery/g8.jpg";
import g9 from "../assets/gallery/g9.jpg";
import g10 from "../assets/gallery/g10.jpg";
import g11 from "../assets/gallery/g11.jpg";
import g12 from "../assets/gallery/g12.jpg";
import g13 from "../assets/gallery/g13.jpg";
import g14 from "../assets/gallery/g14.jpg";
import g15 from "../assets/gallery/g15.jpg";
import g16 from "../assets/gallery/g16.jpg";
import g17 from "../assets/gallery/g17.jpg";
import g18 from "../assets/gallery/g18.jpg";

const images = [
  g1,
  g2,
  g3,
  g4,
  g5,
  g6,
  g7,
  g8,
  g9,
  g10,
  g11,
  g12,
  g13,
  g14,
  g15,
  g16,
  g17,
  g18,
];

const GalleryScroll = () => {
  return (
    <>

      <section className="scroll-gallery">
        <div className="gallery-heading">
          <h1>Luxury Gallery</h1>
          <p>Explore Our Restaurant Experience</p>
        </div>

        <div className="gallery-wrapper">
          {images.map((img, index) => (
            <div className="gallery-box" key={index}>
              <img src={img} alt="" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default GalleryScroll;
