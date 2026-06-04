import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Hero from "./component/Hero";
import Sections from "./component/Sections";
import Footer from "./component/Footer";
import About from "./component/About";
import Reservation from "./component/Reservation";
import Gallery from "./component/Gallery";
import GalleryScroll from "./component/GalleryScroll";
function Home() {
  return (
    <>
      <Hero />
      <Sections />
      <GalleryScroll />
      <Footer />

    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
<Route path="/reservation" element={<Reservation />} />
   < Route path="/gallery" element={<Gallery />} />  

      </Routes>
    </BrowserRouter>
  );
}

export default App;
