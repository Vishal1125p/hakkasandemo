import "./style/Sections.css";
import { sections } from "../data/data";
const Sections = () => {
  return (
    <>
      {sections.map((item, index) => (
        <div className={`section ${item.reverse ? "reverse" : ""}`} key={index}>
          <div className="section-image">
            <img src={item.image} alt={item.title} />
          </div>

          <div className="section-content">
            <h1>{item.title}</h1>
            <p>{item.desc}</p>
            <button>Learn More</button>
          </div>
        </div>
      ))}
    </>
  );
};

export default Sections;
