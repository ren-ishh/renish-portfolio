import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { Socials } from "../layout/Footer";
import Arcade from "../arcade/Arcade";

export default function Hero() {
  return (
    <section id="home">
      <div className="landscape" aria-hidden="true" />
      <div className="wrap hero">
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
            I build TypeScript interfaces and Python APIs. In TerraVise, I use MiniLM embeddings to match
            questions about aerial images to the tools that can answer them.
          </p>
          <div className="hero-actions">
            <a className="pill" href="#projects">
              View projects <ArrowDown size={17} />
            </a>
            <Socials />
          </div>
        </div>
        <Arcade />
      </div>
    </section>
  );
}
