import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { Socials } from "../layout/Footer";
import Keypad from "./Keypad";

export default function Hero() {
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <div className="hello">
            <a href="#about" className="portrait" aria-label="About Renish">
              <Image src="/renish.webp" alt="Renish R" width={64} height={64} unoptimized priority />
              <span className="status" title="Open to internships" />
            </a>
            <span>
              Hey, I’m <strong>Renish R</strong>
            </span>
            <svg viewBox="0 0 25 27" width="26" height="28" aria-hidden="true">
              <path
                d="M3 12 Q4 8 4 3 M10 15 Q13 10 18 6 M13 22 Q18 20 23 20"
                stroke="var(--accent)"
                fill="none"
                strokeWidth="3.1"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1>
            Software
            <br />
            Developer<span>.</span>
          </h1>
          <p>
            I’m a computer science student at LPU building full-stack web apps and AI tools with Python
            and TypeScript.
          </p>
          <div className="hero-actions">
            <a className="pill" href="#projects">
              View projects <ArrowDown size={19} />
            </a>
            <Socials />
          </div>
        </div>
        <Keypad />
      </div>
    </section>
  );
}
