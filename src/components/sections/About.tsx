"use client";

import { useState } from "react";
import { GraduationCap, Award, MapPin } from "lucide-react";
import { education, certificates } from "@/lib/data";

export default function About() {
  const [courses, setCourses] = useState(false);
  const entries = courses
    ? certificates.map((item) => ({ year: item.year, title: item.title, place: item.issuer }))
    : education.map((item) => ({ year: item.year, title: item.degree, place: item.institution }));
  return (
    <section id="about" className="wrap content about">
      <div className="bio">
        <h2>About me</h2>
        <p>
          My first Python game had no graphics. You typed a command to walk into a room, pick something
          up or choose where to go next.
        </p>
        <p>
          Now I’m studying computer science at Lovely Professional University. With TerraVise, I’m
          exploring a different use for text input. You can ask a question about a satellite image and
          see what changed on the ground.
        </p>
        <span className="location">
          <MapPin size={16} /> Punjab, India
        </span>
      </div>
      <div className="glass record" id="education">
        <div className="switch">
          <button aria-pressed={!courses} onClick={() => setCourses(false)}>
            <GraduationCap size={17} />
            Education
          </button>
          <button aria-pressed={courses} onClick={() => setCourses(true)}>
            <Award size={17} />
            Certifications
          </button>
        </div>
        <ol key={String(courses)}>
          {entries.map(({ year, title, place }) => (
            <li key={title}>
              <time>{year}</time>
              <div>
                <strong>{title}</strong>
                <small>{place}</small>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
