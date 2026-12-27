import { MapPin } from "lucide-react";
import { education, certificates } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap split">
        <div>
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I’m Renish, a computer science student at Lovely Professional University. I like working on
            both sides of a web app, from the first screen a visitor sees to the API behind it.
          </p>
          <p>
            My projects started with a text adventure in Python. These days I’m exploring how AI can help
            people read satellite images and spot changes over time.
          </p>
          <span className="location">
            <MapPin size={18} /> Punjab, India
          </span>
        </div>
        <div className="timeline">
          <details id="education" open>
            <summary>Education</summary>
            {education.map((item) => (
              <div key={item.id}>
                <div>
                  {item.degree}
                  <small>{item.institution}</small>
                </div>
                <time>{item.year}</time>
              </div>
            ))}
          </details>
          <details id="achievements">
            <summary>Certifications</summary>
            {certificates.map((item) => (
              <div key={item.title}>
                <div>
                  {item.title}
                  <small>{item.issuer}</small>
                </div>
                <time>{item.year}</time>
              </div>
            ))}
          </details>
        </div>
      </div>
    </section>
  );
}
