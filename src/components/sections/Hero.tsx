import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { Socials } from "../layout/Footer";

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
        strokeWidth="1.7"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      <g className="plane">
        <path d="M382 33 521 7 441 65Z" fill="url(#wing)" />
        <path d="M441 65 521 7 434 98Z" fill="#17367e" />
        <path d="M434 98 453 59 521 7Z" fill="#5d91eb" />
        <path d="M449 61 521 7 487 107Z" fill="url(#fold)" />
        <path d="M383 33 521 7 449 61" stroke="white" strokeOpacity=".75" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home">
      <div className="landscape" aria-hidden="true" />
      <div className="wrap hero">
        <Flight />
        <div className="intro">
          <div className="hello">
            <a href="#about" className="portrait" aria-label="About Renish">
              <Image src="/renish.webp" alt="Renish R" width={56} height={56} unoptimized priority />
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
            </em>
          </h1>
          <p>
            I study computer science at LPU and build web apps and AI tools with Python and TypeScript.
          </p>
          <div className="hero-actions">
            <a className="pill" href="#projects">
              View projects <ArrowDown size={17} />
            </a>
            <Socials />
          </div>
        </div>
      </div>
    </section>
  );
}
