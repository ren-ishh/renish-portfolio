import { Rocket } from "../layout/Marks";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { Socials } from "../layout/Footer";
import Terminal, { type TerminalData } from "../terminal/Terminal";

function Flight() {
  return (
    <svg className="flight" viewBox="0 0 580 250" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="wing" x1="0" y1="0" x2="0.7" y2="1">
          <stop stopColor="#f1faff" />
          <stop offset=".42" stopColor="#91bdff" />
          <stop offset="1" stopColor="#3776ef" />
        </linearGradient>
        <linearGradient id="fold" x1="1" y1="0" x2="0.4" y2="1">
          <stop stopColor="#6295ff" />
          <stop offset=".7" stopColor="#2860db" />
          <stop offset="1" stopColor="#154bbf" />
        </linearGradient>
      </defs>
      <path
        className="trail"
        d="M3 213C93 222 263 149 217 98C174 51 118 194 273 148 Q338 129 419 77"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="9 12"
        strokeLinecap="round"
      />
      <g className="plane">
        <Rocket />
      </g>
    </svg>
  );
}

export default function Hero(data: TerminalData) {
  return (
    <section id="home">
      <div className="wrap hero">
        <Flight />
        <div className="intro">
          <div className="hello">
            <a href="#about" className="portrait" aria-label="About Renish">
              <Image src="/renish.webp" alt="Renish R" width={56} height={56} unoptimized priority />
              <svg
                className="profile-rays"
                viewBox="0 0 36 32"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="3"
                aria-hidden="true"
              >
                <path d="M16 18 6 9M26 13 23 3M12 27 2 25" pathLength="1" />
              </svg>
              <span className="status" title="Open to internships" />
            </a>
            <span>
              Hey, I’m <strong>Renish R</strong>
            </span>
          </div>
          <h1>
            <span className="heading-ink">Software</span>
            <br />
            <em>
              <span className="heading-ink heading-script">Developer<span>.</span></span>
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
