import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { Socials } from "../layout/Footer";
import Terminal, { type TerminalData } from "../terminal/Terminal";

export default function Hero(data: TerminalData) {
  return (
    <section id="home">
      <div className="landscape" aria-hidden="true" />
      <div className="wrap hero">
        <div className="intro">
          <div className="hello">
            <a href="#about" className="portrait" aria-label="About Renish">
              <Image src="/renish.webp" alt="Renish R" width={56} height={56} unoptimized priority />
              <svg
                className="rays"
                viewBox="0 0 36 32"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="3"
                aria-hidden="true"
              >
                <path d="M16 18 6 9M26 13 23 3M12 27 2 25" />
              </svg>
              <span className="status" title="Open to internships" />
            </a>
            <span>
              Hey, I’m <strong>Renish R</strong>
            </span>
          </div>
          <h1>
            Software
            <br />
            <em>
              Developer<span>.</span>
              <svg className="swoosh" viewBox="0 0 280 24" fill="none" aria-hidden="true">
                <path
                  d="M3 20C65 6 196 -3 276 10C217 8 137 10 106 17"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="1"
                />
              </svg>
            </em>
          </h1>
          <p>
            I build web apps in <strong>TypeScript</strong> and <strong>Python</strong>, from a tool that
            spots changes in aerial images to a rental platform that prevents double bookings.
          </p>
          <div className="hero-actions">
            <a className="pill" href="#projects">
              View projects <ArrowDown size={17} />
            </a>
            <Socials />
          </div>
        </div>
        <Terminal {...data} />
      </div>
    </section>
  );
}
