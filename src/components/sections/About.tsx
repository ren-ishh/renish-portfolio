"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { GraduationCap, Award, MapPin, Clock3, Plus, School } from "lucide-react";
import { SiCisco, SiCoursera, SiGoogle } from "react-icons/si";
import { education, certificates } from "@/lib/data";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span>
      <Clock3 size={15} />
      {time} IST
    </span>
  );
}

function Education() {
  const [courses, setCourses] = useState(false);
  return (
    <div className="glass record" id="education">
      <div className="switch">
        <button id="education-tab" aria-pressed={!courses} onClick={() => setCourses(false)}>
          <GraduationCap size={17} />
          Education
        </button>
        <button aria-pressed={courses} onClick={() => setCourses(true)}>
          <Award size={17} />
          Certifications
        </button>
      </div>
      {courses ? (
        <ol key="certificates">
          {certificates.map(({ title, issuer, year }) => {
            const Icon = issuer.startsWith("Cisco")
              ? SiCisco
              : issuer.startsWith("Google")
                ? SiGoogle
                : SiCoursera;
            return (
              <li key={title}>
                <div className="credential">
                  <span className="seal">
                    <Icon size={21} />
                  </span>
                  <div>
                    <time>{year}</time>
                    <strong>{title}</strong>
                    <small>{issuer}</small>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <ol key="education">
          {education.map(({ id, degree, institution, year, status, description, location }) => {
            const Icon = id === 1 ? GraduationCap : School;
            return (
              <li key={id}>
                <details name="education-history" open={id === 1}>
                  <summary className="credential">
                    <span className="seal">
                      <Icon size={20} />
                    </span>
                    <span>
                      <time>{year}</time>
                      {status === "Current" && <span className="current-study">In progress</span>}
                      <strong>{degree}</strong>
                      <small>{institution}</small>
                    </span>
                    <Plus size={18} />
                  </summary>
                  <p>
                    {description} <span>{location}</span>
                  </p>
                </details>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="wrap content">
      <h2>About me</h2>
      <div className="about">
        <div className="bio glass">
          <div className="identity">
            <div className="photo">
              <Image src="/renish.webp" width={90} height={110} alt="Renish R" unoptimized />
            </div>
            <div>
              <h3>Renish R</h3>
              <div className="location">
                <span>
                  <MapPin size={15} />
                  Punjab, India
                </span>
                <LocalTime />
              </div>
            </div>
          </div>
          <p>
            I study computer science at Lovely Professional University. One problem I keep coming back to
            is how to turn a few words into the right action.
          </p>
          <p>
            In my Python text adventure, that means figuring out where a player wants to go. In
            TerraVise, it means picking a vision tool to answer a question about aerial images.
          </p>
          <button
            className="link"
            onClick={() => {
              const field = document.getElementById("command");
              field?.focus({ preventScroll: true });
              field?.scrollIntoView({ block: "center" });
            }}
          >
            Try my terminal <span>Ctrl / ⌘ K</span>
          </button>
        </div>
        <Education />
      </div>
    </section>
  );
}
