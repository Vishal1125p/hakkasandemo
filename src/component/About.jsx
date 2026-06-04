import "./style/Sections.css";
import { about } from "../data/data1";
import Navbar from "./Navbar";
export default function About() {
  return (
    <section className="about">
      <Navbar />
      <div className="about-header2">
        <h1 className="aa">About Hakkasan</h1>
        <p>
          With dishes inspired by ancient recipes, a unique wine philosophy,
          innovative cocktail creations, artistic patisserie and iconic design,
          there are many stories that exist behind the scenes only at Hakkasan.
        </p>
      </div>

      {about.map((item, index) => (
        <div className={`section ${item.reverse ? "reverse" : ""}`} key={index}>
          <div className="section-image">
            <img src={item.image} alt={item.title} />
          </div>

          <div className="section-content">
            <h1>{item.title}</h1>
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
